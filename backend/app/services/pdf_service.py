from pathlib import Path
from jinja2 import Environment, FileSystemLoader
from xhtml2pdf import pisa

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


def generate_pdf(template_name: str, profile: dict, resume_id: int):

    html = render_resume(template_name, profile)

    pdf_path = output / f"{resume_id}.pdf"

    with open(pdf_path, "wb") as pdf_file:
        pisa.CreatePDF(
            src=html,
            dest=pdf_file
        )

    return str(pdf_path)