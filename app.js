// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Registration form handler
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    
    // Hide the form
    document.getElementById('formContainer').classList.add('hidden');
    
    // Create and display user details
    const userDetailsHTML = `
        <p>Hello ${firstName} ${lastName}, welcome to Proleap academy here are your login credentails:</p>
        <p>Username: ${username}</p>
        <p>Email: ${email}</p>
    `;
    
    document.getElementById('userDetails').innerHTML = userDetailsHTML;
    
    // Show welcome message
    document.getElementById('welcomeMessage').classList.remove('hidden');
});