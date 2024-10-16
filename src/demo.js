const saveButton = document.getElementById("save-button");
const outingNameInput = document.getElementById("outing-name");
const errorMessage = document.getElementById("error-message");
const savedOutingsList = document.getElementById("saved-outings-list");

function displaySavedOutings() {
    const savedOutings = JSON.parse(localStorage.getItem("outings")) || [];

    savedOutingsList.innerHTML = "";

    savedOutings.forEach((outing, index) => { 
        const li = document.createElement("li");
        li.classList.add("outing-item");

        const outingText = document.createElement("span");
        outingText.classList.add("outing-text");
        outingText.textContent = outing;
        li.appendChild(outingText);

        const redirectButton = document.createElement("button");
        redirectButton.innerHTML = '<i class="fas fa-arrow-right"></i>';
        redirectButton.classList.add("redirect-button");
        redirectButton.onclick = function() {
            window.location.href = `uitjes.html?outingIndex=${index}`; 
        };
        li.appendChild(redirectButton);

        savedOutingsList.appendChild(li);
    });
}

if (saveButton) {
    saveButton.addEventListener("click", () => {
        const outingName = outingNameInput.value.trim();

        if (outingName === "") {
            errorMessage.textContent = "Vul alstublieft de naam van het uitje in.";
            return;
        }

        const outings = JSON.parse(localStorage.getItem("outings")) || [];
        outings.push(outingName);
        localStorage.setItem("outings", JSON.stringify(outings));

        errorMessage.textContent = "";
        outingNameInput.value = "";
        displaySavedOutings();
    });
}

document.addEventListener("DOMContentLoaded", displaySavedOutings);
