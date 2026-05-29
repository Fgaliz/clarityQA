// TestAI Landing Page Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuButton = document.querySelector('button.md\\:hidden');
    const navLinks = document.querySelector('.hidden.md\\:flex');
    
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function() {
            if (navLinks) {
                navLinks.classList.toggle('hidden');
                navLinks.classList.toggle('flex');
                navLinks.classList.toggle('flex-col');
                navLinks.classList.toggle('absolute');
                navLinks.classList.toggle('top-16');
                navLinks.classList.toggle('left-0');
                navLinks.classList.toggle('right-0');
                navLinks.classList.toggle('bg-gray-900');
                navLinks.classList.toggle('p-6');
                navLinks.classList.toggle('space-y-4');
                navLinks.classList.toggle('z-50');
                navLinks.classList.toggle('border-t');
                navLinks.classList.toggle('border-gray-800');
            }
        });
    }

    // Interactive AI Test Generator
    const generateTestButton = document.getElementById('generateTest');
    const testInput = document.getElementById('testInput');
    const testOutput = document.getElementById('testOutput');

    if (generateTestButton && testInput && testOutput) {
        generateTestButton.addEventListener('click', function() {
            const userInput = testInput.value.trim();
            
            if (!userInput) {
                alert('Please describe a test scenario first!');
                testInput.focus();
                return;
            }

            // Show loading state
            const originalText = generateTestButton.innerHTML;
            generateTestButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Generating...';
            generateTestButton.disabled = true;

            // Simulate AI processing delay
            setTimeout(() => {
                // Generate test based on input
                const generatedTest = generateTestFromDescription(userInput);
                
                // Update output with animation
                testOutput.innerHTML = '';
                typeWriterEffect(testOutput, generatedTest, 0);
                
                // Restore button state
                generateTestButton.innerHTML = originalText;
                generateTestButton.disabled = false;
            }, 1500);
        });

        // Add example test descriptions on click
        const exampleDescriptions = [
            "Test login with valid credentials",
            "Test adding multiple items to cart and checking out",
            "Test user profile update functionality",
            "Test search with filters and sorting",
            "Test form validation with invalid inputs"
        ];

        testInput.addEventListener('click', function() {
            if (this.value === this.getAttribute('placeholder') || this.value === '') {
                const randomExample = exampleDescriptions[Math.floor(Math.random() * exampleDescriptions.length)];
                this.value = randomExample;
            }
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navLinks && !navLinks.classList.contains('hidden')) {
                    mobileMenuButton.click();
                }
            }
        });
    });

    // Add hover effects to feature cards
    const featureCards = document.querySelectorAll('.bg-gray-900\\/50.border-gray-800');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Add animation to CTA buttons
    const ctaButtons = document.querySelectorAll('button.bg-gradient-to-r');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Counter animation for metrics (optional enhancement)
    const metrics = document.querySelectorAll('.metric-value');
    if (metrics.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const metric = entry.target;
                    const targetValue = parseInt(metric.getAttribute('data-value') || metric.textContent);
                    animateCounter(metric, 0, targetValue, 2000);
                    observer.unobserve(metric);
                }
            });
        }, { threshold: 0.5 });

        metrics.forEach(metric => observer.observe(metric));
    }
});

// Function to generate test code from description
function generateTestFromDescription(description) {
    const testTemplates = [
        `// AI-generated test case based on: "${description}"
describe('${getTestName(description)}', () => {
  it('should ${getTestAction(description)}', async () => {
    ${getTestSteps(description)}
  });
});`,
        `// TestAI generated this test from your description
test('${getTestName(description)}', async ({ page }) => {
  ${getTestSteps(description, 'playwright')}
});`,
        `// Generated by TestAI
Feature: ${getTestName(description)}
  Scenario: ${getTestAction(description)}
    ${getTestSteps(description, 'cucumber')}`
    ];

    const randomTemplate = testTemplates[Math.floor(Math.random() * testTemplates.length)];
    return randomTemplate;
}

// Helper functions for test generation
function getTestName(description) {
    const words = description.toLowerCase().split(' ').slice(0, 5);
    return words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function getTestAction(description) {
    const actions = [
        'perform the specified actions correctly',
        'execute the described workflow',
        'validate the expected behavior',
        'complete the user journey successfully'
    ];
    return actions[Math.floor(Math.random() * actions.length)];
}

function getTestSteps(description, framework = 'jest') {
    const steps = [
        'await page.goto(\'https://app.example.com\');',
        'await page.fill(\'#username\', \'testuser\');',
        'await page.fill(\'#password\', \'password123\');',
        'await page.click(\'button[type="submit"]\');',
        'await page.waitForNavigation();',
        'await page.click(\'.add-to-cart\');',
        'await page.click(\'#checkout\');',
        'await page.fill(\'#address\', \'123 Main St\');',
        'await page.click(\'#submit-order\');',
        'await expect(page.locator(\'.success-message\')).toBeVisible();'
    ];
    
    if (framework === 'cucumber') {
        return `Given I am on the homepage
    When I ${description.toLowerCase()}
    Then I should see the expected result`;
    }
    
    // Return 3-5 random steps
    const numSteps = 3 + Math.floor(Math.random() * 3);
    const selectedSteps = [];
    for (let i = 0; i < numSteps; i++) {
        selectedSteps.push(steps[Math.floor(Math.random() * steps.length)]);
    }
    return selectedSteps.join('\n    ');
}

// Typewriter effect for displaying generated tests
function typeWriterEffect(element, text, i) {
    if (i < text.length) {
        element.innerHTML += text.charAt(i);
        setTimeout(() => typeWriterEffect(element, text, i + 1), 10);
    }
}

// Counter animation for metrics
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.textContent.includes('%') ? '%' : '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Add parallax effect to hero section (optional)
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('section.container.mx-auto.px-6.py-16');
    
    if (heroSection) {
        const rate = scrolled * -0.5;
        heroSection.style.backgroundPosition = `center ${rate}px`;
    }
});