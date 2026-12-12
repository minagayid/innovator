"""Run with Playwright and CHROME set to an installed Chromium executable."""
import os
import sys
import json
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME"))
    for width in (360,390)*3:
        context = browser.new_context(viewport={"width":width,"height":800}, is_mobile=True, has_touch=True)
        page = context.new_page()
        if sys.argv[1].startswith("http://127.0.0.1:"):
            page.route("https://**",lambda r:r.abort())
        dev = context.new_cdp_session(page)
        dev.send("Network.enable")
        dev.send("Network.setCacheDisabled", {"cacheDisabled":True})
        dev.send("Network.emulateNetworkConditions",dict(offline=False,latency=80,downloadThroughput=500000,uploadThroughput=125000))
        assert page.goto(sys.argv[1]).ok
        page.wait_for_timeout(1200)
        stats = page.evaluate("""()=>{const nav=performance.getEntriesByType('navigation')[0];
          return {load:nav.loadEventEnd,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
            width:document.documentElement.scrollWidth,resources:performance.getEntriesByType('resource').length}}""")
        assert stats['width'] == width and stats['fcp'] > 0
        page.get_by_role("textbox",name="Describe an issue or an idea you have").fill("public test")
        page.locator("#assistant").scroll_into_view_if_needed()
        page.wait_for_selector('script[src="/site.js"]',state="attached",timeout=10000)
        page.wait_for_selector('#agent-app #ns-input',state="attached",timeout=15000)
        print(json.dumps(stats),flush=True)
        context.close()
    browser.close()
