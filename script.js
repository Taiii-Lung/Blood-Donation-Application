// Function to switch visible pages
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('active');
    });

    // Show the requested page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.remove('hidden');
        activePage.classList.add('active');
    }
}

// Handle Login (Simulation)
function handleLogin(event) {
    event.preventDefault(); // Stop form from refreshing the page
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;

    if(email && pass) {
        alert("Login Successful! Welcome back.");
        showPage('home');
    }
}

// Handle Signup (Simulation)
function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const blood = document.getElementById('bloodGroup').value;
    
    if(name && blood) {
        alert(`Thank you ${name}! You have registered as a ${blood} donor.`);
        showPage('login');
    }
}