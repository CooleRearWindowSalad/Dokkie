import { readStoredArray, writeStoredArray } from './storage';

const saveButton = document.getElementById('save-button') as HTMLButtonElement | null;
const outingNameInput = document.getElementById('outing-name') as HTMLInputElement | null;
const errorMessage = document.getElementById('error-message') as HTMLElement | null;
const savedOutingsList = document.getElementById('saved-outings-list') as HTMLUListElement | null;

function createOutingItem(outing: string, index: number): HTMLLIElement {
    const listItem = document.createElement('li');
    listItem.className = 'outing-item';

    const outingText = document.createElement('span');
    outingText.className = 'outing-text';
    outingText.textContent = outing;

    const redirectButton = document.createElement('button');
    redirectButton.className = 'redirect-button';
    redirectButton.innerHTML = '<i class="fas fa-arrow-right"></i>';
    redirectButton.addEventListener('click', () => {
        window.location.href = `bestaand uitje.html?outingIndex=${index}`;
    });

    listItem.append(outingText, redirectButton);
    return listItem;
}

function renderSavedOutings(): void {
    if (!savedOutingsList) {
        return;
    }

    const savedOutings = readStoredArray<string>('outings');
    savedOutingsList.innerHTML = '';

    savedOutings.forEach((outing, index) => {
        savedOutingsList.appendChild(createOutingItem(outing, index));
    });
}

function saveOuting(): void {
    if (!outingNameInput || !errorMessage) {
        return;
    }

    const outingName = outingNameInput.value.trim();

    if (!outingName) {
        errorMessage.textContent = 'Vul alstublieft de naam van het uitje in.';
        return;
    }

    const outings = readStoredArray<string>('outings');
    outings.push(outingName);
    writeStoredArray('outings', outings);

    errorMessage.textContent = '';
    outingNameInput.value = '';
    renderSavedOutings();
}

if (saveButton) {
    saveButton.addEventListener('click', saveOuting);
}

document.addEventListener('DOMContentLoaded', renderSavedOutings);
