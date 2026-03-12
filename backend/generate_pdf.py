from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet

styles = getSampleStyleSheet()

content = [
    Paragraph("Sustainability & ESG Report – GreenTech Manufacturing (2024)", styles['Title']),
    Spacer(1,20),

    Paragraph("Environmental", styles['Heading2']),
    Paragraph("The company plans to reduce carbon emissions by 40% by 2030.", styles['BodyText']),
    Paragraph("Water usage reduction target is 20% by 2028.", styles['BodyText']),
    Paragraph("Waste recycling programs are implemented across facilities.", styles['BodyText']),

    Spacer(1,20),

    Paragraph("Social", styles['Heading2']),
    Paragraph("Employees receive fair wages and safe working environments.", styles['BodyText']),

    Spacer(1,20),

    Paragraph("Diversity", styles['Heading2']),
    Paragraph("35% of leadership roles are held by women.", styles['BodyText']),

    Spacer(1,20),

    Paragraph("Governance", styles['Heading2']),
    Paragraph("The company follows transparent governance practices and conducts annual ESG audits.", styles['BodyText']),
]

doc = SimpleDocTemplate("sample_esg_report.pdf")
doc.build(content)

print("PDF created: sample_esg_report.pdf")