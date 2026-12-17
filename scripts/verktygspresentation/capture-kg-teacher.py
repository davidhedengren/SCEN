"""Capture Kunskapsgymmet's teacher views with the isolated demo account."""

import os
import shutil
import sys
from pathlib import Path

from browser import ROOT, fonts_css, local_demo_route, tour_image
from playwright.sync_api import sync_playwright

HERE = ROOT / "scripts/verktygspresentation"
KG = Path(sys.argv[1]).resolve()
css = fonts_css(["instrument-sans", "atkinson-hyperlegible", "ibm-plex-mono"])


def shot(name):
    p.mouse.move(1, 1)
    if p.locator("#toast.show").count():
        p.wait_for_selector("#toast.show", state="hidden")
    tour_image(p, "kg26-" + name)


def start():
    p.goto("https://kunskapsgymmet.se/index.html", wait_until="domcontentloaded", timeout=60000)
    p.wait_for_function('typeof larStartKlasser==="function"&&typeof renderMathInElement==="function"')
    js((HERE / "kg-demo.js").read_text())
    js("""()=>{demo.groups[0].klass={id:41,namn:"NA26a"};demo.pass.datum="2026-12-11";}""")


def center(s, offset=None):
    p.locator(s).first.evaluate(
        """(e,offset)=>{e.scrollIntoView({block:offset?'start':'center',behavior:'instant'});if(offset) scrollBy({top:-offset,behavior:'instant'})}""",
        offset,
    )


def button(label):
    p.get_by_role("button", name=label, exact=True).first.click()


with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path=os.environ.get("SCEN_CHROME") or shutil.which("chromium"))
    p = br.new_page(
        viewport=dict(width=1600, height=900),
        device_scale_factor=1.3,
        service_workers="block",
        locale="sv-SE",
    )
    p.add_init_script(
        "localStorage.setItem('kunskapsgymmet-beta-info','2');localStorage.setItem('kunskapsgymmet-theme','light')"
    )
    p.route("**/*", local_demo_route("kunskapsgymmet.se", KG, css))
    p.on("pageerror", lambda e: print("ERROR", str(e)[:145]))
    p.clock.set_fixed_time("2026-12-08T09:30:00Z")
    p.set_default_timeout(6000)
    js, click, wait = p.evaluate, p.click, p.wait_for_selector
    if len(sys.argv) == 2 or "start" in sys.argv:
        start()
        js("""()=>{arGruppLarare=false;arLarare=false;larProfil=null;arElevRoll=false;profile.attempts=0;profile.nyheter={};
        larProfilHamtad=true;demo.groups.length=0;renderHome();visaRollval()}""")
        wait("[data-roll=larare]")
        shot("roll")
        click("[data-roll=larare]")
        p.fill("#larprofil-namn", "Alex Lind")
        p.fill("#larprofil-skola", "Exempelgymnasiet")
        p.wait_for_timeout(550)
        js("document.activeElement.blur()")
        shot("profil")
        click("#larprofilruta .primary")
        wait(".larvalkommen")
        shot("tom")
        button("Skapa min första grupp")
        p.fill("#lar-nyklass", "Fysik · NA26a")
        p.select_option("#lar-nykurs", "fy1")
        shot("nygrupp")
        click("#lar-skapa-klass")
        wait(".provkodbox")
        js("scrollTo(0,0)")
        shot("lank")
        button("Koppla till klass")
        p.select_option("#larklass-val", "41")
        shot("klass")
        click('#larklassruta button:has-text("Avbryt")')
        button("Lägg till / flytta elever")
        p.select_option("#lar-importklass", "41")
        center("#lar-importklass", 250)
        shot("import")
    if len(sys.argv) == 2 or "grupp" in sys.argv:
        start()
        # Show the group before its first pass is created.
        js("demo.pass.aktiv=false")
        js("larTranaSjalv()")
        wait("#egna-kurser")
        shot("sjalv")
        button("Min undervisning")
        wait(".larkort")
        shot("grupper")
        click('.larkort:has-text("Fysik")')
        wait(".larstat")
        shot("grupp")
        click(".larinstallningar summary")
        shot("installningar")
        click(".larinstallningar summary")
        js("demo.pass.aktiv=true")
        button("Skapa träningspass")
        wait("#prov-titel", timeout=60000)
        js(
            """()=>{provSkapa.titel='Inför Prov v.50';provSkapa.omraden=['arbete','rorelseenergi','effekt'];provSkapa.antal=15;provSkapa.datum='2026-12-11';provRitaSkapa();scrollTo(0,0)}"""
        )
        shot("skapa")
        click('[data-prov-grupp="11"]')
        button("Välj elever")
        click('[data-prov-elev="demo-0"]')
        click('[data-prov-elev="demo-1"]')
        center("#prov-mottagare")
        shot("valj")
        click('[data-prov-grupp="11"]')
        button("Dölj elever")
        center('.provfalt:has(button[onclick^="provSkapa.alla"])')
        shot("niva")
        kap = """.provkap:has([onclick="provVaxlaOmrade('arbete')"])"""
        center(kap)
        shot("omraden")
        center("#provkontroll")
        shot("kontroll")
        click('.provform button:has-text("Skapa träningspass")')
        wait(".provklar")
        shot("dela")
        button("Klar")
        click('[data-pass-id="91"] summary')
        wait(".provres-topp")
        center(".provrad")
        shot("resultat")
        click(".laralla summary")
        center(".laralla", 115)
        shot("perelev")
    if len(sys.argv) == 2 or "stat" in sys.argv:
        start()
        js("larStartKlasser()")
        click('.larkort:has-text("Fysik")')
        wait(".larstat")
        button("Just nu")
        wait(".larlive-tabell")
        center(".toppvy", 110)
        shot("justnu")
        button("Elever")
        wait(".lartabell")
        alva = """[onclick="larValjElev('demo-0')"]"""
        center(alva)
        shot("elever")
        click(alva)
        wait(".larkolumner", timeout=90000)
        wait(".larformagor", timeout=90000)
        js("scrollTo(0,0)")
        shot("individ")
        click(".laralla summary")
        center(".laralla")
        shot("alla")
        click(".lar-elevpass .primary")
        wait("#prov-titel")
        shot("eget")
        js("larStartKlasser()")
        click('.larkort:has-text("Fysik")')
        button("Gruppens statistik per område")
        wait("#laromr .provres", timeout=60000)
        center("#largruppkropp")
        shot("statistik")
    if len(sys.argv) == 2 or "matte" in sys.argv:
        start()
        js("larStartKlasser()")
        click('.larkort:has-text("Matematik")')
        wait(".larstat")
        shot("matte")
        button("Förmågor per elev")
        wait(".formtab", timeout=60000)
        center(".toppvy", 110)
        shot("formagor")
        center(".formtab", 140)
        shot("tabell")
        click(".formtab tbody tr:nth-child(1) button")
        wait(".larformagor", timeout=90000)
        center(".larformagor")
        shot("elevform")
    br.close()
