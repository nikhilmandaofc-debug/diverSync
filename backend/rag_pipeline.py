from groq import Groq
import os
import json
import re

client = Groq(api_key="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")


# -----------------------------
# Retrieve relevant chunks
# -----------------------------
def retrieve(vector_db, query):

    docs = vector_db.similarity_search(query, k=4)

    return "\n".join([d.page_content[:700] for d in docs])


# -----------------------------
# Extract JSON safely
# -----------------------------
def parse_json(text):

    match = re.search(r"\{.*\}", text, re.DOTALL)

    if match:
        try:
            return json.loads(match.group())
        except:
            pass

    return {
        "carbon_targets": "Not reported",
        "water_management": "Not reported",
        "waste_management": "Not reported",
        "labor_policies": "Not reported",
        "diversity_inclusion": "Not reported",
        "governance_policies": "Not reported"
    }


# -----------------------------
# ESG RAG pipeline
# -----------------------------
def run_rag(vector_db):

    carbon = retrieve(vector_db,
        "carbon emissions scope 1 scope 2 scope 3 net zero climate targets reduction renewable electricity EV chargers")

    water = retrieve(vector_db,
        "water consumption water stewardship water management sustainability water use intensity")

    waste = retrieve(vector_db,
        "waste recycling landfill diversion food waste recycling waste reduction initiatives")

    labor = retrieve(vector_db,
        "employee wellbeing workforce safety training hours employee engagement turnover benefits labor rights")

    diversity = retrieve(vector_db,
        "diversity equity inclusion gender diversity women leadership workforce diversity ethnic diversity")

    governance = retrieve(vector_db,
        "ESG governance board oversight sustainability governance policies ESG committee risk management compliance")


    prompt = f"""
You are an expert ESG analyst.

Analyze the ESG report text below and extract key ESG signals.

Focus ONLY on the following categories:

1. Carbon targets and climate strategy
2. Water management
3. Waste management
4. Labor policies and employee wellbeing
5. Diversity, equity and inclusion
6. Governance policies and ESG oversight

For each category:
- Extract concrete metrics if available
- Extract targets and commitments
- Extract programs or initiatives
- Keep answers short (max 2 sentences)

If information is missing return "Not reported".

Return STRICT JSON only.

JSON format:

{{
"carbon_targets": "",
"water_management": "",
"waste_management": "",
"labor_policies": "",
"diversity_inclusion": "",
"governance_policies": ""
}}

Report sections:

Carbon:
{carbon}

Water:
{water}

Waste:
{waste}

Labor:
{labor}

Diversity:
{diversity}

Governance:
{governance}
"""


    response = client.chat.completions.create(
        messages=[{"role": "user", "content": prompt}],
        model="llama-3.1-8b-instant"
    )

    result = response.choices[0].message.content

    return parse_json(result)