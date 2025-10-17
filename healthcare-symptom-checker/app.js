// Healthcare Symptom Checker Application
// Educational tool for symptom analysis and health condition recommendations

// Application State
let currentView = 'home';
let currentAnalysisResults = null;
let symptomHistory = [];

// Symptom Analysis Database
const SYMPTOM_DATABASE = {
    respiratory: ['cough', 'shortness of breath', 'wheezing', 'sore throat', 'congestion', 'runny nose', 'difficulty breathing'],
    pain: ['headache', 'chest pain', 'abdominal pain', 'back pain', 'joint pain', 'muscle pain'],
    fever: ['fever', 'chills', 'sweating', 'temperature', 'hot'],
    digestive: ['nausea', 'vomiting', 'diarrhea', 'constipation', 'stomach', 'appetite'],
    neurological: ['dizziness', 'confusion', 'numbness', 'tingling', 'weakness', 'lightheaded'],
    general: ['fatigue', 'tired', 'weight loss', 'insomnia', 'rash', 'itching']
};

// Medical Conditions Database
const CONDITIONS_DATABASE = [
    {
        name: 'Common Cold',
        symptoms: ['cough', 'sore throat', 'runny nose', 'congestion'],
        severity: 'Low',
        urgency: 'Monitor at Home',
        description: 'A viral infection of the upper respiratory tract causing mild symptoms'
    },
    {
        name: 'Influenza (Flu)',
        symptoms: ['fever', 'cough', 'fatigue', 'muscle pain', 'headache'],
        severity: 'Medium',
        urgency: 'See Doctor if Severe',
        description: 'A contagious respiratory illness caused by influenza viruses'
    },
    {
        name: 'COVID-19',
        symptoms: ['fever', 'cough', 'shortness of breath', 'fatigue', 'loss of taste'],
        severity: 'Medium',
        urgency: 'Get Tested, Isolate',
        description: 'Infectious disease caused by SARS-CoV-2 virus'
    },
    {
        name: 'Gastroenteritis',
        symptoms: ['nausea', 'vomiting', 'diarrhea', 'abdominal pain', 'fever'],
        severity: 'Medium',
        urgency: 'Stay Hydrated, See Doctor if Severe',
        description: 'Inflammation of the digestive tract, often called stomach flu'
    },
    {
        name: 'Migraine',
        symptoms: ['headache', 'nausea', 'sensitivity to light', 'dizziness'],
        severity: 'Medium',
        urgency: 'Manage with Medication',
        description: 'Severe recurring headaches often with nausea and light sensitivity'
    },
    {
        name: 'Tension Headache',
        symptoms: ['headache', 'fatigue', 'muscle pain'],
        severity: 'Low',
        urgency: 'Monitor at Home',
        description: 'Common headache caused by muscle tension and stress'
    },
    {
        name: 'Acute Bronchitis',
        symptoms: ['cough', 'chest pain', 'shortness of breath', 'fatigue', 'fever'],
        severity: 'Medium',
        urgency: 'See Doctor',
        description: 'Inflammation of the bronchial tubes'
    },
    {
        name: 'Pneumonia',
        symptoms: ['cough', 'fever', 'chest pain', 'shortness of breath', 'fatigue'],
        severity: 'High',
        urgency: 'See Doctor Promptly',
        description: 'Infection that inflames air sacs in lungs'
    },
    {
        name: 'Food Poisoning',
        symptoms: ['nausea', 'vomiting', 'diarrhea', 'abdominal pain', 'fever'],
        severity: 'Medium',
        urgency: 'Stay Hydrated',
        description: 'Illness from contaminated food or water'
    },
    {
        name: 'Anxiety Disorder',
        symptoms: ['chest pain', 'shortness of breath', 'dizziness', 'sweating', 'fatigue'],
        severity: 'Medium',
        urgency: 'Seek Mental Health Support',
        description: 'Mental health condition causing excessive worry and physical symptoms'
    },
    {
        name: 'Dehydration',
        symptoms: ['dizziness', 'fatigue', 'headache', 'dry mouth', 'weakness'],
        severity: 'Medium',
        urgency: 'Increase Fluid Intake',
        description: 'Condition caused by inadequate fluid intake or excessive fluid loss'
    },
    {
        name: 'Allergic Reaction',
        symptoms: ['rash', 'itching', 'swelling', 'shortness of breath', 'hives'],
        severity: 'Medium',
        urgency: 'Take Antihistamine, Monitor',
        description: 'Immune system response to allergens'
    }
];

// Emergency Symptoms - these trigger immediate medical attention warnings
const EMERGENCY_SYMPTOMS = [
    'chest pain', 'difficulty breathing', 'severe bleeding', 'unconscious',
    'stroke', 'heart attack', 'seizure', 'severe headache with stiff neck',
    'suicidal thoughts', 'severe allergic reaction', 'severe abdominal pain'
];

// Recommendation Templates
const RECOMMENDATIONS = {
    emergency: {
        message: '🚨 SEEK EMERGENCY MEDICAL ATTENTION IMMEDIATELY',
        actions: [
            'Call 911 or your local emergency number',
            'Do not drive yourself to the hospital',
            'Have someone stay with you if possible',
            'Be prepared to provide your medical history'
        ],
        urgencyLevel: 'emergency'
    },
    urgent: {
        message: 'See a healthcare provider within 24-48 hours',
        actions: [
            'Schedule an appointment with your doctor',
            'Monitor symptoms closely',
            'Seek immediate care if symptoms worsen',
            'Keep a record of symptom changes'
        ],
        urgencyLevel: 'urgent'
    },
    moderate: {
        message: 'Consider seeing a doctor if symptoms persist or worsen',
        actions: [
            'Rest and stay hydrated',
            'Monitor your symptoms for 3-5 days',
            'See a doctor if symptoms don\'t improve',
            'Use appropriate over-the-counter remedies'
        ],
        urgencyLevel: 'moderate'
    },
    low: {
        message: 'Self-care and monitoring recommended',
        actions: [
            'Get adequate rest and sleep',
            'Stay well hydrated',
            'Use over-the-counter remedies if needed',
            'See a doctor if symptoms persist beyond a week'
        ],
        urgencyLevel: 'low'
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set up form event listeners
    const symptomForm = document.getElementById('symptom-form');
    if (symptomForm) {
        symptomForm.addEventListener('submit', handleSymptomSubmit);
    }
    
    // Set up character counter
    const symptomsTextarea = document.getElementById('symptoms');
    if (symptomsTextarea) {
        symptomsTextarea.addEventListener('input', updateCharacterCount);
    }
    
    // Load saved history
    loadSymptomHistory();
    
    // Show recent checks if available
    displayRecentChecks();
    
    console.log('Healthcare Symptom Checker initialized successfully');
}

// View Management Functions
function showView(viewName) {
    // Hide all views
    const views = document.querySelectorAll('.view');
    views.forEach(view => view.classList.remove('active'));
    
    // Show target view
    const targetView = document.getElementById(viewName + '-view');
    if (targetView) {
        targetView.classList.add('active');
        currentView = viewName;
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function showHome() {
    showView('home');
    displayRecentChecks();
}

function showSymptomInput() {
    showView('symptom-input');
    // Focus on symptoms textarea
    setTimeout(() => {
        const textarea = document.getElementById('symptoms');
        if (textarea) textarea.focus();
    }, 100);
}

function showResults() {
    showView('results');
}

function showHistory() {
    showView('history');
    displaySymptomHistory();
}

// Form Handling Functions
function handleSymptomSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const symptoms = formData.get('symptoms').trim();
    
    if (!symptoms) {
        alert('Please describe your symptoms before submitting.');
        return;
    }
    
    if (symptoms.length < 10) {
        alert('Please provide a more detailed description of your symptoms.');
        return;
    }
    
    const analysisData = {
        symptoms: symptoms,
        ageRange: formData.get('ageRange') || 'Not specified',
        gender: formData.get('gender') || 'Not specified',
        duration: formData.get('duration') || 'Not specified',
        timestamp: new Date()
    };
    
    analyzeSymptoms(analysisData);
}

function clearForm() {
    const form = document.getElementById('symptom-form');
    if (form) {
        form.reset();
        updateCharacterCount();
    }
}

function updateCharacterCount() {
    const textarea = document.getElementById('symptoms');
    const counter = document.getElementById('char-count');
    
    if (textarea && counter) {
        const count = textarea.value.length;
        counter.textContent = count;
        
        // Change color based on character count
        if (count > 900) {
            counter.style.color = 'var(--color-error)';
        } else if (count > 700) {
            counter.style.color = 'var(--color-warning)';
        } else {
            counter.style.color = 'var(--color-text-secondary)';
        }
    }
}

// Symptom Analysis Engine
function analyzeSymptoms(data) {
    // Show loading view
    showView('loading');
    
    // Simulate loading steps
    simulateLoadingSteps();
    
    // Perform analysis after loading simulation
    setTimeout(() => {
        const results = performSymptomAnalysis(data);
        currentAnalysisResults = results;
        displayResults(results);
        showResults();
        
        // Save to history
        saveToHistory(data, results);
    }, 3000);
}

function simulateLoadingSteps() {
    const steps = document.querySelectorAll('.loading-step');
    
    steps.forEach(step => step.classList.remove('active'));
    
    // Step 1: Processing symptoms
    setTimeout(() => {
        if (steps[0]) steps[0].classList.add('active');
    }, 500);
    
    // Step 2: Matching conditions
    setTimeout(() => {
        if (steps[1]) steps[1].classList.add('active');
    }, 1500);
    
    // Step 3: Generating recommendations
    setTimeout(() => {
        if (steps[2]) steps[2].classList.add('active');
    }, 2500);
}

function performSymptomAnalysis(data) {
    const symptoms = data.symptoms.toLowerCase();
    const foundSymptoms = extractSymptoms(symptoms);
    const matchedConditions = matchConditions(foundSymptoms);
    const emergencyDetected = checkForEmergencySymptoms(symptoms);
    
    return {
        inputData: data,
        detectedSymptoms: foundSymptoms,
        conditions: matchedConditions,
        isEmergency: emergencyDetected,
        recommendations: generateRecommendations(matchedConditions, emergencyDetected),
        timestamp: new Date()
    };
}

function extractSymptoms(symptomsText) {
    const foundSymptoms = [];
    
    // Check each symptom category
    Object.keys(SYMPTOM_DATABASE).forEach(category => {
        SYMPTOM_DATABASE[category].forEach(symptom => {
            if (symptomsText.includes(symptom)) {
                foundSymptoms.push({
                    keyword: symptom,
                    category: category
                });
            }
        });
    });
    
    // Remove duplicates
    const uniqueSymptoms = foundSymptoms.filter((symptom, index, self) => 
        index === self.findIndex(s => s.keyword === symptom.keyword)
    );
    
    return uniqueSymptoms;
}

function matchConditions(detectedSymptoms) {
    const symptomKeywords = detectedSymptoms.map(s => s.keyword);
    const conditionMatches = [];
    
    CONDITIONS_DATABASE.forEach(condition => {
        const matchingSymptoms = condition.symptoms.filter(symptom => 
            symptomKeywords.some(keyword => 
                keyword.includes(symptom) || symptom.includes(keyword)
            )
        );
        
        if (matchingSymptoms.length > 0) {
            const confidence = Math.min((matchingSymptoms.length / condition.symptoms.length) * 100, 95);
            
            conditionMatches.push({
                ...condition,
                matchingSymptoms: matchingSymptoms,
                confidence: Math.round(confidence)
            });
        }
    });
    
    // Sort by confidence and return top matches
    return conditionMatches
        .sort((a, b) => b.confidence - a.confidence)
        .slice(0, 5);
}

function checkForEmergencySymptoms(symptomsText) {
    return EMERGENCY_SYMPTOMS.some(emergencySymptom => 
        symptomsText.includes(emergencySymptom)
    );
}

function generateRecommendations(conditions, isEmergency) {
    if (isEmergency) {
        return RECOMMENDATIONS.emergency;
    }
    
    if (conditions.length === 0) {
        return RECOMMENDATIONS.low;
    }
    
    // Determine urgency based on highest severity condition
    const highestSeverity = conditions[0]?.severity || 'Low';
    
    switch (highestSeverity) {
        case 'High':
            return RECOMMENDATIONS.urgent;
        case 'Medium':
            return RECOMMENDATIONS.moderate;
        default:
            return RECOMMENDATIONS.low;
    }
}

// Results Display Functions
function displayResults(results) {
    displayEmergencyAlert(results.isEmergency);
    displayConditions(results.conditions);
    displayRecommendations(results.recommendations);
}

function displayEmergencyAlert(isEmergency) {
    const emergencyAlert = document.getElementById('emergency-alert');
    if (emergencyAlert) {
        if (isEmergency) {
            emergencyAlert.style.display = 'block';
        } else {
            emergencyAlert.style.display = 'none';
        }
    }
}

function displayConditions(conditions) {
    const conditionsList = document.getElementById('conditions-list');
    if (!conditionsList) return;
    
    if (conditions.length === 0) {
        conditionsList.innerHTML = `
            <div class="condition-item">
                <p>We couldn't match your symptoms to specific conditions in our database. This doesn't mean nothing is wrong - please consider consulting a healthcare professional for a proper evaluation.</p>
            </div>
        `;
        return;
    }
    
    conditionsList.innerHTML = conditions.map(condition => `
        <div class="condition-item">
            <div class="condition-header">
                <h4 class="condition-name">${condition.name}</h4>
                <span class="severity-badge severity-${condition.severity.toLowerCase()}">
                    ${condition.severity} Risk
                </span>
            </div>
            <p class="condition-description">${condition.description}</p>
            <div class="confidence-bar">
                <div class="confidence-fill" style="width: ${condition.confidence}%"></div>
            </div>
            <div class="confidence-label">${condition.confidence}% match confidence</div>
        </div>
    `).join('');
}

function displayRecommendations(recommendations) {
    const recommendationsContent = document.getElementById('recommendations-content');
    if (!recommendationsContent) return;
    
    const urgencyClass = recommendations.urgencyLevel || 'moderate';
    
    recommendationsContent.innerHTML = `
        <div class="recommendation-item ${urgencyClass}">
            <div class="recommendation-header">${recommendations.message}</div>
            <ul class="recommendation-actions">
                ${recommendations.actions.map(action => `<li>${action}</li>`).join('')}
            </ul>
        </div>
    `;
}

// History Management Functions
function saveToHistory(inputData, results) {
    const historyItem = {
        id: Date.now(),
        timestamp: new Date(),
        symptoms: inputData.symptoms,
        ageRange: inputData.ageRange,
        gender: inputData.gender,
        duration: inputData.duration,
        topCondition: results.conditions.length > 0 ? results.conditions[0].name : 'No specific condition identified',
        isEmergency: results.isEmergency,
        results: results
    };
    
    symptomHistory.unshift(historyItem);
    
    // Keep only last 10 items
    if (symptomHistory.length > 10) {
        symptomHistory = symptomHistory.slice(0, 10);
    }
    
    // Save to memory (not localStorage due to sandbox restrictions)
    console.log('Symptom check saved to history:', historyItem);
}

function loadSymptomHistory() {
    // In a real application, this would load from localStorage
    // For this demo, we start with an empty array
    symptomHistory = [];
    console.log('Symptom history loaded');
}

function displaySymptomHistory() {
    const historyList = document.getElementById('history-list');
    if (!historyList) return;
    
    if (symptomHistory.length === 0) {
        historyList.innerHTML = `
            <div class="history-item">
                <div class="history-info">
                    <p>No previous symptom checks found. Start by checking your symptoms to build your health history.</p>
                </div>
            </div>
        `;
        return;
    }
    
    historyList.innerHTML = symptomHistory.map(item => `
        <div class="history-item">
            <div class="history-info">
                <div class="history-date">${formatDate(item.timestamp)}</div>
                <div class="history-symptoms">${truncateText(item.symptoms, 100)}</div>
                <div class="history-condition">Top match: ${item.topCondition}</div>
            </div>
            <button class="btn btn--outline btn--sm" onclick="viewHistoryDetails(${item.id})">
                View Details
            </button>
        </div>
    `).join('');
}

function displayRecentChecks() {
    const recentChecks = document.getElementById('recent-checks');
    const recentChecksList = document.getElementById('recent-checks-list');
    
    if (!recentChecks || !recentChecksList) return;
    
    if (symptomHistory.length === 0) {
        recentChecks.style.display = 'none';
        return;
    }
    
    recentChecks.style.display = 'block';
    
    const recentItems = symptomHistory.slice(0, 3);
    
    recentChecksList.innerHTML = recentItems.map(item => `
        <div class="recent-check-item">
            <div class="recent-check-info">
                <div class="recent-check-date">${formatDate(item.timestamp)}</div>
                <div class="recent-check-summary">${truncateText(item.symptoms, 80)}</div>
            </div>
            <button class="btn btn--outline btn--sm" onclick="viewHistoryDetails(${item.id})">
                View
            </button>
        </div>
    `).join('');
}

function viewHistoryDetails(itemId) {
    const item = symptomHistory.find(h => h.id === itemId);
    if (!item) return;
    
    currentAnalysisResults = item.results;
    displayResults(item.results);
    showResults();
}

function clearHistory() {
    if (confirm('Are you sure you want to clear your symptom check history? This action cannot be undone.')) {
        symptomHistory = [];
        displaySymptomHistory();
        displayRecentChecks();
        alert('Symptom history has been cleared.');
    }
}

// Utility Functions
function saveResults() {
    if (!currentAnalysisResults) {
        alert('No results to save.');
        return;
    }
    
    // Since we can't use localStorage, we'll simulate saving
    alert('Results saved to your local history. You can view them in the History section.');
}

function printResults() {
    if (!currentAnalysisResults) {
        alert('No results to print.');
        return;
    }
    
    // Create a print-friendly version
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        alert('Please allow popups to print results.');
        return;
    }
    
    const printContent = generatePrintContent(currentAnalysisResults);
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
}

function generatePrintContent(results) {
    const date = formatDate(results.timestamp);
    
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Healthcare Symptom Checker Results - ${date}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                .header { text-align: center; margin-bottom: 30px; }
                .disclaimer { background: #fff3cd; padding: 15px; border: 1px solid #ffeaa7; margin-bottom: 20px; }
                .section { margin-bottom: 25px; }
                .condition { margin-bottom: 15px; padding: 10px; border: 1px solid #ddd; }
                .emergency { background: #f8d7da; border-color: #f5c6cb; }
                ul { margin: 10px 0; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>Healthcare Symptom Checker Results</h1>
                <p>Generated on: ${date}</p>
            </div>
            
            <div class="disclaimer">
                <strong>IMPORTANT:</strong> This tool is for educational purposes only and does not replace professional medical advice. Always consult a healthcare provider for accurate diagnosis and treatment.
            </div>
            
            <div class="section">
                <h2>Input Information</h2>
                <p><strong>Symptoms:</strong> ${results.inputData.symptoms}</p>
                <p><strong>Age Range:</strong> ${results.inputData.ageRange}</p>
                <p><strong>Duration:</strong> ${results.inputData.duration}</p>
            </div>
            
            ${results.isEmergency ? '<div class="section emergency"><h2>⚠️ EMERGENCY ALERT</h2><p>SEEK IMMEDIATE MEDICAL ATTENTION</p></div>' : ''}
            
            <div class="section">
                <h2>Possible Conditions</h2>
                ${results.conditions.length > 0 ? 
                    results.conditions.map(condition => `
                        <div class="condition">
                            <h3>${condition.name} (${condition.confidence}% match)</h3>
                            <p>${condition.description}</p>
                            <p><strong>Severity:</strong> ${condition.severity}</p>
                        </div>
                    `).join('') :
                    '<p>No specific conditions identified.</p>'
                }
            </div>
            
            <div class="section">
                <h2>Recommendations</h2>
                <p><strong>${results.recommendations.message}</strong></p>
                <ul>
                    ${results.recommendations.actions.map(action => `<li>${action}</li>`).join('')}
                </ul>
            </div>
            
            <div class="section">
                <p><em>This report was generated by the Healthcare Symptom Checker educational tool.</em></p>
            </div>
        </body>
        </html>
    `;
}

function formatDate(date) {
    if (!date) return 'Unknown';
    
    const d = new Date(date);
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    
    return d.toLocaleDateString('en-US', options);
}

function truncateText(text, maxLength) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Error Handling
window.addEventListener('error', function(event) {
    console.error('Application error:', event.error);
    // In a production app, you might want to show a user-friendly error message
});

// Accessibility Enhancements
document.addEventListener('keydown', function(event) {
    // Add keyboard navigation support
    if (event.key === 'Escape') {
        // Close any open modals or return to home
        if (currentView !== 'home') {
            showHome();
        }
    }
});

// Application ready
console.log('Healthcare Symptom Checker application loaded and ready.');