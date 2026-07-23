import { readStoredArray, writeStoredArray } from './storage';

type Cost = {
    date: string;
    description: string;
    amount: number;
    paidBy: string;
};

type ParticipantBalances = Record<string, number>;

type ParticipantCosts = Record<string, number>;

const outingsList = document.getElementById('outings') as HTMLUListElement;
const outingNameElement = document.getElementById('outing-name') as HTMLElement;
const savedParticipantsList = document.getElementById('saved-participants') as HTMLUListElement;
const participantFields = document.getElementById('participant-fields') as HTMLElement;
const addParticipantButton = document.getElementById('add-participant') as HTMLButtonElement;
const saveParticipantsButton = document.getElementById('save-participants') as HTMLButtonElement;
const messageContainer = document.getElementById('message-container') as HTMLElement;
const costDateInput = document.getElementById('cost-date') as HTMLInputElement;
const costDescriptionInput = document.getElementById('cost-description') as HTMLInputElement;
const costAmountInput = document.getElementById('cost-amount') as HTMLInputElement;
const paidBySelect = document.getElementById('paid-by') as HTMLSelectElement;
const saveCostsButton = document.getElementById('save-costs') as HTMLButtonElement;
const totalCostElement = document.getElementById('total-cost') as HTMLElement;
const costsPerParticipantElement = document.getElementById('costs-per-participant') as HTMLElement;
const viewCostsButton = document.querySelector('.cost-link a') as HTMLAnchorElement;

let participantCount = 2;
const outings = readStoredArray<string>('outings');
let currentOutingIndex: number | null = null;

function renderOutings(): void {
    outingsList.innerHTML = '';

    outings.forEach((outing, index) => {
        const listItem = document.createElement('li');
        listItem.textContent = outing;
        listItem.dataset.index = String(index);
        outingsList.appendChild(listItem);
    });
}

function getParticipantsKey(index: number | null): string {
    return `participants_${index ?? 'current'}`;
}

function getCostsKey(index: number | null): string {
    return `costs_${index ?? 'current'}`;
}

function readParticipants(index: number | null): string[] {
    return readStoredArray<string>(getParticipantsKey(index));
}

function readCosts(index: number | null): Cost[] {
    return readStoredArray<Cost>(getCostsKey(index));
}

function renderParticipantFields(participants: string[]): void {
    participantFields.innerHTML = '';
    participantCount = Math.max(participants.length, 2);

    for (let index = 1; index <= participantCount; index += 1) {
        const input = document.createElement('input');
        input.type = 'text';
        input.id = `participant-${index}`;
        input.placeholder = `Deelnemer ${index}`;

        if (participants[index - 1]) {
            input.value = participants[index - 1];
        }

        participantFields.appendChild(input);
    }
}

function renderSavedParticipants(participants: string[]): void {
    savedParticipantsList.innerHTML = '';

    participants.forEach((participant) => {
        const listItem = document.createElement('li');
        listItem.textContent = participant;
        savedParticipantsList.appendChild(listItem);
    });
}

function populatePaidByDropdown(participants: string[]): void {
    paidBySelect.innerHTML = '<option value="">Kies een deelnemer</option>';

    participants.forEach((participant) => {
        const option = document.createElement('option');
        option.value = participant;
        option.textContent = participant;
        paidBySelect.appendChild(option);
    });
}

function setFormMessage(message: string, color: string): void {
    messageContainer.textContent = message;
    messageContainer.style.color = color;
}

function selectOuting(index: number): void {
    currentOutingIndex = index;
    const outingName = outings[index];
    outingNameElement.textContent = outingName;

    const savedParticipants = readParticipants(index);
    renderSavedParticipants(savedParticipants);
    populatePaidByDropdown(savedParticipants);
    renderParticipantFields(savedParticipants);

    const savedCosts = readCosts(index);
    renderCosts(savedCosts);
}

function handleOutingSelection(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;

    if (target?.tagName === 'LI') {
        const selectedOutingIndex = Number.parseInt(target.dataset.index ?? '0', 10);
        selectOuting(selectedOutingIndex);
    }
}

function addParticipantField(): void {
    participantCount += 1;
    const input = document.createElement('input');
    input.type = 'text';
    input.id = `participant-${participantCount}`;
    input.placeholder = `Deelnemer ${participantCount}`;
    participantFields.appendChild(input);
}

function saveParticipants(): void {
    const participants: string[] = [];

    for (let index = 1; index <= participantCount; index += 1) {
        const participantInput = document.getElementById(`participant-${index}`) as HTMLInputElement | null;

        if (!participantInput) {
            continue;
        }

        const participantName = participantInput.value.trim();

        if (participantName) {
            participants.push(participantName);
        }
    }

    if (participants.length >= 2) {
        writeStoredArray(getParticipantsKey(currentOutingIndex), participants);
        renderSavedParticipants(participants);
        populatePaidByDropdown(participants);
        setFormMessage('Deelnemers succesvol opgeslagen!', 'green');
    } else {
        setFormMessage('Er moeten minimaal 2 deelnemers worden toegevoegd.', 'red');
    }
}

function saveCosts(): void {
    const costDate = costDateInput.value;
    const costDescription = costDescriptionInput.value;
    const costAmount = costAmountInput.value;
    const paidBy = paidBySelect.value;

    if (!costDate || !costDescription || !costAmount || !paidBy) {
        setFormMessage('Vul alle velden in om de kosten op te slaan.', 'red');
        return;
    }

    const savedCosts = readCosts(currentOutingIndex);
    savedCosts.push({
        date: costDate,
        description: costDescription,
        amount: Number.parseFloat(costAmount),
        paidBy,
    });

    writeStoredArray(getCostsKey(currentOutingIndex), savedCosts);
    renderCosts(savedCosts);

    costDateInput.value = '';
    costDescriptionInput.value = '';
    costAmountInput.value = '';
    paidBySelect.value = '';
    setFormMessage('Kosten succesvol opgeslagen!', 'green');
}

function calculateBalances(participantCosts: ParticipantCosts, totalAmount: number): ParticipantBalances {
    const savedParticipants = readParticipants(currentOutingIndex);
    const perParticipantShare = savedParticipants.length > 0 ? totalAmount / savedParticipants.length : 0;
    const balances: ParticipantBalances = {};

    savedParticipants.forEach((participant) => {
        balances[participant] = (participantCosts[participant] ?? 0) - perParticipantShare;
    });

    return balances;
}

function displayBalances(balances: ParticipantBalances): void {
    const balanceSection = document.createElement('ul');

    Object.entries(balances).forEach(([participant, balance]) => {
        const listItem = document.createElement('li');
        const balanceText = balance.toFixed(2);

        if (balance > 0) {
            listItem.textContent = `${participant} krijgt €${balanceText} terug.`;
        } else if (balance < 0) {
            listItem.textContent = `${participant} moet €${Math.abs(balance).toFixed(2)} betalen.`;
        } else {
            listItem.textContent = `${participant} heeft precies betaald wat hij/zij moest.`;
        }

        balanceSection.appendChild(listItem);
    });

    const existingBalanceSection = document.getElementById('balances');

    if (existingBalanceSection) {
        existingBalanceSection.replaceWith(balanceSection);
    } else {
        costsPerParticipantElement.parentElement?.appendChild(balanceSection);
    }

    balanceSection.id = 'balances';
}

function renderCosts(costs: Cost[]): void {
    let totalAmount = 0;
    const participantCosts: ParticipantCosts = {};
    const savedParticipants = readParticipants(currentOutingIndex);

    savedParticipants.forEach((participant) => {
        participantCosts[participant] = 0;
    });

    costs.forEach((cost) => {
        totalAmount += cost.amount;
        participantCosts[cost.paidBy] = (participantCosts[cost.paidBy] ?? 0) + cost.amount;
    });

    totalCostElement.textContent = `Totale kosten: €${totalAmount.toFixed(2)}`;
    displayBalances(calculateBalances(participantCosts, totalAmount));
}

function createPopupContent(savedCosts: Cost[], savedParticipants: string[]): string {
    let popupContent = `
        <div class="popup-content">
            <span class="close">&times;</span>
            <h2>Kosten Overzicht</h2>
            <ul>`;

    savedCosts.forEach((cost) => {
        const formattedDate = new Date(cost.date).toLocaleDateString();
        popupContent += `<li>${formattedDate}: ${cost.description} - €${cost.amount} (Betaald door: ${cost.paidBy})</li>`;
    });

    popupContent += `
            </ul>
            <div>${totalCostElement.textContent}</div>
            <h3>Kosten per Deelnemer</h3>
            <ul>`;

    const participantCosts: ParticipantCosts = {};

    savedParticipants.forEach((participant) => {
        participantCosts[participant] = 0;
    });

    savedCosts.forEach((cost) => {
        participantCosts[cost.paidBy] = (participantCosts[cost.paidBy] ?? 0) + cost.amount;
    });

    savedParticipants.forEach((participant) => {
        const participantTotal = (participantCosts[participant] ?? 0).toFixed(2);
        popupContent += `<li>${participant}: €${participantTotal}</li>`;
    });

    popupContent += `
            </ul>
        </div>`;

    return popupContent;
}

function showCostsPopup(): void {
    const savedCosts = readCosts(currentOutingIndex);
    const savedParticipants = readParticipants(currentOutingIndex);
    const popup = document.createElement('div');
    popup.className = 'popup';
    popup.innerHTML = createPopupContent(savedCosts, savedParticipants);
    document.body.appendChild(popup);

    const closeBtn = popup.querySelector('.close');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(popup);
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === popup) {
            document.body.removeChild(popup);
        }
    });
}

function initializeSelection(): void {
    const params = new URLSearchParams(window.location.search);
    const outingIndex = params.get('outingIndex');

    if (outingIndex !== null) {
        const selectedOutingIndex = Number.parseInt(outingIndex, 10);
        const selectedOuting = outingsList.querySelector(`li[data-index="${selectedOutingIndex}"]`) as HTMLElement | null;

        if (selectedOuting) {
            selectedOuting.click();
        }
    }
}

renderOutings();
outingsList.addEventListener('click', handleOutingSelection);
addParticipantButton.addEventListener('click', addParticipantField);
saveParticipantsButton.addEventListener('click', saveParticipants);
saveCostsButton.addEventListener('click', saveCosts);
viewCostsButton.addEventListener('click', (event) => {
    event.preventDefault();
    showCostsPopup();
});
document.addEventListener('DOMContentLoaded', initializeSelection);
