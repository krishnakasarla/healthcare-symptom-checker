// frontend-integration.js
// Example: How to call the backend API from your frontend

const API_BASE_URL = 'http://localhost:8000';

async function analyzeSymptoms(symptomsData) {
    try {
        const response = await fetch(`${API_BASE_URL}/analyze-symptoms`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                symptoms: symptomsData.symptoms,
                age_range: symptomsData.ageRange,
                gender: symptomsData.gender,
                duration: symptomsData.duration
            })
        });

        if (!response.ok) {
            throw new Error('Failed to analyze symptoms');
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Usage example
async function handleSymptomSubmit() {
    const symptomsData = {
        symptoms: "I have a headache and fever for 2 days",
        ageRange: "adult",
        gender: "male",
        duration: "2 days"
    };

    try {
        const results = await analyzeSymptoms(symptomsData);
        displayResults(results);
    } catch (error) {
        displayError(error);
    }
}

function displayResults(results) {
    console.log('Conditions:', results.conditions);
    console.log('Recommendations:', results.recommendations);
    console.log('Disclaimer:', results.disclaimer);
}
