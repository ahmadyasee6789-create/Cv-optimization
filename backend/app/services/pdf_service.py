from pathlib import Path

from jinja2 import Environment, FileSystemLoader
from playwright.sync_api import sync_playwright


BASE_DIR = Path(__file__).resolve().parent.parent

templates = BASE_DIR / "templates" / "resumes"
output = BASE_DIR / "generated_resumes"

output.mkdir(exist_ok=True)

env = Environment(
    loader=FileSystemLoader(templates)
)


def render_resume(template_name: str, profile: dict):
    template = env.get_template(template_name)

    return template.render(profile=profile)


def generate_pdf(
    template_name: str,
    profile: dict,
    resume_id: int
):
    # 1. Render Jinja HTML
    html = render_resume(
        template_name=template_name,
        profile=profile
    )

    # 2. PDF output path
    pdf_path = output / f"{resume_id}.pdf"

    # 3. Launch Chromium
    with sync_playwright() as p:

        browser = p.chromium.launch(
            headless=True
        )

        page = browser.new_page(
            viewport={
                "width": 794,
                "height": 1123
            }
        )

        # 4. Put your generated HTML into Chromium
        page.set_content(
            html,
            wait_until="networkidle"
        )

        # 5. Generate A4 PDF
        page.pdf(
            path=str(pdf_path),
            format="A4",
            print_background=True,
            margin={
                "top": "0",
                "right": "0",
                "bottom": "0",
                "left": "0",
            }
        )

        browser.close()

    return str(pdf_path)