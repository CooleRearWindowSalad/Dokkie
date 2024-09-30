/* eslint-disale */
const saveButton = document.getElementById("save-button");
const outingNameInput = document.getElementById("outing-name");
const errorMessage = document.getElementById("error-message");
const SavedOutingsLijst = document.getElementById("saved-outings-lijst");

function displaySavedOutings () {
    const savedOutingNames = (localStorage.getItem("outings"));
}
savedOutingsList.innerHTML = "";
if (savedOutings.length === 0) {
    savedOutingsList.textContent = "Er zijn nog geen uitjes opgeslagen.";
} else {
    savedOutings.forEach((outing) => {
        const li = document.createElement("li");
        li.textContent = outing;
        savedOutingsList.appendChild(li);
    });
}


if (saveButton) {
    saveButton.addEventListener("click", () => {
        const outingName = outingNameInput.value;
        if (outingName === "") {
            if (errorMessage instanceof HTMLElement) {
                errorMessage.textContent = "Vul alstublieft de naam van het uitje in.";
            }
            return;
        }

        const outings = JSON.parse(localStorage.getItem("outings") || "[]"); 
        outings.push(outingName);
        localStorage.setItem("outings", JSON.stringify(outings));

        if (errorMessage instanceof HTMLElement) {
            errorMessage.textContent = ""; // Foutmelding wissen
        }
        if (outingNameInput instanceof HTMLInputElement) {
            outingNameInput.value = ""; // Invoerveld leegmaken
        }
        displaySavedOutings()
    });    document.addEventListener("DOMContentLoaded", displaySavedOutings);
}
