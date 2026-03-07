document.addEventListener('DOMContentLoaded', () => {
    const surveyForm = document.getElementById('surveyForm');
    const steps = document.querySelectorAll('.step');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const progressBar = document.getElementById('progressBar');
    const successMsg = document.getElementById('successMsg');

    let currentStep = 0;

    const updateForm = () => {
        // Show/Hide Steps
        steps.forEach((step, index) => {
            step.classList.toggle('d-none', index !== currentStep);
        });

        // Update Buttons
        prevBtn.classList.toggle('d-none', currentStep === 0);

        if (currentStep === steps.length - 1) {
            nextBtn.classList.add('d-none');
            submitBtn.classList.remove('d-none');
        } else {
            nextBtn.classList.remove('d-none');
            submitBtn.classList.add('d-none');
        }

        // Update Progress Bar
        const progress = ((currentStep + 1) / steps.length) * 100;
        progressBar.style.width = `${progress}%`;
        progressBar.setAttribute('aria-valuenow', progress);
    };

    const validateStep = (stepIndex) => {
        const currentStepEl = steps[stepIndex];
        const inputs = currentStepEl.querySelectorAll('input[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (input.type === 'radio') {
                const radioGroup = currentStepEl.querySelectorAll(`input[name="${input.name}"]`);
                const isChecked = Array.from(radioGroup).some(r => r.checked);
                if (!isChecked) {
                    isValid = false;
                    // Specific highlight for rating or colors
                    if (input.name === 'rating') document.getElementById('ratingFeedback').style.display = 'block';
                    if (input.name === 'colorPreference') document.getElementById('radioFeedback').style.display = 'block';
                } else {
                    if (input.name === 'rating') document.getElementById('ratingFeedback').style.display = 'none';
                    if (input.name === 'colorPreference') document.getElementById('radioFeedback').style.display = 'none';
                }
            } else if (!input.value || !input.checkValidity()) {
                isValid = false;
                input.classList.add('is-invalid');
            } else {
                input.classList.remove('is-invalid');
                input.classList.add('is-valid');
            }
        });

        return isValid;
    };

    nextBtn.addEventListener('click', () => {
        if (validateStep(currentStep)) {
            currentStep++;
            updateForm();
        }
    });

    prevBtn.addEventListener('click', () => {
        currentStep--;
        updateForm();
    });

    surveyForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateStep(currentStep)) return;

        const formData = new FormData(surveyForm);
        const data = {};

        // Handle normal inputs
        formData.forEach((value, key) => {
            if (key === 'features') {
                if (!data[key]) data[key] = [];
                data[key].push(value);
            } else {
                data[key] = value;
            }
        });

        try {
            const response = await fetch('/api/responses', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                surveyForm.classList.add('d-none');
                successMsg.classList.remove('d-none');
                progressBar.style.width = '100%';
                progressBar.classList.replace('bg-primary', 'bg-success');
            } else {
                const error = await response.json();
                alert('Error: ' + error.error);
            }
        } catch (error) {
            console.error('Submission Error:', error);
            alert('Failed to connect to server. Please ensure the backend is running.');
        }
    });
});
