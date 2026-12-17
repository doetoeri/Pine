"""Headless WebGL smoke test. Uses a disposable, local rehearsal."""

import os
import secrets
import tempfile
from pathlib import Path

from playwright.sync_api import expect, sync_playwright
from rehearsal import login, req, server, url

with tempfile.TemporaryDirectory() as folder, server(folder), sync_playwright() as pw:
    client = login()

    def act(action, **fields):
        state = req("/api/admin", client=client)
        return req(
            "/api/control",
            dict(rev=state["rev"], action=action, **fields),
            client=client,
        )

    codes = act("mint", count=33)["cards"]
    s = act("open")
    b = pw.chromium.launch(
        executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"),
        args=["--no-sandbox", "--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
    )
    errors = []

    def shot(p, name):
        p.wait_for_timeout(1300)
        if os.getenv("SHOTS"):
            p.screenshot(
                path=Path(os.environ["SHOTS"]) / (name + ".png"), timeout=120000
            )

    def page(w, h, where, name):
        p = b.new_page(viewport={"width": w, "height": h}, reduced_motion="reduce")
        p.set_default_timeout(120000)
        p.on("pageerror", lambda err: errors.append(str(err)))
        p.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        if where == "/board":
            p.on(
                "request",
                lambda r: (
                    errors.append(r.url)
                    if "/api/" in r.url and "/api/info" not in r.url
                    else None
                ),
            )
        p.goto(url + where)
        p.wait_for_selector(".webgl canvas")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        shot(p, name)
        assert p.locator("#world canvas").evaluate("c=>!!c.getContext('webgl2')")
        return p

    p = page(1366, 768, "/", "entrance")
    p.locator("#code").fill(codes[0])
    p.locator("#verify button").click()
    p.locator(".option").first.wait_for()
    shot(p, "question")
    p.close()
    m = page(375, 812, "/", "mobile")
    m.locator("#dimension").click()
    expect(m.locator("#world canvas")).to_have_count(0)
    m.close()
    for i in range(10):
        req(
            "/api/submit",
            dict(
                code=codes[i],
                edition=s["edition"],
                nonce=secrets.token_hex(16),
                answers=[
                    r["choices"][i % 4 if i < 8 else 0] if r["choices"] else "연필"
                    for r in s["questions"]
                ],
            ),
        )
    act("close")
    act("lock")
    s = act("start")
    words = [r["word"] for r in s["rows"][0]]
    act("picks", picks=[[words[i % 3]] for i in range(6)])
    act("reveal", word=words[0])
    act("reveal", word=words[1])
    tv = page(1366, 768, "/board", "studio")
    tv.locator("#motion").click()
    act("reveal", word=words[2])
    expect(tv.locator(".tile")).to_have_count(3, timeout=60000)
    tv.wait_for_timeout(2000)
    tv.locator("#full").click()
    tv.wait_for_function("!!document.fullscreenElement")
    assert not errors, errors
    print(
        "PASS WebGL2 canvas, 3D/2D switch, mobile, desktop, display update, public request paths, fullscreen"
    )
