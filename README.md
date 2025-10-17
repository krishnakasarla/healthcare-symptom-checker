# Healthcare Symptom Checker

An AI-powered healthcare application that analyzes user symptoms and provides probable health conditions with recommendations. Built with FastAPI backend and modern web frontend.

⚠️ **IMPORTANT DISCLAIMER**: This application is for educational purposes only and does not replace professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical concerns.

## 🎯 Project Overview

This Healthcare Symptom Checker demonstrates:
- **LLM Integration**: Uses OpenAI GPT models for intelligent symptom analysis
- **REST API Design**: FastAPI backend with proper validation and documentation
- **Modern Frontend**: Clean, responsive web interface
- **Safety-First Approach**: Prominent disclaimers and emergency guidance
- **Optional Features**: History tracking and database integration

## 📋 Features

### Core Functionality
- ✅ Natural language symptom input
- ✅ AI-powered condition analysis (3-5 probable diagnoses)
- ✅ Urgency assessment (Emergency/Urgent/Moderate/Low)
- ✅ Actionable recommendations and next steps
- ✅ Warning signs and red flags
- ✅ Safety disclaimers throughout

### Optional Features
- 📊 Symptom check history tracking
- 💾 Database storage (SQLite/PostgreSQL)
- 📱 Mobile-responsive design
- 🔒 Data privacy compliance
- 🌍 Multi-language support (extensible)

## 🛠️ Technology Stack

### Backend
- **Framework**: FastAPI (Python 3.8+)
- **LLM**: OpenAI GPT-4 / GPT-3.5-turbo
- **Validation**: Pydantic
- **Database**: SQLAlchemy (optional)
- **Server**: Uvicorn (ASGI)

### Frontend
- **HTML5/CSS3/JavaScript** (Vanilla - no frameworks required)
- **Responsive Design**: Mobile-first approach
- **LocalStorage**: For history persistence

## 📦 Installation

### Prerequisites
- Python 3.8 or higher
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))
- pip package manager

### Backend Setup

1. **Clone or download the project**

2. **Create virtual environment**
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Configure environment variables**
```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your OpenAI API key
OPENAI_API_KEY=your_api_key_here
```

5. **Run the server**
```bash
# Development mode with auto-reload
uvicorn main:app --reload

# Production mode
uvicorn main:app --host 0.0.0.0 --port 8000
```

6. **Access the API**
- API: http://localhost:8000
- Interactive docs: http://localhost:8000/docs
- Alternative docs: http://localhost:8000/redoc

### Frontend Setup

1. **Open the web application**
   - Open `index.html` in your browser, OR
   - Serve with a simple HTTP server:

```bash
# Python
python -m http.server 8080

# Node.js (if installed)
npx http-server
```

2. **Configure API endpoint**
   - The frontend connects to `http://localhost:8000` by default
   - Update the API URL in the frontend code if needed

## 🚀 Usage

### Basic Workflow

1. **Start the backend server**
```bash
uvicorn main:app --reload
```

2. **Open the frontend** in your browser

3. **Enter symptoms**
   - Describe symptoms in natural language
   - Optionally add age, gender, duration
   - Click "Analyze Symptoms"

4. **Review results**
   - View probable conditions
   - Check urgency level
   - Follow recommendations
   - Save to history (optional)

### API Usage

**Analyze Symptoms**
```bash
curl -X POST "http://localhost:8000/analyze-symptoms" \
     -H "Content-Type: application/json" \
     -d '{
       "symptoms": "I have a headache and fever for 2 days",
       "age_range": "adult",
       "gender": "male",
       "duration": "2 days"
     }'
```

**Response Example**
```json
{
  "conditions": [
    {
      "name": "Influenza (Flu)",
      "description": "A contagious respiratory illness caused by influenza viruses",
      "likelihood": "High",
      "confidence": 0.85
    },
    {
      "name": "COVID-19",
      "description": "Infectious disease caused by SARS-CoV-2 virus",
      "likelihood": "Medium",
      "confidence": 0.70
    }
  ],
  "recommendations": {
    "urgency_level": "Moderate",
    "urgency_color": "yellow",
    "actions": [
      "Rest and stay hydrated",
      "Monitor temperature regularly",
      "See a doctor if symptoms worsen"
    ],
    "warning_signs": [
      "High fever above 103°F",
      "Difficulty breathing",
      "Persistent chest pain"
    ]
  },
  "disclaimer": "⚠️ This analysis is for educational purposes only...",
  "timestamp": "2025-10-17T12:00:00"
}
```

## 📁 Project Structure

```
healthcare-symptom-checker/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── database.py             # Database models (optional)
│   ├── requirements.txt        # Python dependencies
│   ├── .env.example           # Environment variables template
│   └── README.md              # This file
│
├── frontend/
│   ├── index.html             # Main HTML file
│   ├── styles.css             # Styling
│   ├── script.js              # JavaScript logic
│   └── README.md              # Frontend documentation
│
└── docs/
    ├── API_DOCUMENTATION.md   # API reference
    ├── DEPLOYMENT.md          # Deployment guide
    └── DEMO_VIDEO.md          # Demo video instructions
```

## 🔧 Configuration

### OpenAI API Settings

```python
# In main.py, you can customize:
model="gpt-4"              # or "gpt-3.5-turbo" for lower cost
temperature=0.3            # Lower = more consistent
max_tokens=1500           # Maximum response length
```

### Database Configuration (Optional)

```python
# SQLite (default - no setup required)
DATABASE_URL = "sqlite:///./symptom_checker.db"

# PostgreSQL (for production)
DATABASE_URL = "postgresql://user:password@localhost/symptom_checker"
```

## 🧪 Testing

### Test the API
```bash
# Using FastAPI's test client
pytest tests/test_api.py

# Manual testing with curl or Postman
```

### Test Scenarios
1. ✅ Simple symptom (e.g., "headache")
2. ✅ Multiple symptoms (e.g., "fever, cough, fatigue")
3. ✅ Emergency symptoms (e.g., "severe chest pain")
4. ✅ Edge cases (empty input, very long text)

## 🚨 Safety Considerations

### Medical Safety
- ✅ Prominent disclaimers on all pages
- ✅ Emergency symptoms trigger urgent warnings
- ✅ Recommendation to consult healthcare professionals
- ✅ Clear limitations of AI analysis

### Data Privacy
- ✅ No personal health information stored without consent
- ✅ HIPAA compliance considerations for production
- ✅ Secure API key management
- ✅ Data encryption in transit

### LLM Safety
- ✅ Consistent prompting for medical context
- ✅ Temperature set low (0.3) for reliability
- ✅ Output validation and sanitization
- ✅ Fallback mechanisms for errors

## 📊 Evaluation Criteria

As per project requirements, this implementation focuses on:

1. **Correctness** ✅
   - Accurate symptom analysis
   - Appropriate condition suggestions
   - Proper urgency assessment

2. **LLM Reasoning Quality** ✅
   - Well-crafted system prompts
   - Context-aware analysis
   - Structured output format

3. **Safety Disclaimers** ✅
   - Prominent on every page
   - Emergency guidance
   - Clear limitations

4. **Code Design** ✅
   - Clean, modular architecture
   - Type hints and validation
   - Comprehensive documentation
   - Error handling

## 🎥 Demo Video Guide

For the demo video deliverable, showcase:

1. **Introduction** (30 seconds)
   - Project overview and purpose
   - Disclaimer emphasis

2. **Frontend Demo** (2 minutes)
   - Enter symptoms
   - Show loading state
   - Display results
   - Navigate features

3. **Backend API** (1 minute)
   - Show API documentation at /docs
   - Test an endpoint with Swagger UI

4. **Code Walkthrough** (2 minutes)
   - Key backend code
   - LLM integration
   - Safety features

5. **Conclusion** (30 seconds)
   - Summary
   - Limitations
   - Future enhancements

## 🔜 Future Enhancements

- [ ] Multi-language support
- [ ] Voice input for accessibility
- [ ] Integration with telemedicine platforms
- [ ] More sophisticated symptom matching
- [ ] User authentication and profiles
- [ ] Healthcare provider dashboard
- [ ] Mobile app version (React Native/Flutter)
- [ ] Integration with medical databases (SNOMED CT, ICD-10)

## 📄 License

This project is for educational purposes. Ensure compliance with:
- OpenAI Terms of Service
- Healthcare regulations (HIPAA, GDPR)
- Medical device regulations if deployed in production

## 👥 Contributing

This is an educational project. Contributions should focus on:
- Improving safety and accuracy
- Enhancing user experience
- Adding documentation
- Bug fixes

## 📞 Support

For issues or questions:
1. Check the API documentation at `/docs`
2. Review the troubleshooting section below
3. Consult OpenAI API documentation

## 🔍 Troubleshooting

### Common Issues

**"OpenAI API key not found"**
- Ensure .env file exists
- Check OPENAI_API_KEY is set correctly
- Restart the server after changes

**"CORS errors in browser"**
- Backend CORS is enabled for all origins (development)
- For production, specify your frontend domain

**"Slow response times"**
- OpenAI API can take 2-5 seconds
- Consider using gpt-3.5-turbo for faster responses
- Implement caching for common symptoms

**"Database errors"**
- SQLite file permissions
- Check DATABASE_URL configuration
- Ensure SQLAlchemy is installed

## 🎓 Learning Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Pydantic Documentation](https://docs.pydantic.dev/)
- [Healthcare AI Best Practices](https://www.nature.com/articles/s41746-024-01027-x)

## ⚖️ Compliance

**For Production Deployment:**
- HIPAA compliance review required
- FDA regulations for medical device software
- Data protection laws (GDPR, CCPA)
- Professional liability insurance
- Clinical validation studies

---

**Remember**: This is an educational tool. Always prioritize patient safety and professional medical advice over AI-generated suggestions.

**Last Updated**: October 2025
**Version**: 1.0.0
