"""Skapa länkarnas förhandsbilder från de färdiga presentationernas titelbilder."""
import os
from pathlib import Path
import shutil

from playwright.sync_api import sync_playwright

DIST = Path(__file__).resolve().parents[2] / "dist"
DECKS = ("kunskapsgymmet-elev", "kunskapsgymmet-larare", "uppgiftslabbet")

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=os.environ.get("SCEN_CHROME") or shutil.which("chromium")
    )
    page = browser.new_page(viewport={"width": 1200, "height": 675},
                            reduced_motion="reduce", offline=True)
    for name in DECKS:
        page.set_content((DIST / f"{name}.html").read_text(encoding="utf-8"))
        page.wait_for_selector(".sc-deck .slide.active")
        page.add_style_tag(content="""
            .sc-bar, .sc-progress, .sc-counter, .sc-toast { display: none !important }
            * { animation: none !important; transition: none !important }
        """)
        page.evaluate("document.fonts.ready")
        page.evaluate("Promise.all(Array.from(document.querySelectorAll('.slide.active img'), img => img.decode()))")
        # Beskär 16:9 till Open Graph-formatet utan att förvränga logotypen.
        page.screenshot(path=str(DIST / f"{name}.png"),
                        clip={"x": 0, "y": 22, "width": 1200, "height": 630})
    browser.close()
