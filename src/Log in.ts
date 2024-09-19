// Selecteer het login en registratie formulier
const loginForm: HTMLElement = document.getElementById("loginForm")!;
const registerForm: HTMLElement = document.getElementById("registerForm")!;

// Selecteer de links om te schakelen tussen login en registratie formulieren
const registerLink: HTMLElement = document.getElementById("registerLink")!;
const loginLink: HTMLElement = document.getElementById("loginLink")!;

// Voeg event listeners toe aan de links
registerLink.addEventListener("click", () => {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
});

loginLink.addEventListener("click", () => {
    registerForm.style.display = "none";
    loginForm.style.display = "block";
});

// Event listener voor formulier validatie voor wachtwoord bevestigen
const registerPassword: HTMLInputElement = document.getElementById("register-password") as HTMLInputElement;
const confirmPassword: HTMLInputElement = document.getElementById("confirm-password") as HTMLInputElement;

confirmPassword.addEventListener("input", () => {
    if (registerPassword.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Wachtwoorden komen niet overeen.");
    }
    else {
        confirmPassword.setCustomValidity("");
    }
});

// Selecteer het foutmeldingselement
const loginError: HTMLElement = document.getElementById("loginError")!;

// Functie om foutmelding te tonen
function showLoginError(message: string): void {
    loginError.textContent = message;
}

// Selecteer het element voor accountgegevens
const accountDetails: HTMLElement = document.getElementById("accountDetails")!;

// Voeg event listener toe voor login form submission
document.querySelector("form")!.addEventListener("submit", event => {
    event.preventDefault();

    const loginIdentifier: HTMLInputElement = document.getElementById("login-identifier") as HTMLInputElement;
    const loginPassword: HTMLInputElement = document.getElementById("login-password") as HTMLInputElement;

    // Simuleer een fout voor demo-doeleinden
    if (loginIdentifier.value !== "correct" || loginPassword.value !== "password") {
        showLoginError("Mail/telefoonnummer/gebruikersnaam of wachtwoord is incorrect");
        accountDetails.style.display = "none"; // Verberg accountgegevens
    }
    else {
        showLoginError(""); // Verwijder foutmelding bij succesvolle login
        accountDetails.style.display = "block"; // Toon accountdetails
    }
});
