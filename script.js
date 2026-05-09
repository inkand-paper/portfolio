document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Input values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Basic check
        if (name && email && message) {
            // Simple success display
            feedback.innerHTML = `
                <div class="alert alert-success">
                    Thank you, ${name}! Your message has been sent successfully.
                </div>
            `;
            contactForm.reset();
        } else {
            feedback.innerHTML = `
                <div class="alert alert-danger">
                    Please fill out all fields.
                </div>
            `;
        }
    });
});