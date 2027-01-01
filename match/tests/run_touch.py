"""Exercise the production simulation with Playwright in a private test bundle."""
import os
import subprocess
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = "http://localhost/"


def run():
    with tempfile.TemporaryDirectory() as folder, sync_playwright() as api:
        bundle = Path(folder) / "test.js"
        # Put only the game loop under manual control. Keep startup, input and render.
        body, marker, _ = (ROOT / "client.js").read_text().partition("let last = performance.now()")
        assert marker, "Update the entry point for the test bundle"
        source = body + (ROOT / "tests/touch.js").read_text()
        subprocess.run(
            ["node", "-e", """require('esbuild').buildSync({
                stdin:{contents:require('fs').readFileSync(0,'utf8'),resolveDir:process.cwd()},
                bundle:true,outfile:process.argv[1]})""", str(bundle)],
            input=source, cwd=ROOT, text=True, check=True,
        )
        site = ROOT / "site"
        files = {URL + item.name: item for item in site.glob("*.webp")}

        def route(request):
            url = request.request.url
            if url == URL:
                request.fulfill(path=site / "index.html")
            elif url.split("?")[0] == URL + "match.js":
                request.fulfill(path=bundle)
            elif url in files:
                request.fulfill(path=files[url])
            else:
                request.abort()

        browser = api.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        try:
            page = browser.new_page(
                viewport={"width": 844, "height": 390}, has_touch=True, is_mobile=True, device_scale_factor=3
            )
            page.route("**/*", route)
            page.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;
                HTMLCanvasElement.prototype.getContext=function(kind,...args){
                  return kind==='webgl2'?null:get.call(this,kind,...args)
                };""")
            for test in ["dualLab", "swipeLab", "coverAndPipe", "testPicture", "checkMotion", "stickDig", "sample", "testWindows", "netLab", "verifyOnline", "courseLab", "approachLab", "strideLab", "finishLab", "rallyLab"]:
                page.goto(URL)
                if test not in ("swipeLab", "dualLab"):
                    page.evaluate("document.querySelector('[data-control=buttons]').click()")
                result = page.evaluate(f"{test}()")
                print(test, result)
                if test == "sample":
                    assert sum(sum(row.values()) for row in result.values()) == 72
                    aces = lambda k: result[k].get("サービスエース", 0)
                    assert 1 <= aces("1:false")+aces("3:false") <= 14
                    assert aces("2:false") == 0 and not any(aces(f"{i}:true") for i in range(1,4))
                if test == "testWindows":
                    assert result["dig"][0] >= 470
                    assert result["passed"] == 28
                    assert result["spike"][0] >= 600
                if test == "netLab":
                    assert result["passes"] == 32 and result["minimumLead"] > 0
                if test == "verifyOnline":
                    assert result["same"] and result["stats"]["hit"] > 0 and result["stats"]["pipe"] > 0
        finally:
            browser.close()


if __name__ == "__main__":
    run()
