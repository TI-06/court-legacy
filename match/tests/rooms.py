"""Two WebSocket clients. Start wrangler dev and pass the origin as argv[1]."""
import json
import sys
import uuid
from websockets.sync.client import connect

base = sys.argv[1].rstrip("/")
def op(path, seat=None):
    protocols = ["court-v5", "seat." + seat] if seat else None
    return connect(base.replace("http", "ws", 1) + "/live/" + path, origin=base,
                   subprotocols=protocols, close_timeout=.45, open_timeout=9)

def read(ws, expected=None, timeout=9):
    msg = json.loads(ws.recv(timeout))
    if expected:
        assert msg.get("type") == expected, (expected, msg.get("type"))
    return msg

def start():
    a = op("create?v=11")
    room = read(a, "hello")["num"]
    read(a, "lobby")
    assert read(op(room+"?v=10"), "error")["why"] == "revision"
    path = room + "?v=11"
    b = op(path)
    assert read(b, "hello")["slot"] == 1
    read(a, "lobby")
    read(b, "lobby")
    a.send('{"type":"ready","team":[1,2,3,4]}')
    read(a, "lobby")
    read(b, "lobby")
    b.send('{"type":"ready","team":[5,6,7,8]}')
    x, y = read(a, "start"), read(b, "start")
    assert x["teams"] == y["teams"] and x["key"] != y["key"]
    return path, a, b, x["key"], y["key"]

if __name__ == "__main__":
    path, a, b, ka, kb = start()
    a.close(4011)
    assert 0 < read(b, "hold")["ms"] <= 20000
    assert read(op(path), "error")["why"] == "full"
    assert read(op(path, str(uuid.uuid4())), "error")["why"] == "timeout"
    a = op(path, ka)
    read(a, "resumed")
    read(b, "resumed")
    print("Single reconnect and seat reservation OK")
    packet = [8,1,2,1,0,-220,-540,3,1,1,201]
    a.send(json.dumps(packet))
    assert read(b) == packet
    b.close(4011)
    read(a, "hold")
    a.close(4011)
    b = op(path, kb)
    read(b, "hold")
    a = op(path, ka)
    read(a, "resumed")
    read(b, "resumed")
    b.send(json.dumps(packet))
    assert read(a) == packet
    print("Double reconnect OK")
    a.send('{"type":"leave"}')
    assert read(b, "error")["why"] == "left"
    assert read(op(path, ka), "error")["why"] == "timeout"
    print("Leave and key expiry OK")
    if "--expire" in sys.argv:
        path, a, b, ka, kb = start()
        b.close(4011)
        read(a, "hold")
        assert read(a, "error", 28)["why"] == "timeout"
        assert read(op(path, kb), "error")["why"] == "timeout"
        print("20 second expiry OK")
