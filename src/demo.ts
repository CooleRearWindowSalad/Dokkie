const saveButton: HTMLButtonElement = document.getElementById("save-button") as HTMLButtonElement;
const outingNameInput: HTMLInputElement = document.getElementById("outing-name") as HTMLInputElement;
const errorMessage: HTMLDivElement = document.getElementById("error-message") as HTMLDivElement;

saveButton.addEventListener("click", (): void => {
    const outingName: string = outingNameInput.value.trim();

    if (outingName === "") {
        errorMessage.textContent = "Vul alstublieft de naam van het uitje in.";
        return;
    }

    console.log(`Uitje opgeslagen: ${outingName}`);
    localStorage.setItem("outingName", outingName);
    errorMessage.textContent = ""; // Clear error message
    outingNameInput.value = ""; // Clear input field
});
