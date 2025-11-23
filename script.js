// TerraTrek Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initGearChecklist();
    initTrailSelector();
    initSmoothScrolling();
    initAnimations();
});

// Gear Checklist Functionality
function initGearChecklist() {
    const checkboxes = document.querySelectorAll('.checklist-checkbox');
    const progressBar = document.querySelector('.progress-bar');
    const progressText = document.querySelector('.progress-text');
    const totalItems = checkboxes.length;
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateProgress();
        });
    });
    
    function updateProgress() {
        const checkedItems = document.querySelectorAll('.checklist-checkbox:checked').length;
        const percentage = (checkedItems / totalItems) * 100;
        
        // Update progress bar
        progressBar.style.width = percentage + '%';
        progressText.textContent = `${checkedItems} of ${totalItems} items packed`;
        
        // Add completion celebration
        if (checkedItems === totalItems) {
            celebrateCompletion();
        }
    }
    
    function celebrateCompletion() {
        // Add celebration animation
        progressBar.style.background = 'linear-gradient(45deg, #E76F51, #FEFAE0, #E76F51)';
        progressBar.style.backgroundSize = '200% 200%';
        progressBar.style.animation = 'celebration 2s ease-in-out';
        
        // Show completion message
        setTimeout(() => {
            const completionMessage = document.createElement('div');
            completionMessage.className = 'completion-message';
            completionMessage.innerHTML = `
                <div class="alert alert-success mt-3">
                    <i class="fas fa-check-circle"></i>
                    <strong>Congratulations!</strong> You're all set for your adventure!
                </div>
            `;
            document.querySelector('.checklist-progress').appendChild(completionMessage);
        }, 1000);
    }
}

// Trail Difficulty Selector
function initTrailSelector() {
    const difficultyButtons = document.querySelectorAll('.difficulty-btn');
    const trailDetails = document.getElementById('trail-details');
    
    const trailData = {
        easy: {
            title: 'Easy Trails',
            description: 'Perfect for beginners and families. Well-maintained paths with minimal elevation gain.',
            details: [
                'Distance: 1-3 miles',
                'Elevation gain: 0-500 ft',
                'Time: 1-2 hours',
                'Difficulty: Beginner friendly'
            ]
        },
        moderate: {
            title: 'Moderate Trails',
            description: 'Great for those with some hiking experience. Moderate elevation changes and varied terrain.',
            details: [
                'Distance: 3-6 miles',
                'Elevation gain: 500-1500 ft',
                'Time: 2-4 hours',
                'Difficulty: Some experience recommended'
            ]
        },
        hard: {
            title: 'Hard Trails',
            description: 'Challenging trails for experienced hikers. Steep climbs and rugged terrain.',
            details: [
                'Distance: 6-10 miles',
                'Elevation gain: 1500-3000 ft',
                'Time: 4-8 hours',
                'Difficulty: Experienced hikers only'
            ]
        },
        expert: {
            title: 'Expert Trails',
            description: 'Extreme trails for expert adventurers. Technical terrain and significant elevation gain.',
            details: [
                'Distance: 10+ miles',
                'Elevation gain: 3000+ ft',
                'Time: 8+ hours',
                'Difficulty: Expert level required'
            ]
        }
    };
    
    difficultyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const difficulty = this.getAttribute('data-difficulty');
            
            // Remove active class from all buttons
            difficultyButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update trail details
            updateTrailDetails(difficulty);
        });
    });
    
    function updateTrailDetails(difficulty) {
        const data = trailData[difficulty];
        
        trailDetails.innerHTML = `
            <h3>${data.title}</h3>
            <p>${data.description}</p>
            <ul>
                ${data.details.map(detail => `<li>${detail}</li>`).join('')}
            </ul>
        `;
        
        // Add animation effect
        trailDetails.style.opacity = '0';
        trailDetails.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            trailDetails.style.transition = 'all 0.5s ease';
            trailDetails.style.opacity = '1';
            trailDetails.style.transform = 'translateY(0)';
        }, 100);
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animation Effects
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.gear-card, .story-card, .testimonial-card, .checklist-container, .trail-selector-container');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .gear-card, .story-card, .testimonial-card, .checklist-container, .trail-selector-container {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        @keyframes celebration {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        .completion-message {
            animation: slideInUp 0.5s ease;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// CTA Button Interactions
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-outline-primary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle specific button actions
            const buttonText = this.textContent.toLowerCase();
            
            if (buttonText.includes('shop') || buttonText.includes('gear')) {
                e.preventDefault();
                showComingSoon('Gear Shop');
            } else if (buttonText.includes('download') || buttonText.includes('app')) {
                e.preventDefault();
                showComingSoon('Mobile App');
            } else if (buttonText.includes('explore')) {
                e.preventDefault();
                showComingSoon('Gear Collection');
            }
        });
    });
});

// Coming Soon Modal
function showComingSoon(feature) {
    const modal = document.createElement('div');
    modal.className = 'coming-soon-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Coming Soon!</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <i class="fas fa-rocket"></i>
                    <p>The ${feature} is currently under development. Stay tuned for updates!</p>
                    <button class="btn btn-primary notify-btn">Notify Me When Ready</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .coming-soon-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-overlay {
            background: rgba(27, 67, 50, 0.9);
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .modal-content {
            background: var(--light-green);
            border-radius: 20px;
            padding: 40px;
            max-width: 500px;
            width: 100%;
            text-align: center;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            animation: modalSlideIn 0.3s ease;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .modal-header h3 {
            color: var(--sand-beige);
            margin: 0;
            font-size: 1.8rem;
        }
        
        .close-btn {
            background: none;
            border: none;
            color: var(--sand-beige);
            font-size: 2rem;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-body i {
            font-size: 3rem;
            color: var(--orange-cta);
            margin-bottom: 20px;
        }
        
        .modal-body p {
            color: var(--sand-beige);
            font-size: 1.1rem;
            margin-bottom: 25px;
        }
        
        .notify-btn {
            background-color: var(--orange-cta);
            border: none;
            color: white;
            padding: 12px 25px;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .notify-btn:hover {
            background-color: #d55a3f;
            transform: translateY(-2px);
        }
        
        @keyframes modalSlideIn {
            from {
                opacity: 0;
                transform: scale(0.8) translateY(-50px);
            }
            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
    `;
    document.head.appendChild(modalStyle);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-btn');
    const overlay = modal.querySelector('.modal-overlay');
    const notifyBtn = modal.querySelector('.notify-btn');
    
    function closeModal() {
        modal.style.animation = 'modalSlideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.head.removeChild(modalStyle);
        }, 300);
    }
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
    notifyBtn.addEventListener('click', function() {
        alert('Thank you! We\'ll notify you when this feature is ready.');
        closeModal();
    });
    
    // Add slide out animation
    const slideOutStyle = document.createElement('style');
    slideOutStyle.textContent = `
        @keyframes modalSlideOut {
            from {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
            to {
                opacity: 0;
                transform: scale(0.8) translateY(-50px);
            }
        }
    `;
    document.head.appendChild(slideOutStyle);
}

// Trail Conditions Feature
document.addEventListener('DOMContentLoaded', function() {
    const trailConditions = document.querySelector('.top-bar-text:last-child');
    
    if (trailConditions) {
        trailConditions.style.cursor = 'pointer';
        trailConditions.addEventListener('click', function() {
            showTrailConditions();
        });
    }
});

function showTrailConditions() {
    const conditions = [
        { trail: 'Mountain Peak Trail', condition: 'Good', color: '#40916C' },
        { trail: 'Forest Loop', condition: 'Excellent', color: '#40916C' },
        { trail: 'Riverside Path', condition: 'Wet', color: '#E76F51' },
        { trail: 'Summit Trail', condition: 'Closed', color: '#D55A3F' }
    ];
    
    const modal = document.createElement('div');
    modal.className = 'trail-conditions-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Current Trail Conditions</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    ${conditions.map(condition => `
                        <div class="condition-item">
                            <span class="trail-name">${condition.trail}</span>
                            <span class="condition-status" style="color: ${condition.color}">
                                ${condition.condition}
                            </span>
                        </div>
                    `).join('')}
                    <p class="update-time">Last updated: ${new Date().toLocaleString()}</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add styles and close functionality (similar to coming soon modal)
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .trail-conditions-modal .modal-content {
            background: var(--light-green);
            border-radius: 20px;
            padding: 30px;
            max-width: 600px;
            width: 100%;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        
        .condition-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            background: var(--dark-green);
            border-radius: 10px;
            margin-bottom: 10px;
        }
        
        .trail-name {
            color: var(--sand-beige);
            font-weight: 600;
        }
        
        .condition-status {
            font-weight: bold;
            text-transform: uppercase;
        }
        
        .update-time {
            color: var(--sand-beige);
            opacity: 0.7;
            font-size: 0.9rem;
            text-align: center;
            margin-top: 20px;
        }
    `;
    document.head.appendChild(modalStyle);
    
    // Close functionality
    const closeBtn = modal.querySelector('.close-btn');
    const overlay = modal.querySelector('.modal-overlay');
    
    function closeModal() {
        document.body.removeChild(modal);
        document.head.removeChild(modalStyle);
    }
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
}
