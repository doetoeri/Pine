"""Offline, paper, editor, host and separate public display, synthetic participants only."""

import os
from tempfile import TemporaryDirectory

from playwright.sync_api import expect, sync_playwright
from rehearsal import login, pwd, req, server, url


def run(b):
    errors = []

    def page(width, height, mobile=False):
        page = b.new_page(
            viewport=dict(width=width, height=height),
            is_mobile=mobile,
            has_touch=mobile,
            reduced_motion="reduce",
        )
        page.set_default_timeout(9000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("dialog", lambda d: d.accept())
        page.add_init_script("localStorage.setItem('pal:flat','true')")
        return page

    a = page(1280, 850)
    m = page(360, 760, True)
    tv = page(1366, 768)

    def button(p, name):
        p.get_by_role("button", name=name, exact=True).click()

    def clean(p):
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")

    def snap(p, name):
        if os.getenv("SHOTS"):
            p.screenshot(path=os.environ["SHOTS"] + "/" + name + ".png", full_page=True)

    def pdf(name):
        if os.getenv("SHOTS"):
            a.wait_for_timeout(350)
            a.pdf(
                path=os.environ["SHOTS"] + "/" + name + ".pdf",
                print_background=True,
                prefer_css_page_size=True,
            )

    a.goto(url + "/admin")
    a.locator("[name=password]").fill(pwd)
    button(a, "입장")
    button(a, "문항 편집")
    expect(a.locator(".edit")).to_have_count(12)
    a.locator(".prompt").first.fill("학교에서 가장 기다려지는 시간은?")
    button(a, "문항 저장")
    button(a, "경연 규칙")
    expect(a.locator(".limit").nth(1)).to_have_value("2")
    button(a, "규칙 저장")
    expect(a.locator("#alert")).to_have_text("저장했습니다.")
    button(a, "접수 관리")
    a.locator(".count").fill("33")
    button(a, "참여증 발급")
    expect(a.locator(".cards b")).to_have_count(33)
    codes = a.locator(".cards b").all_text_contents()
    a.evaluate("window.print=()=>{}")
    button(a, "참여증 인쇄")
    pdf("cards")
    button(a, "번호 숨기기")
    button(a, "온라인 조사 열기")
    expect(a.locator("main .folio")).to_contain_text("접수 중")
    snap(a, "admin")

    def enter():
        m.goto(url)
        m.locator("#code").fill(codes[0])
        button(m, "조사표 받기 →")
        expect(m.locator("#reply")).to_be_visible()
        clean(m)

    enter()
    m.locator(".option").first.click()
    value = m.locator("input:checked").input_value()
    m.reload()
    enter()
    expect(m.locator("input:checked")).to_have_value(value)
    for i in range(12):
        if i % 4 == 3:
            m.locator("textarea").fill("색연필")
        else:
            m.locator(".option").first.click()
        m.locator("button.primary").click()
    expect(m.locator(".review li")).to_have_count(12)
    m.locator(".review button").nth(3).click()
    m.locator("textarea").fill("연필")
    button(m, "최종 검토 →")
    clean(m)
    m.context.set_offline(True)
    button(m, "봉인하고 제출하기")
    expect(m.locator("#submit")).to_have_text("접수 확인 및 재시도")
    assert "접수 완료" not in m.locator("body").inner_text()
    assert req("/api/admin", client=login())["used"] == 0
    m.context.set_offline(False)

    def lost(route):
        res = route.fetch()
        assert res.json()["saved"]
        route.abort()

    m.route("**/api/submit", lost, times=1)
    button(m, "접수 확인 및 재시도")
    expect(m.locator("#submit")).to_be_enabled()
    assert "접수 완료" not in m.locator("body").inner_text()
    assert req("/api/admin", client=login())["used"] == 1
    button(m, "접수 확인 및 재시도")
    expect(m.locator(".receipt")).to_contain_text("접수 완료")
    assert "연필" not in m.evaluate("JSON.stringify(localStorage)")
    snap(m, "receipt")
    print(
        "PASS mobile 360x760, issued ballot, draft reload, edit, offline and post-commit response loss, retry, receipt"
    )
    button(a, "온라인 마감")
    expect(a.locator("main .folio")).to_contain_text("종이 접수")
    button(a, "종이 등록")
    a.locator("[name=code]").fill(codes[1])
    for i in range(12):
        el = a.locator(f"[name=q{i}]")
        if i % 4 == 3:
            el.fill("색연필")
        else:
            el.select_option(index=1)
    button(a, "종이 응답 등록")
    expect(a.locator("main .folio")).to_contain_text("2/33명")
    button(a, "접수 관리")
    button(a, "종이 마감 · 검수 시작")
    a.locator("#review").select_option("3")
    a.locator("[data-act=approve]").first.click()
    expect(a.locator("[data-act=exclude]")).to_have_count(1)
    button(a, "인쇄 · 백업")
    a.evaluate("window.print=()=>{}")
    button(a, "조사표 · 표지 · 진행표 인쇄")
    pdf("kit")
    button(a, "QR 안내문 인쇄")
    pdf("qr")
    button(a, "진행석")
    tv.goto(url + "/board")
    expect(tv.locator(".stage")).to_contain_text("방송 준비 중")
    button(a, "공개경연 시작")
    expect(tv.locator(".stage")).to_contain_text("기다려지는")
    assert "색연필" not in tv.locator("body").inner_text()
    a.locator(".pick select").first.select_option(index=1)
    button(a, "팀 답변 확정")
    a.locator("[data-act=reveal]").first.click()
    expect(tv.locator(".tile")).to_have_count(1)
    expect(tv.locator(".scores b").first).to_have_text("10")
    tv.reload()
    expect(tv.locator(".scores b").first).to_have_text("10")
    a.reload()
    expect(a.locator(".scorestrip b").first).to_have_text("10")
    snap(a, "host")
    clean(tv)
    clean(a)
    button(a, "실행 취소")
    expect(tv.locator(".scores b").first).to_have_text("0")
    assert not errors, errors
    print(
        "PASS desktop admin, editor, rules, host, paper after close, approval, public display, refresh, undo"
    )


if __name__ == "__main__":
    with TemporaryDirectory() as d, server(d), sync_playwright() as p:
        run(
            p.webkit.launch()
            if os.getenv("ENGINE") == "webkit"
            else p.chromium.launch(
                executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"),
                args=["--no-sandbox"],
            )
        )
