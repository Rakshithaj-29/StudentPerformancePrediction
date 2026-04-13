document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('prediction-form');
    const resultParent = document.getElementById('result-parent');
    const pageTitle = document.getElementById('page-title');
    
    // Range inputs
    const rangeInputs = ['motivation', 'stress', 'confidence'];
    rangeInputs.forEach(id => {
        const input = document.getElementById(id);
        const valSpan = document.getElementById(`${id}-val`);
        input.addEventListener('input', (e) => {
            valSpan.textContent = e.target.value;
        });
    });

    // Progress Tracking
    const formInputs = form.querySelectorAll('input, select');
    const progressBar = document.getElementById('form-progress');
    const progressText = document.getElementById('progress-text');
    const fieldsRemaining = document.getElementById('fields-remaining');

    const updateProgress = () => {
        let completed = 0;
        formInputs.forEach(input => {
            if (input.required) {
                if (input.value && input.value !== "") completed++;
            } else {
                completed++;
            }
        });

        const total = formInputs.length;
        const percentage = Math.round((completed / total) * 100);
        
        progressBar.style.width = `${percentage}%`;
        progressText.textContent = `Form Completion: ${percentage}%`;
        fieldsRemaining.textContent = `${total - completed} fields remaining`;
    };

    formInputs.forEach(input => {
        input.addEventListener('change', updateProgress);
        input.addEventListener('input', updateProgress);
    });

    updateProgress();
    
    // UI Elements for result
    const gaugeFill = document.getElementById('gauge-fill');
    const gaugeText = document.getElementById('gauge-text');
    const performanceLabel = document.getElementById('performance-label');
    const topStrength = document.getElementById('top-strength');
    const topWeakness = document.getElementById('top-weakness');
    const resetBtn = document.getElementById('reset-btn');

    // Advanced Prediction Logic
    const predictPerformance = (data) => {
        let score = 0;
        score += (data.cgpa / 10) * 25; 
        score += (data.attendance / 100) * 15;
        score += (data.internalMarks / 30) * 10;
        score += data.studyHours * 4; 
        score += data.assignments * 5;
        score += data.participation * 4;
        score += (data.motivation / 5) * 8;
        score += (data.confidence / 5) * 7;
        score -= (data.stress / 5) * 5; 
        score -= (data.mobileUsage) * 5; 
        score -= (data.travelTime) * 3; 
        score += (data.sleep >= 7 ? 3 : 0);
        
        score = Math.min(100, Math.max(0, score + 15)); 
        
        if (score >= 80) return { level: 'High', score: score, color: '#10b981' };
        if (score >= 45) return { level: 'Average', score: score, color: '#6366f1' };
        return { level: 'Low', score: score, color: '#ef4444' };
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const data = {
            age: parseInt(document.getElementById('age').value),
            gender: document.getElementById('gender').value,
            semester: document.getElementById('semester').value,
            cgpa: parseFloat(document.getElementById('cgpa').value),
            attendance: parseFloat(document.getElementById('attendance').value),
            internalMarks: parseFloat(document.getElementById('internal-marks').value),
            doubtMethod: document.getElementById('doubt-method').value,
            teacherHelp: document.getElementById('teacher-help').value,
            studyHours: parseFloat(document.getElementById('study-hours').value),
            assignments: parseFloat(document.getElementById('assignments').value),
            participation: parseFloat(document.getElementById('participation').value),
            extracurricular: document.getElementById('extracurricular').value,
            confidence: parseInt(document.getElementById('confidence').value),
            motivation: parseInt(document.getElementById('motivation').value),
            stress: parseInt(document.getElementById('stress').value),
            sleep: parseFloat(document.getElementById('sleep').value),
            mobileUsage: parseFloat(document.getElementById('mobile-usage').value),
            travelTime: parseFloat(document.getElementById('travel-time').value)
        };

        const prediction = predictPerformance(data);

        form.classList.add('hidden');
        document.querySelector('.progress-container').classList.add('hidden');
        resultParent.classList.remove('hidden');
        
        setTimeout(() => {
            const rotation = (prediction.score / 100) * 0.5;
            gaugeFill.style.transform = `rotate(${rotation}turn)`;
            gaugeFill.style.background = prediction.color;
            
            gaugeText.innerText = Math.round(prediction.score) + '%';
            performanceLabel.innerText = prediction.level + ' Performance';
            performanceLabel.style.color = prediction.color;

            if (data.cgpa > 8.5 && data.studyHours > 2) topStrength.innerText = 'High Academic Consistency';
            else if (data.motivation > 4) topStrength.innerText = 'Exceptional Intrinsic Motivation';
            else topStrength.innerText = 'Balanced Study Schedule';

            if (data.mobileUsage > 0.8) topWeakness.innerText = 'High Social Media Distraction';
            else if (data.stress > 4) topWeakness.innerText = 'Critical Academic Stress';
            else topWeakness.innerText = 'Participate in Extracurriculars';
            
        }, 100);
    });

    resetBtn.addEventListener('click', () => {
        form.classList.remove('hidden');
        document.querySelector('.progress-container').classList.remove('hidden');
        resultParent.classList.add('hidden');
        gaugeFill.style.transform = 'rotate(0turn)';
        form.reset();
        updateProgress();
        rangeInputs.forEach(id => {
            document.getElementById(`${id}-val`).textContent = '3';
        });
    });
});
