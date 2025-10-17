# Healthcare Symptom Checker - Implementation Guide

## Quick Start (5 Minutes)

### Step 1: Set Up Backend
```bash
# Navigate to project directory
cd healthcare-symptom-checker

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file with your OpenAI API key
echo "OPENAI_API_KEY=your_key_here" > .env

# Start the server
uvicorn main:app --reload
```

### Step 2: Open Frontend
- Open `index.html` in your browser
- Or serve via: `python -m http.server 8080`

### Step 3: Test the Application
1. Enter symptoms: "I have a headache and fever"
2. Click "Analyze Symptoms"
3. Review the AI-generated diagnosis and recommendations

## Detailed Implementation Workflow

### Phase 1: Backend Development (2-3 hours)

**1.1 Set Up FastAPI Project**
- Install FastAPI and dependencies
- Create main.py with basic app structure
- Add CORS middleware for frontend access
- Test with basic endpoint

**1.2 Integrate OpenAI API**
- Configure API key securely
- Create system prompt for medical analysis
- Implement symptom analysis endpoint
- Add error handling and validation

**1.3 Add Response Structure**
- Define Pydantic models for validation
- Structure condition and recommendation objects
- Add safety disclaimers
- Format responses properly

**1.4 Optional: Database Integration**
- Set up SQLAlchemy models
- Create history tracking endpoints
- Implement CRUD operations
- Test database persistence

### Phase 2: Frontend Development (2-3 hours)

**2.1 Create HTML Structure**
- Landing page with disclaimer
- Symptom input form
- Results display section
- History view (optional)

**2.2 Style with CSS**
- Professional medical theme
- Responsive design for mobile
- Clear visual hierarchy
- Accessibility features

**2.3 Implement JavaScript Logic**
- Form validation
- API communication
- Dynamic content rendering
- LocalStorage for history

**2.4 Add Safety Features**
- Prominent disclaimers
- Emergency symptom warnings
- Clear usage guidelines
- Privacy notices

### Phase 3: Testing & Refinement (1-2 hours)

**3.1 Functional Testing**
- Test various symptom inputs
- Verify API responses
- Check error handling
- Test edge cases

**3.2 User Experience Testing**
- Mobile responsiveness
- Loading states
- Clear navigation
- Error messages

**3.3 Safety Testing**
- Disclaimer visibility
- Emergency symptom detection
- Appropriate urgency levels
- Medical accuracy review

### Phase 4: Documentation (1 hour)

**4.1 Create README**
- Installation instructions
- Usage examples
- API documentation
- Safety considerations

**4.2 Code Documentation**
- Add docstrings
- Comment complex logic
- Document API endpoints
- Create example requests

**4.3 Demo Video Preparation**
- Script key features
- Prepare test scenarios
- Record walkthrough
- Edit and finalize

## LLM Prompt Engineering Tips

### Effective System Prompt
```python
system_prompt = """You are a medical AI assistant. Analyze symptoms and:
1. Suggest 3-5 possible conditions (most to least likely)
2. Assess urgency (Emergency/Urgent/Moderate/Low)
3. Provide actionable next steps
4. Include warning signs
5. Add educational disclaimer

ALWAYS prioritize patient safety. Flag emergency symptoms immediately.
Use clear, accessible language. Express uncertainty appropriately.

Return JSON format:
{
  "conditions": [...],
  "recommendations": {...}
}
"""
```

### User Prompt Best Practices
- Include all relevant context (symptoms, age, duration)
- Ask for structured output format
- Request specific information (likelihood, urgency)
- Emphasize safety and disclaimers

### Prompt Examples

**Basic Symptom Analysis**
```
Symptoms: Headache and fever for 2 days
Age: Adult (25-40)
Duration: 2 days

Analyze these symptoms and suggest possible conditions with urgency assessment.
```

**Complex Symptom Analysis**
```
Symptoms: Severe chest pain radiating to left arm, shortness of breath, sweating
Age: Senior (65+)
Gender: Male
Duration: 30 minutes
Medical History: High blood pressure

URGENT: Analyze immediately and assess emergency status.
```

## API Endpoints Reference

### POST /analyze-symptoms
Analyze user symptoms and return probable conditions.

**Request Body:**
```json
{
  "symptoms": "string (required)",
  "age_range": "string (optional)",
  "gender": "string (optional)",
  "duration": "string (optional)"
}
```

**Response:**
```json
{
  "conditions": [
    {
      "name": "Condition Name",
      "description": "Brief explanation",
      "likelihood": "High|Medium|Low",
      "confidence": 0.0-1.0
    }
  ],
  "recommendations": {
    "urgency_level": "Emergency|Urgent|Moderate|Low",
    "urgency_color": "red|orange|yellow|green",
    "actions": ["Action 1", "Action 2"],
    "warning_signs": ["Sign 1", "Sign 2"]
  },
  "disclaimer": "Safety disclaimer text",
  "timestamp": "ISO 8601 timestamp"
}
```

### GET /
Health check endpoint.

### POST /save-history (Optional)
Save symptom check to history.

### GET /history (Optional)
Retrieve user's symptom check history.

## Deployment Options

### Option 1: Local Development
- Best for: Testing and development
- Setup: Run uvicorn locally
- Cost: Free

### Option 2: Cloud Platforms
- **Heroku**: Easy deployment, free tier available
- **Railway**: Modern platform, simple setup
- **DigitalOcean**: More control, App Platform
- **AWS/GCP/Azure**: Production-grade, scalable

### Option 3: Containerization
```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Security Best Practices

### API Key Security
- Never commit .env files
- Use environment variables
- Rotate keys regularly
- Monitor usage

### Data Privacy
- Don't log sensitive health data
- Implement user consent
- Encrypt data in transit
- Consider HIPAA compliance

### Rate Limiting
```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

@app.post("/analyze-symptoms")
@limiter.limit("10/minute")
async def analyze_symptoms(...):
    ...
```

## Cost Optimization

### OpenAI API Costs
- **GPT-4**: ~$0.03-0.06 per request (high quality)
- **GPT-3.5-turbo**: ~$0.002 per request (good balance)
- **GPT-4o-mini**: ~$0.0001-0.0005 per request (economical)

### Optimization Strategies
1. Use GPT-3.5-turbo for most queries
2. Cache common symptom patterns
3. Implement request deduplication
4. Set max_tokens limits
5. Monitor and optimize prompts

## Troubleshooting Guide

### Issue: API Key Invalid
**Solution:**
- Check .env file exists and is loaded
- Verify API key is correct (no spaces)
- Ensure python-dotenv is installed
- Check OpenAI account has credits

### Issue: Slow Response Times
**Solution:**
- Switch to GPT-3.5-turbo for speed
- Reduce max_tokens parameter
- Implement loading indicators
- Consider caching frequent queries

### Issue: CORS Errors
**Solution:**
- Verify CORS middleware is configured
- Check allowed origins include your frontend URL
- Ensure backend is running
- Use browser dev tools to debug

### Issue: Inaccurate Results
**Solution:**
- Refine system prompt
- Lower temperature (0.2-0.3)
- Add more context to user prompts
- Implement result validation
- Consider GPT-4 for better accuracy

## Success Metrics

Track these metrics to evaluate your implementation:

### Technical Metrics
- Average response time (<3 seconds ideal)
- API success rate (>99%)
- Error rate (<1%)
- API cost per request

### Quality Metrics
- Diagnostic accuracy (compare with medical references)
- Appropriate urgency levels
- Clear, actionable recommendations
- User satisfaction ratings

### Safety Metrics
- Emergency symptoms flagged correctly
- Disclaimer visibility and clarity
- Appropriate caution in responses
- No false reassurances

## Additional Resources

### Medical Knowledge Bases
- SNOMED CT: Clinical terminology
- ICD-10: Disease classification
- UMLS: Unified Medical Language System
- Mayo Clinic Symptom Checker

### LLM Resources
- OpenAI Cookbook: Best practices
- Prompt Engineering Guide
- LangChain: LLM framework
- Guardrails AI: Output validation

### Healthcare AI Standards
- FDA Software as Medical Device guidance
- HIPAA compliance requirements
- HL7 FHIR standards
- WHO ICD-11 classification

## Project Checklist

### Before Submission
- [ ] Backend API running and tested
- [ ] Frontend functional and responsive
- [ ] README.md complete and accurate
- [ ] Safety disclaimers prominent
- [ ] Code well-documented
- [ ] Demo video recorded
- [ ] GitHub repository created
- [ ] .env.example provided (no actual keys)
- [ ] Requirements.txt complete
- [ ] Error handling implemented
- [ ] Edge cases tested

### Demo Video Checklist
- [ ] Introduction and disclaimer
- [ ] Frontend demonstration
- [ ] Symptom input and analysis
- [ ] Results interpretation
- [ ] Backend API walkthrough
- [ ] Code explanation
- [ ] Safety features highlighted
- [ ] Limitations discussed
- [ ] 5-7 minutes total length

## Evaluation Rubric

Based on project requirements:

**Correctness (25%)**
- Accurate symptom analysis
- Appropriate condition suggestions
- Proper urgency assessment
- Functional API and frontend

**LLM Reasoning Quality (25%)**
- Well-crafted prompts
- Structured responses
- Medical knowledge accuracy
- Context awareness

**Safety Disclaimers (25%)**
- Prominent placement
- Clear language
- Emergency guidance
- Appropriate warnings

**Code Design (25%)**
- Clean architecture
- Proper validation
- Error handling
- Documentation quality
- Best practices followed

## Tips for Success

1. **Start Simple**: Get basic functionality working first
2. **Iterate**: Improve prompts based on testing
3. **Safety First**: Prioritize clear disclaimers and warnings
4. **Test Thoroughly**: Try various symptom combinations
5. **Document Well**: Clear README and code comments
6. **Demo Professionally**: Show key features clearly
7. **Be Honest**: Acknowledge limitations
8. **Stay Updated**: Follow OpenAI API changes

## Contact & Support

For implementation questions:
- OpenAI Documentation: https://platform.openai.com/docs
- FastAPI Documentation: https://fastapi.tiangolo.com
- Stack Overflow: Tag your questions appropriately

---

**Good luck with your implementation!** Remember: This is an educational project. Always prioritize safety and professional medical advice.
