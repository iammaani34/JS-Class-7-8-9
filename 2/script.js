// // --- Theme Switcher Logic ---
// const themeToggleButton = document.getElementById('toggleTheme');
// const body = document.body;

// themeToggleButton.addEventListener('click', () => {
//     body.classList.toggle('dark-theme');
//     // Save the current theme preference to local storage
//     if (body.classList.contains('dark-theme')) {
//         localStorage.setItem('theme', 'dark');
//     } else {
//         localStorage.setItem('theme', 'light');
//     }
// });

// // Check for a saved theme preference when the page loads
// window.onload = () => {
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//         body.classList.add('dark-theme');
//     }
// };

// // --- Username Local Storage Logic ---
// const usernameForm = document.getElementById('username-form');
// const usernameInput = document.getElementById('username');
// const displayUsername = document.getElementById('display-username');

// // Function to save the username to local storage
// function saveUsername(username) {
//     localStorage.setItem('user_name', username);
//     displayStoredUsername();
// }

// // Function to display the stored username
// function displayStoredUsername() {
//     const storedUsername = localStorage.getItem('user_name');
//     if (storedUsername) {
//         displayUsername.textContent = `Welcome, ${storedUsername}!`;
//     } else {
//         displayUsername.textContent = 'No username stored.';
//     }
// }

// // Handle form submission
// usernameForm.addEventListener('submit', (event) => {
//     event.preventDefault();
//     const username = usernameInput.value.trim();
//     if (username) {
//         saveUsername(username);
//         alert('Username saved!');
//     }
// });

// // Check for and display the username when the page loads
// displayStoredUsername();










// --- Username Local Storage Logic ---
// const usernameForm = document.getElementById('username-form');
// const usernameInput = document.getElementById('username');
// const displayUsername = document.getElementById('display-username');

// // Function to save the username to local storage (multiple usernames)
// function saveUsername(username) {
//     let usernames = JSON.parse(localStorage.getItem('user_names')) || [];
//     usernames.push(username);
//     localStorage.setItem('user_names', JSON.stringify(usernames));
//     displayStoredUsernames();
// }

// // Function to display all stored usernames
// function displayStoredUsernames() {
//     const usernames = JSON.parse(localStorage.getItem('user_names')) || [];
//     if (usernames.length > 0) {
//         displayUsername.textContent = `Welcome, ${usernames.join(', ')}!`;
//     } else {
//         displayUsername.textContent = 'No usernames stored.';
//     }
// }

// // Handle form submission
// usernameForm.addEventListener('submit', (event) => {
//     event.preventDefault();
//     const username = usernameInput.value.trim();
//     if (username) {
//         saveUsername(username);
//         alert('Username saved!');
//     }
// });

// // Check for and display the usernames when the page loads
// displayStoredUsernames();






// ...existing code...

// --- Show Password on Hover Logic ---
const passwordInput = document.getElementById('password');
const showPasswordCheckbox = document.getElementById('show-password');
const showPasswordLabel = document.querySelector('label[for="show-password"]');

function showPassword() {
    passwordInput.type = 'text';
}

function hidePassword() {
    passwordInput.type = 'password';
}

if (showPasswordCheckbox && passwordInput) {
    showPasswordCheckbox.addEventListener('mouseenter', showPassword);
    showPasswordCheckbox.addEventListener('mouseleave', hidePassword);
}
if (showPasswordLabel && passwordInput) {
    showPasswordLabel.addEventListener('mouseenter', showPassword);
    showPasswordLabel.addEventListener('mouseleave', hidePassword);
}

// ...existing code...