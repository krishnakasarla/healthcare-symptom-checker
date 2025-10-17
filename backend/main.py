
# main.py - FastAPI Backend for Healthcare Symptom Checker

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import openai
import os
from datetime import datetime

# Initialize FastAPI app
app = FastAPI(
    title="Healthcare Symptom Checker API",
    description="Backend API for symptom analysis using LLM",
    version="1.0.0"
)

# Enable CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure OpenAI API
openai.api_key = os.getenv("OPENAI_API_KEY")

# Pydantic models for request/response validation
class SymptomInput(BaseModel):
    symptoms: str
    age_range: Optional[str] = None
    gender: Optional[str] = None
    duration: Optional[str] = None

class Condition(BaseModel):
    name: str
    description: str
    likelihood: str
    confidence: float

class Recommendation(BaseModel):
    urgency_level: str
    urgency_color: str
    actions: List[str]
    warning_signs: List[str]

class AnalysisResponse(BaseModel):
    conditions: List[Condition]
    recommendations: Recommendation
    disclaimer: str
    timestamp: str

# Health check endpoint
@app.get("/")
async def root():
    return {
        "message": "Healthcare Symptom Checker API",
        "status": "active",
        "version": "1.0.0"
    }

# Main symptom analysis endpoint
@app.post("/analyze-symptoms", response_model=AnalysisResponse)
async def analyze_symptoms(input_data: SymptomInput):
    """
    Analyze user symptoms using LLM and return probable conditions 
    with recommendations.

    Educational purposes only - not a substitute for medical advice.
    """

    try:
        # Construct the prompt for the LLM
        prompt = create_medical_prompt(
            input_data.symptoms,
            input_data.age_range,
            input_data.gender,
            input_data.duration
        )

        # Call OpenAI API
        response = openai.ChatCompletion.create(
            model="gpt-4",  # or "gpt-4-turbo" or "gpt-3.5-turbo"
            messages=[
                {
                    "role": "system",
                    "content": get_system_prompt()
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.3,  # Lower temperature for more consistent results
            max_tokens=1500
        )

        # Parse LLM response
        llm_output = response.choices[0].message.content

        # Structure the response
        analysis = parse_llm_response(llm_output)

        # Add disclaimer and timestamp
        analysis["disclaimer"] = get_disclaimer()
        analysis["timestamp"] = datetime.now().isoformat()

        return analysis

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error analyzing symptoms: {str(e)}"
        )

def get_system_prompt() -> str:
    """
    System prompt that defines the LLM's role and behavior
    """
    return """You are a medical AI assistant designed to help identify 
    possible health conditions based on symptoms. Your role is to:

    1. Analyze the provided symptoms carefully
    2. Suggest 3-5 possible conditions ranked by likelihood
    3. Provide urgency level (Emergency, Urgent, Moderate, Low)
    4. Give clear, actionable next steps
    5. Include appropriate warnings and disclaimers

    IMPORTANT:
    - Always emphasize this is educational information only
    - Recommend professional medical consultation
    - Flag emergency symptoms immediately
    - Be clear about uncertainty and limitations
    - Use plain language accessible to patients

    Format your response as JSON with this structure:
    {
      "conditions": [
        {
          "name": "Condition Name",
          "description": "Brief explanation",
          "likelihood": "High/Medium/Low",
          "confidence": 0.8
        }
      ],
      "recommendations": {
        "urgency_level": "Emergency/Urgent/Moderate/Low",
        "urgency_color": "red/orange/yellow/green",
        "actions": ["Action 1", "Action 2"],
        "warning_signs": ["Sign 1", "Sign 2"]
      }
    }
    """

def create_medical_prompt(
    symptoms: str,
    age_range: Optional[str],
    gender: Optional[str],
    duration: Optional[str]
) -> str:
    """
    Create a detailed prompt for symptom analysis
    """
    prompt = f"""Please analyze the following symptoms and provide 
    possible conditions with recommendations:

    SYMPTOMS: {symptoms}
    """

    if age_range:
        prompt += f"\nAGE RANGE: {age_range}"
    if gender:
        prompt += f"\nGENDER: {gender}"
    if duration:
        prompt += f"\nDURATION: {duration}"

    prompt += """

    Based on these symptoms, suggest possible conditions and next steps 
    with an educational disclaimer. Include urgency assessment and 
    warning signs to watch for.
    """

    return prompt

def parse_llm_response(llm_output: str) -> dict:
    """
    Parse and validate LLM response into structured format
    """
    import json

    try:
        # Try to parse as JSON first
        data = json.loads(llm_output)
        return data
    except json.JSONDecodeError:
        # If not JSON, use basic parsing
        # This is a fallback - implement robust parsing as needed
        return {
            "conditions": extract_conditions(llm_output),
            "recommendations": extract_recommendations(llm_output)
        }

def get_disclaimer() -> str:
    """
    Standard medical disclaimer
    """
    return """⚠️ IMPORTANT DISCLAIMER: This analysis is for educational 
    purposes only and does not constitute medical advice, diagnosis, or 
    treatment. Always seek the advice of your physician or other qualified 
    health provider with any questions you may have regarding a medical 
    condition. If you are experiencing a medical emergency, call 911 or 
    your local emergency number immediately."""

# Optional: Endpoint to save symptom check history
@app.post("/save-history")
async def save_history(analysis: AnalysisResponse):
    """
    Save symptom check to database (optional feature)
    """
    # Implement database storage here
    # Example: SQLite, PostgreSQL, MongoDB
    return {"status": "saved", "id": "generated_id"}

# Optional: Endpoint to retrieve history
@app.get("/history")
async def get_history():
    """
    Retrieve symptom check history
    """
    # Implement database retrieval here
    return {"history": []}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
