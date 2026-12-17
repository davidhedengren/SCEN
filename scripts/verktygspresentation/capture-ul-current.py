"""Capture the current teacher workflow from an isolated Uppgiftslabbet checkout."""

import base64
import os
import shutil
import subprocess
import sys
from pathlib import Path

from browser import ROOT, fetch, fonts_css, local_demo_route, tour_image
from playwright.sync_api import sync_playwright

UL = Path(sys.argv[1]).resolve()
HERE = ROOT / "scripts/verktygspresentation"
OUT = ROOT / "bilder/verktygspresentation/vandring"

W, H = 1600, 900
css = fonts_css(["instrument-sans", "atkinson-hyperlegible", "ibm-plex-mono"])
for family in ("Inter", "Sora"):
    font = family.lower()
    data, _ = fetch(
        f"https://cdn.jsdelivr.net/npm/@fontsource-variable/{font}/files/{font}-latin-wght-normal.woff2"
    )
    css += f"@font-face{{font-family:{family};font-weight:100 900;src:url(data:font/woff2;base64,{base64.b64encode(data).decode()})}}"


def shot(name):
    tour_image(p, "ul26-" + name)


def cursor(page):
    # A pointer marker for the recording only; app state and controls are untouched.
    page.evaluate("""()=>{const c=document.createElement('div');c.id='demo-pointer';
      c.style.cssText='position:fixed;z-index:2147483647;width:22px;height:22px;border:3px solid #ed813f;border-radius:50%;background:#ffca8040;pointer-events:none;transform:translate(-50%,-50%);left:-50px;top:-50px';document.body.append(c);
      const move=e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'};
      document.addEventListener('mousemove',move,true);document.addEventListener('dragover',move,true);} """)


def drag():
    frames = []

    def record(times=1):
        frame = p.screenshot(type="jpeg", quality=94, scale="css")
        frames.extend([frame] * times)

    cursor(p)
    p.mouse.move(350, 265)
    record(9)
    p.mouse.down()
    p.mouse.move(368, 275, steps=4)
    for i in range(1, 35):
        t = i / 34
        t = t * t * (3 - 2 * t)
        p.mouse.move(368 + (1390 - 368) * t, 275 + (496 - 275) * t)
        record()
    record(6)
    p.mouse.up()
    p.wait_for_function("state.blad.length===4")
    p.mouse.move(1400, 495)
    p.wait_for_timeout(300)
    record(16)
    p.evaluate("document.getElementById('demo-pointer').remove()")
    subprocess.run(
        [
            "ffmpeg",
            "-loglevel",
            "error",
            "-y",
            "-f",
            "image2pipe",
            "-vcodec",
            "mjpeg",
            "-framerate",
            "16",
            "-i",
            "-",
            "-c:v",
            "libx264",
            "-threads",
            "3",
            "-pix_fmt",
            "yuv420p",
            "-crf",
            "19",
            "-movflags",
            "+faststart",
            str(OUT / "ul26-dra.mp4"),
        ],
        input=b"".join(frames),
        check=True,
    )


with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path=os.environ.get("SCEN_CHROME") or shutil.which("chromium"))
    p = br.new_page(viewport=dict(width=W, height=H), device_scale_factor=1.3, service_workers="block")
    p.route("**/*", local_demo_route("uppgiftslabbet.se", UL, css))
    p.set_default_timeout(60000)
    p.on("pageerror", lambda e: print("ERROR", str(e)[:160]))
    p.goto("https://uppgiftslabbet.se/index.html", wait_until="domcontentloaded", timeout=30000)
    p.wait_for_function('typeof grindÖppna === "function" && typeof renderMathInElement === "function"')
    p.evaluate((HERE / "ul-demo.js").read_text())
    p.evaluate("""()=>{const old=ulRpc;ulRpc=async (name,args)=>{
        if(name==='ul_skolbank') return {skola:'Exempelgymnasiet',dokument:[{id:'demo-energi',namn:'Energi i vardagen',agare:'Sara Ek',kurs:'fy1',typ:'ovning',antal_uppgifter:4,uppdaterad:'2026-12-15T09:30:00Z',omraden:['Arbete och lägesenergi']}]};
        const result=await old(name,args);
        if(name==='ul_versioner') result.forEach((v,i)=>v.sparad='2026-12-17T0'+(9-i)+':30:00Z');
        if(name==='ul_mina') Object.assign(result[0],{id:'demo-linje',namn:'Räta linjens ekvation',kurs:'ma2',spar:'2c',uppdaterad:'2026-12-17T09:30:00Z',omraden:['Räta linjens ekvation']});
        return result;
    }}""")
    click = p.click
    shot("kurser")
    click('.kurskort[data-kurs="ma2"]')
    p.wait_for_function("typeof DB!=='undefined' && DB?.bank?.length>0")
    area = '[data-omr="1:rata_linjens_ekvation"]'
    p.wait_for_selector(".kaprad")
    for btn in (".kaprad", ".omrgruppfäll"):
        if p.locator(area).is_visible():
            break
        el = (
            p.locator(".kapgrupp" if btn == ".kaprad" else ".omrgrupp")
            .filter(has=p.locator(area))
            .locator(btn)
        )
        if (
            el.count()
            and el.is_visible()
            and (btn != ".kaprad" or not p.locator(".omrgrupp:has(" + area + ")").is_visible())
        ):
            el.click()
    p.set_default_timeout(8000)
    p.locator(area).scroll_into_view_if_needed()
    shot("omrade")
    click(area)
    shot("bank")
    click(".top [data-skapa-blad]")
    p.fill("#bvAntal", "3")
    p.check("[name=bvProfil][value=stegring]")
    shot("skapa")
    click(".bv-anpassa summary")
    p.check("#bvNivåval")
    for i, n in enumerate([2, 1, 0]):
        p.locator("#bvNivåer input").nth(i).fill(str(n))
    p.check("#bvDelval")
    p.locator("#bvDelar").evaluate('e=>e.scrollIntoView({block:"center"})')
    for box in p.locator("#bvFamiljer input[type=checkbox]").all():
        box.check()
    shot("urval")
    click(".bv-anpassa summary")
    # Make the real app's random selection repeatable for the recording.
    p.evaluate("()=>{let seed=17;Math.random=()=> (seed=seed*16807%2147483647)/2147483647}")
    click("#bvDra")
    click('[data-bv-lås="0"]')
    shot("forslag")
    click("#bvAnvänd")
    p.wait_for_function("state.blad.length===3")
    shot("tre")
    drag()
    p.mouse.move(5, 4)
    p.locator("#blad .brad").first.hover()
    p.wait_for_timeout(300)
    shot("fyra")
    click('[data-redigera-blad="0"]')
    shot("uppgift")
    click("#ruAvbryt")
    click("#oppnaLayout")
    p.wait_for_selector("#layoutred:not([hidden])")
    heading = p.locator('.lr-papper [contenteditable="true"]').filter(has_text="Övningsblad").first
    if heading.count():
        heading.fill("Räta linjens ekvation")
        p.keyboard.press("Tab")
    p.mouse.move(5, 4)
    shot("layout")
    p.check("#lrSvar")
    shot("svar")
    click("#lrAnpassaSvar")
    shot("val")
    click("#lrSvarAvbryt")
    click("#lrKlar")
    p.select_option("#bladTyp", "prov")
    p.select_option("#antalProvdelar", "2")
    shot("prov")
    p.select_option("#bladTyp", "ovning")
    p.evaluate("""()=>{Object.assign(DELNING,{id:'demo-linje',namn:'Räta linjens ekvation',roll:'agare',kurs:'ma2',medlemmar:2,
      aktiva:['Sara Ek'],fel:null,skickar:false,revision:2,synkad:delningKanon(delningByggData())});sparStatus("");delningRitaStatus();}""")
    shot("spara")
    click("#delaDokument")
    p.wait_for_selector(".ul-kollega")
    shot("dela")
    click("#ulVersioner summary")
    p.locator("#ulVersioner").scroll_into_view_if_needed()
    shot("versioner")
    click("#delamodalStang")
    p.get_by_role("button", name="Mina prov och övningsblad", exact=True).click()
    p.wait_for_selector('[data-mina-oppna="demo-geometri"]')
    p.locator('[data-mina-oppna="demo-linje"]').hover()
    shot("mina")
    click("#minamodalStang")
    click('.top [data-topp-dokument="bank"]')
    shot("gemensam")
    br.close()
