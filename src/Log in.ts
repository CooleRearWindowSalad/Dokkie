const loginForm: HTMLElement = document.getElementById("login-form") as HTMLElement;
const registerForm: HTMLElement = document.getElementById("register-form") as HTMLElement;
const showRegisterButton: HTMLElement = document.getElementById("show-register") as HTMLElement;
const showLoginButton: HTMLElement = document.getElementById("show-login") as HTMLElement;

showRegisterButton.addEventListener("click", () => {
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
});

showLoginButton.addEventListener("click", () => {
    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
});
