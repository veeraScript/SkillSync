from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import io
import re
from pypdf import PdfReader
from pydantic import BaseModel
import spacy
import xgboost as xgb
import numpy as np

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

nlp = spacy.load("en_core_web_md")
# Model file is missing from your models/ folder, so we use a mock calculation for now to prevent crashing
# salary_model = xgb.XGBRegressor()
# salary_model.load_model("models/xgb_salary_predictor.json")

class ResumeScores(BaseModel):
    impact: float
    depth: float
    demand: float

class UserSurvey(BaseModel):
    experience: int
    skills: list[str]
    currentLevel: str
    location: str
    currentSalary: float
    certifications: int
    resumeScores: ResumeScores

@app.post("/parse")
async def parse_resume(file: UploadFile = File(...)):
    contents = await file.read()
    text = ""
    try:
        pdf = PdfReader(io.BytesIO(contents))
        for page in pdf.pages:
            t = page.extract_text()
            if t:
                text += t + " "
    except Exception:
        pass
        
    all_mock_skills = [
        "Cloud Architecture", "Advanced LLM Fine-Tuning", "System Design", "Machine Learning",
        "AWS", "Docker", "React", "Node.js", "Python", "SQL", "Kubernetes", "Azure", "GCP",
        "Go", "Rust", "C++", "Java", "Spring Boot", "Angular", "Vue.js", "TypeScript", "GraphQL",
        "REST APIs", "MongoDB", "PostgreSQL", "Redis", "Kafka", "RabbitMQ", "Microservices",
        "CI/CD", "Terraform", "Cybersecurity", "Data Engineering", "Data Science", "PyTorch",
        "TensorFlow", "Computer Vision", "NLP", "MLOps", "Data Warehousing", "Snowflake",
        "Databricks", "Apache Spark", "Scala", "Hadoop", "Elasticsearch", "WebRTC", "Blockchain",
        "Smart Contracts", "Solidity", "Flutter", "React Native", "Swift", "Kotlin",
        "Android Architecture", "iOS Architecture", "AR/VR", "Unity", "Unreal Engine",
        "Generative AI", "RAG Automation", "Agentic AI", "Prompt Engineering",
        "Product Strategy & Product Analytics", "Business Analysis & Market Research",
        "Growth Thinking & User-Centric Design", "Data-driven decision making",
        "People Management & Team Leadership", "Strategic Planning & Execution",
        "Stakeholder Communication & Coordination", "Cross-functional Collaboration",
        "Public Speaking & Technical Presentations", "Technical Writing & Documentation",
        "Client Interaction & Requirement Gathering", "Conflict Resolution & Decision Making",
        "Agile / Scrum Methodologies", "JIRA & Confluence",
        "Risk Assessment & Management", "Vendor / Resource Coordination"
    ]
    
    found_skills = set()
    text_lower = text.lower()
    for s in all_mock_skills:
        if s.lower() in text_lower:
            found_skills.add(s)
            
    # Synonym mapping for nuanced soft skills frequently found on resumes
    soft_skill_synonyms = {
        "problem solving": "Conflict Resolution & Decision Making",
        "leadership": "People Management & Team Leadership",
        "mentoring": "People Management & Team Leadership",
        "communication": "Stakeholder Communication & Coordination",
        "analytical thinking": "Data-driven decision making",
        "strategic planning": "Strategic Planning & Execution",
        "cross-functional": "Cross-functional Collaboration",
        "product owner": "Product Strategy & Product Analytics",
        "market research": "Business Analysis & Market Research",
        "scrum": "Agile / Scrum Methodologies",
        "agile": "Agile / Scrum Methodologies",
        "jira": "JIRA & Confluence",
        "public speaking": "Public Speaking & Technical Presentations",
        "technical writing": "Technical Writing & Documentation",
        "client interaction": "Client Interaction & Requirement Gathering",
        "risk management": "Risk Assessment & Management"
    }

    for phrase, mapped_skill in soft_skill_synonyms.items():
        if phrase in text_lower:
            found_skills.add(mapped_skill)
            
    found_skills = list(found_skills)
            
    # basic experience extraction by looking for "X years"
    years = 2 # default fallback
    match = re.search(r'(\d+)\+?\s*years?', text_lower)
    if match:
        extracted = int(match.group(1))
        if extracted < 40:
            years = extracted
            
    # fake score generation
    impact = min(98, 50 + (len(found_skills) * 4))
    depth = min(96, 50 + (len(found_skills) * 3))
    demand = min(99, 50 + (len(found_skills) * 5))
            
    return {
        "skills": found_skills,
        "experience": str(years),
        "scores": {"impact": impact, "depth": depth, "demand": demand}
    }

@app.post("/predict")
def predict_metrics(data: UserSurvey):
    skill_text = " ".join(data.skills)
    doc = nlp(skill_text)
    
    # Smart Prediction Heuristics (Indian IT Scale)
    industry_base = 350000.0 + (data.experience * 180000.0)
    certification_premium = (data.certifications * 50000.0)
    
    avg_score = (data.resumeScores.impact + data.resumeScores.depth + data.resumeScores.demand) / 300.0
    ai_multiplier = 1.0 + (avg_score * 0.25)
    
    # Identify non-technical skills for soft skill boost
    soft_skills_list = [
        "product strategy & product analytics", "business analysis & market research",
        "growth thinking & user-centric design", "data-driven decision making",
        "people management & team leadership", "strategic planning & execution",
        "stakeholder communication & coordination", "cross-functional collaboration",
        "public speaking & technical presentations", "technical writing & documentation",
        "client interaction & requirement gathering", "conflict resolution & decision making",
        "agile / scrum methodologies", "jira & confluence",
        "risk assessment & management", "vendor / resource coordination"
    ]
    soft_skill_count = sum(1 for skill in data.skills if skill.lower() in soft_skills_list)
    technical_skill_count = len(data.skills) - soft_skill_count
    soft_skill_multiplier = 1.0 + min(0.10, soft_skill_count * 0.02)

    base_market_value = (industry_base + certification_premium) * ai_multiplier
    raw_market_value = base_market_value * soft_skill_multiplier
    
    city_multipliers = {
        "Bangalore": 1.25,
        "Hyderabad": 1.15,
        "Pune": 1.10,
        "Chennai": 1.05,
        "Remote": 1.00,
        "Kolkata": 0.85
    }
    city_mult = city_multipliers.get(data.location, 1.15)
    
    localized_base_value = base_market_value * city_mult
    localized_market_value = raw_market_value * city_mult
    
    soft_skill_boost_value = localized_market_value - localized_base_value
    
    # Prediction directly tracks pure market value (removed currentSalary blending logic)
    predicted_base = localized_market_value

    # Round to nearest 50k for realism
    predicted_base = round(predicted_base / 50000) * 50000
    
    all_possible_skills_rates = {
        "Cloud Architecture": 0.15,
        "Advanced LLM Fine-Tuning": 0.20,
        "System Design": 0.12,
        "Machine Learning": 0.14,
        "AWS": 0.10,
        "Docker": 0.08,
        "React": 0.08,
        "Node.js": 0.08,
        "Python": 0.05,
        "SQL": 0.05
    }
    
    missing_skills = []
    for skill, rate in all_possible_skills_rates.items():
        if skill not in data.skills:
            missing_skills.append({"name": skill, "salaryBoost": round((predicted_base * rate) / 10000) * 10000})
    
    # Just take top 3 recommendations to keep it realistic
    missing_skills = sorted(missing_skills, key=lambda x: x["salaryBoost"], reverse=True)[:3]
    
    total_boost = sum([skill["salaryBoost"] for skill in missing_skills])
    
    return {
        "predictedMarketSalary": float(predicted_base),
        "metrics": {
            "technicalSkillCount": technical_skill_count,
            "nonTechnicalSkillCount": soft_skill_count,
            "technicalMultiplier": float(round(ai_multiplier, 3)),
            "softSkillMultiplier": float(round(soft_skill_multiplier, 3)),
            "softSkillBoostValue": float(round(soft_skill_boost_value))
        },
        "missingSkills": missing_skills,
        "potentialSalary": float(predicted_base + total_boost),
        "city_salary_map": [
            {"city": "Bangalore", "salary": float(predicted_base * 1.25)},
            {"city": "Hyderabad", "salary": float(predicted_base * 1.15)},
            {"city": "Pune", "salary": float(predicted_base * 1.10)},
            {"city": "Chennai", "salary": float(predicted_base * 1.05)},
            {"city": "Remote", "salary": float(predicted_base * 1.00)},
            {"city": "Kolkata", "salary": float(predicted_base * 0.85)}
        ],
        "skill_roi_timeline": [
            {"year": "Year 1", "roi": float(total_boost * 0.3)},
            {"year": "Year 2", "roi": float(total_boost * 0.6)},
            {"year": "Year 3", "roi": float(total_boost * 0.9)},
            {"year": "Year 4", "roi": float(total_boost * 1.2)},
            {"year": "Year 5", "roi": float(total_boost * 1.5)}
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)