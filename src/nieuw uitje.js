const saveButton = document.getElementById("save-button"); // Opslaan-knop element
const outingNameInput = document.getElementById("outing-name"); // Invoerveld voor uitjesnaam
const errorMessage = document.getElementById("error-message"); // Element om foutmeldingen te tonen
const savedOutingsList = document.getElementById("saved-outings-list"); // Lijst waarin opgeslagen uitjes worden weergegeven

// Functie om opgeslagen uitjes te laten zien
function displaySavedOutings() {
    const savedOutings = JSON.parse(localStorage.getItem("outings")) || []; // Haal opgeslagen uitjes uit localStorage, of maak een lege array als er niets is opgeslagen.

    savedOutingsList.innerHTML = ""; // Maak de lijst eerst leeg voordat we nieuwe items toevoegen

    // Voor elk opgeslagen uitje maken we een nieuw lijstitem aan
    savedOutings.forEach((outing, index) => { 
        const li = document.createElement("li"); // Maak een nieuw <li> element
        li.classList.add("outing-item"); // Een CSS-klasse toevoegen voor styling

        const outingText = document.createElement("span"); // Maak een <span> element om de naam van het uitje te tonen
        outingText.classList.add("outing-text"); // Voeg een CSS-klasse toe voor styling
        outingText.textContent = outing; // Vul de naam van het uitje in de <span>
        li.appendChild(outingText); // Voeg de <span> toe aan het <li>-element

        // Maak een knop die de gebruiker naar de pagina met details van het uitje leidt
        const redirectButton = document.createElement("button"); 
        redirectButton.innerHTML = '<i class="fas fa-arrow-right"></i>'; // Knop met een pijl-icoon
        redirectButton.classList.add("redirect-button"); // Voeg een CSS-klasse toe voor styling
        redirectButton.onclick = function() {
            window.location.href = `bestaand uitje.html?outingIndex=${index}`; // Stuur de gebruiker naar uitjes.html met het indexnummer van het uitje in de URL
        };
        li.appendChild(redirectButton); // Voeg de knop toe aan het <li>-element

        savedOutingsList.appendChild(li); // Voeg het complete <li> element toe aan de lijst
    });
}

// Controleer of de knop om op te slaan bestaat
if (saveButton) {
    saveButton.addEventListener("click", () => {
        const outingName = outingNameInput.value.trim(); // Haal de ingevoerde uitjesnaam op en verwijder eventuele spaties aan het begin en einde

        // Controleer of de uitjesnaam leeg is
        if (outingName === "") {
            errorMessage.textContent = "Vul alstublieft de naam van het uitje in."; // Toon foutmelding als het veld leeg is
            return; // Stoppen met uitvoeren van de functie
        }

        // Haal bestaande uitjes uit localStorage of maak een lege array als er nog niets is opgeslagen
        const outings = JSON.parse(localStorage.getItem("outings")) || [];
        outings.push(outingName); // Voeg de nieuwe uitjesnaam toe aan de array
        localStorage.setItem("outings", JSON.stringify(outings)); // De bijgewerkte array opslaan in localStorage

        errorMessage.textContent = ""; // Wis eventuele foutmeldingen
        outingNameInput.value = ""; // Maak het invoerveld leeg voor nieuwe invoer
        displaySavedOutings(); // Werk de lijst met opgeslagen uitjes bij
    });
}

// Wanneer de pagina volledig is geladen, laat dan de opgeslagen uitjes zien
document.addEventListener("DOMContentLoaded", displaySavedOutings);
