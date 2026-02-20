// Progress tracking
const form = document.getElementById('survey-form');
const progressFill = document.getElementById('progress-fill');
const formSections = document.querySelectorAll('.form-section');

function updateProgress() {
    const totalFields = form.querySelectorAll('input, select, textarea').length;
    const filledFields = Array.from(form.querySelectorAll('input, select, textarea'))
        .filter(field => {
            if (field.type === 'checkbox' || field.type === 'radio') {
                return field.checked;
            }
            return field.value.trim() !== '';
        }).length;
    
    const progress = (filledFields / totalFields) * 100;
    progressFill.style.width = `${progress}%`;
}

// Rating system
const ratingOptions = document.querySelectorAll('.rating-option');
const satisfactionInput = document.getElementById('satisfaction');

ratingOptions.forEach(option => {
    option.addEventListener('click', function() {
        ratingOptions.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        satisfactionInput.value = this.dataset.value;
        updateProgress();
    });
    
    option.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});

// NPS rating
const npsBtns = document.querySelectorAll('.nps-btn');
const recommendInput = document.getElementById('recommend');

npsBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        npsBtns.forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        recommendInput.value = this.dataset.value;
        updateProgress();
    });
    
    btn.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});

// Emoji rating
const emojiBtns = document.querySelectorAll('.emoji-btn');
const supportInput = document.getElementById('support');

emojiBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        emojiBtns.forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        supportInput.value = this.dataset.value;
        updateProgress();
    });
    
    btn.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});

// Form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\(\)]+$/;
    return phone === '' || re.test(phone);
}

function validateForm() {
    let isValid = true;
    const errors = {};
    
    // Name validation
    const name = document.getElementById('full-name');
    const nameError = document.getElementById('name-error');
    if (!name.value.trim()) {
        nameError.textContent = 'Name is required';
        name.classList.add('error');
        isValid = false;
    } else {
        nameError.textContent = '';
        name.classList.remove('error');
    }
    
    // Email validation
    const email = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    if (!email.value.trim()) {
        emailError.textContent = 'Email is required';
        email.classList.add('error');
        isValid = false;
    } else if (!validateEmail(email.value)) {
        emailError.textContent = 'Please enter a valid email address';
        email.classList.add('error');
        isValid = false;
    } else {
        emailError.textContent = '';
        email.classList.remove('error');
    }
    
    // Phone validation (optional)
    const phone = document.getElementById('phone');
    if (phone.value && !validatePhone(phone.value)) {
        showNotification('Please enter a valid phone number', 'error');
        phone.classList.add('error');
        isValid = false;
    } else {
        phone.classList.remove('error');
    }
    
    // Satisfaction rating validation
    if (!satisfactionInput.value) {
        showNotification('Please rate your satisfaction', 'error');
        document.querySelector('.rating-question').classList.add('shake');
        setTimeout(() => {
            document.querySelector('.rating-question').classList.remove('shake');
        }, 300);
        isValid = false;
    }
    
    // Recommend rating validation
    if (!recommendInput.value) {
        showNotification('Please rate how likely you are to recommend us', 'error');
        isValid = false;
    }
    
    // Improvements validation
    const improvements = document.getElementById('improvements');
    if (!improvements.value.trim()) {
        improvements.classList.add('error');
        isValid = false;
    } else {
        improvements.classList.remove('error');
    }
    
    return isValid;
}

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        // Collect form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Add rating values
        data.satisfaction = satisfactionInput.value;
        data.recommend = recommendInput.value;
        data.support = supportInput.value;
        
        console.log('Survey submitted:', data);
        
        // Show thank you modal
        const modal = document.getElementById('thankyou-modal');
        modal.classList.add('show');
        
        // Reset form after delay
        setTimeout(() => {
            form.reset();
            satisfactionInput.value = '';
            recommendInput.value = '';
            supportInput.value = '';
            ratingOptions.forEach(opt => opt.classList.remove('selected'));
            npsBtns.forEach(btn => btn.classList.remove('selected'));
            emojiBtns.forEach(btn => btn.classList.remove('selected'));
            updateProgress();
        }, 3000);
        
        // Show success notification
        showNotification('Survey submitted successfully!', 'success');
    } else {
        showNotification('Please fill in all required fields', 'error');
    }
});

// Save progress
const saveBtn = document.getElementById('save-progress');
saveBtn.addEventListener('click', () => {
    const formData = {};
    form.querySelectorAll('input, select, textarea').forEach(field => {
        if (field.type === 'checkbox') {
            formData[field.name] = field.checked;
        } else if (field.type === 'radio') {
            if (field.checked) {
                formData[field.name] = field.value;
            }
        } else {
            formData[field.name] = field.value;
        }
    });
    
    // Add rating values
    formData.satisfaction = satisfactionInput.value;
    formData.recommend = recommendInput.value;
    formData.support = supportInput.value;
    
    localStorage.setItem('surveyProgress', JSON.stringify(formData));
    showNotification('Progress saved successfully!', 'success');
});

// Load saved progress
window.addEventListener('load', () => {
    const savedProgress = localStorage.getItem('surveyProgress');
    if (savedProgress) {
        const data = JSON.parse(savedProgress);
        
        // Populate form fields
        Object.keys(data).forEach(key => {
            const field = form.querySelector(`[name="${key}"]`);
            if (field) {
                if (field.type === 'checkbox') {
                    field.checked = data[key];
                } else if (field.type === 'radio') {
                    if (field.value === data[key]) {
                        field.checked = true;
                    }
                } else {
                    field.value = data[key];
                }
            }
        });
        
        // Restore ratings
        if (data.satisfaction) {
            satisfactionInput.value = data.satisfaction;
            document.querySelector(`.rating-option[data-value="${data.satisfaction}"]`).classList.add('selected');
        }
        
        if (data.recommend) {
            recommendInput.value = data.recommend;
            document.querySelector(`.nps-btn[data-value="${data.recommend}"]`).classList.add('selected');
        }
        
        if (data.support) {
            supportInput.value = data.support;
            document.querySelector(`.emoji-btn[data-value="${data.support}"]`).classList.add('selected');
        }
        
        updateProgress();
        showNotification('Saved progress loaded', 'success');
    }
});

// Close modal
const closeModal = document.getElementById('close-modal');
closeModal.addEventListener('click', () => {
    const modal = document.getElementById('thankyou-modal');
    modal.classList.remove('show');
});

// Update progress on input change
form.addEventListener('input', updateProgress);
form.addEventListener('change', updateProgress);

// Notification system
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl + S to save progress
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        saveBtn.click();
    }
    
    // Escape to close modal
    if (e.key === 'Escape') {
        const modal = document.getElementById('thankyou-modal');
        if (modal.classList.contains('show')) {
            modal.classList.remove('show');
        }
    }
    
    // Number keys for ratings (1-5 for satisfaction)
    if (e.key >= '1' && e.key <= '5' && !e.ctrlKey && !e.altKey) {
        const rating = document.querySelector(`.rating-option[data-value="${e.key}"]`);
        if (rating) {
            rating.click();
        }
    }
    
    // Arrow keys for NPS
    if (e.key >= '0' && e.key <= '9') {
        const nps = document.querySelector(`.nps-btn[data-value="${e.key}"]`);
        if (nps) {
            nps.click();
        }
    }
});

// Character count for textareas
document.querySelectorAll('textarea').forEach(textarea => {
    const counter = document.createElement('div');
    counter.className = 'char-counter';
    counter.style.cssText = `
        text-align: right;
        font-size: 0.85rem;
        color: var(--text-color);
        margin-top: 0.25rem;
    `;
    
    textarea.parentNode.appendChild(counter);
    
    textarea.addEventListener('input', () => {
        const maxLength = textarea.getAttribute('maxlength');
        if (maxLength) {
            const remaining = maxLength - textarea.value.length;
            counter.textContent = `${remaining} characters remaining`;
            
            if (remaining < 50) {
                counter.style.color = remaining < 10 ? 'var(--danger-color)' : 'var(--warning-color)';
            } else {
                counter.style.color = 'var(--text-color)';
            }
        } else {
            counter.textContent = `${textarea.value.length} characters`;
        }
    });
    
    textarea.dispatchEvent(new Event('input'));
});

// Initialize
console.log('Survey form loaded successfully!');