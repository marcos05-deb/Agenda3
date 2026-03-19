const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const switchToSignup = document.getElementById('switch-to-signup');
const switchToLogin = document.getElementById('switch-to-login');
const loginContainer = document.querySelector('.login-container');
const signupContainer = document.querySelector('.signup-container');

switchToSignup.addEventListener('click', () => {
    loginContainer.style.display = 'none';
    signupContainer.style.display = 'block';
});

switchToLogin.addEventListener('click', () => {
    loginContainer.style.display = 'block';
    signupContainer.style.display = 'none';
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    // Validación y envío de datos al servidor
    console.log('Iniciar Sesión:', email, password);
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email-signup').value;
    const password = document.getElementById('password-signup').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    if (password !== confirmPassword) {
        const error = document.createElement('p');
        error.classList.add('error');
        error.textContent = 'Las contraseñas no coinciden';
        signupForm.appendChild(error);
        return;
    }
    // Validación y envío de datos al servidor
    console.log('Regístrate:', fullname, email, password);
});
