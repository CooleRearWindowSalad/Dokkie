import { readStoredArray } from './storage';

type CostEntry = {
    amount: number | string;
    paidBy?: string;
    name?: string;
    date: string;
};

const costsList = document.getElementById('costs-list') as HTMLUListElement | null;
const outings = readStoredArray<string>('outings');
const filterBtn = document.getElementById('filterBtn') as HTMLButtonElement | null;
const modal = document.getElementById('filterModal') as HTMLElement | null;
const openFilterBtn = document.getElementById('openFilterBtn') as HTMLButtonElement | null;
const closeModalBtn = document.getElementById('closeModal') as HTMLButtonElement | null;

function closeModal(): void {
    if (modal) {
        modal.style.display = 'none';
    }
}

function openModal(): void {
    if (modal) {
        modal.style.display = 'block';
    }
}

function renderCosts(filteredOutings: string[] = outings): void {
    if (!costsList) {
        return;
    }

    costsList.innerHTML = '';

    filteredOutings.forEach((outing, index) => {
        const savedCosts = readStoredArray<CostEntry>(`costs_${index}`);

        savedCosts.forEach((cost) => {
            const outingItem = document.createElement('li');
            const paidBy = cost.paidBy ?? cost.name ?? 'Onbekend';
            outingItem.textContent = `${outing} - Kosten: €${cost.amount} - Betaald door: ${paidBy} - Datum: ${cost.date}`;
            costsList.appendChild(outingItem);
        });
    });
}

if (filterBtn) {
    filterBtn.addEventListener('click', closeModal);
}

if (openFilterBtn) {
    openFilterBtn.addEventListener('click', openModal);
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

window.addEventListener('click', (event) => {
    if (modal && event.target === modal) {
        closeModal();
    }
});

renderCosts();
