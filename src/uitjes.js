const outingsList = document.getElementById('outings');
const outingDetailsSection = document.getElementById('outing-details');
const outingNameElement = document.getElementById('outing-name');
const savedParticipantsList = document.getElementById('saved-participants');
const participantFields = document.getElementById('participant-fields');
const addParticipantButton = document.getElementById('add-participant');
const saveParticipantsButton = document.getElementById('save-participants');
const messageContainer = document.getElementById('message-container');
const costDateInput = document.getElementById('cost-date');
const costDescriptionInput = document.getElementById('cost-description');
const costAmountInput = document.getElementById('cost-amount');
const paidBySelect = document.getElementById('paid-by');
const saveCostsButton = document.getElementById('save-costs');
const costsBreakdown = document.getElementById('costs-breakdown');
const totalCostElement = document.getElementById('total-cost');
const costsPerParticipantElement = document.getElementById('costs-per-participant');

let participantCount = 2;
const outings = JSON.parse(localStorage.getItem('outings')) || [];
let currentOutingIndex = null;

// Functie om de lijst van uitjes weer te geven
function displayOutings() {
    outingsList.innerHTML = '';
    outings.forEach((outing, index) => {
        const listItem = document.createElement('li');
        listItem.textContent = outing;
        listItem.dataset.index = index;
        outingsList.appendChild(listItem);
    });
}

displayOutings();

// Wanneer een uitje wordt geselecteerd
outingsList.addEventListener('click', function (event) {
    if (event.target.tagName === 'LI') {
        const selectedOutingIndex = parseInt(event.target.dataset.index);
        currentOutingIndex = selectedOutingIndex;
        const outingName = outings[selectedOutingIndex];
        outingNameElement.textContent = outingName;

        const participantsKey = `participants_${selectedOutingIndex}`;
        const savedParticipants = JSON.parse(localStorage.getItem(participantsKey)) || [];
        displaySavedParticipants(savedParticipants);
        populatePaidByDropdown(savedParticipants);

        const costsKey = `costs_${selectedOutingIndex}`;
        const savedCosts = JSON.parse(localStorage.getItem(costsKey)) || [];
        displayCosts(savedCosts);

        participantFields.innerHTML = '';
        participantCount = savedParticipants.length || 2; // Set aantal velden op basis van opgeslagen deelnemers, minimaal 2
        for (let i = 1; i <= participantCount; i++) {
            const newParticipantInput = document.createElement('input');
            newParticipantInput.type = 'text';
            newParticipantInput.id = `participant-${i}`;
            newParticipantInput.placeholder = `Deelnemer ${i}`;
            participantFields.appendChild(newParticipantInput);
            if (savedParticipants[i - 1]) {
                newParticipantInput.value = savedParticipants[i - 1]; // Vul opgeslagen deelnemers in
            }
        }
    }
});

// Functie om opgeslagen deelnemers weer te geven
function displaySavedParticipants(participants) {
    savedParticipantsList.innerHTML = '';
    participants.forEach(participant => {
        const listItem = document.createElement('li');
        listItem.textContent = participant;
        savedParticipantsList.appendChild(listItem);
    });
}

// Functie om de deelnemers toe te voegen aan de "Betaald door" dropdown
function populatePaidByDropdown(participants) {
    paidBySelect.innerHTML = '<option value="">Kies een deelnemer</option>';
    participants.forEach(participant => {
        const option = document.createElement('option');
        option.value = participant;
        option.textContent = participant;
        paidBySelect.appendChild(option);
    });
}

// Functie om een nieuwe deelnemer input veld toe te voegen
addParticipantButton.addEventListener('click', () => {
    participantCount++;
    const newParticipantInput = document.createElement('input');
    newParticipantInput.type = 'text';
    newParticipantInput.id = `participant-${participantCount}`;
    newParticipantInput.placeholder = `Deelnemer ${participantCount}`;
    participantFields.appendChild(newParticipantInput);
});

// Functie om de deelnemers op te slaan
saveParticipantsButton.addEventListener('click', () => {
    const participants = [];
    for (let i = 1; i <= participantCount; i++) {
        const participantInput = document.getElementById(`participant-${i}`);
        const participantName = participantInput.value.trim();
        if (participantName !== '') {
            participants.push(participantName);
        }
    }

    // Controleer of er minimaal 2 deelnemers zijn
    if (participants.length >= 2) {
        const participantsKey = `participants_${currentOutingIndex}`;
        localStorage.setItem(participantsKey, JSON.stringify(participants));
        displaySavedParticipants(participants);
        populatePaidByDropdown(participants);
        messageContainer.textContent = 'Deelnemers succesvol opgeslagen!';
        messageContainer.style.color = 'green';
    } else {
        messageContainer.textContent = 'Er moeten minimaal 2 deelnemers worden toegevoegd.';
        messageContainer.style.color = 'red';
    }
});

// Functie om kosten op te slaan
saveCostsButton.addEventListener('click', () => {
    const costDate = costDateInput.value;
    const costDescription = costDescriptionInput.value;
    const costAmount = costAmountInput.value;
    const paidBy = paidBySelect.value;

    if (costDate && costDescription && costAmount && paidBy) {
        const costsKey = `costs_${currentOutingIndex}`;
        const savedCosts = JSON.parse(localStorage.getItem(costsKey)) || [];

        savedCosts.push({
            date: costDate,
            description: costDescription,
            amount: costAmount,
            paidBy: paidBy
        });

        localStorage.setItem(costsKey, JSON.stringify(savedCosts));
        displayCosts(savedCosts);

        costDateInput.value = '';
        costDescriptionInput.value = '';
        costAmountInput.value = '';
        paidBySelect.value = '';
    } else {
        alert('Vul alle velden in voordat je de kosten opslaat.');
    }
});

// Functie om de kosten weer te geven
function displayCosts(costs) {
    costsBreakdown.innerHTML = '';
    let totalAmount = 0;
    let participantCosts = {};

    const participantsKey = `participants_${currentOutingIndex}`;
    const savedParticipants = JSON.parse(localStorage.getItem(participantsKey)) || [];
    savedParticipants.forEach(participant => {
        participantCosts[participant] = 0;
    });

    if (costs.length > 0) {
        costs.forEach(cost => {
            const formattedDate = new Date(cost.date).toLocaleDateString();
            const costItem = document.createElement('li');
            costItem.textContent = `${formattedDate}: ${cost.description} - €${cost.amount} (Betaald door: ${cost.paidBy})`;
            costsBreakdown.appendChild(costItem);
            totalAmount += parseFloat(cost.amount);
            participantCosts[cost.paidBy] += parseFloat(cost.amount);
        });
    }

    totalCostElement.textContent = `Totale kosten: €${totalAmount.toFixed(2)}`;

    costsPerParticipantElement.innerHTML = '';
    for (const participant in participantCosts) {
        const listItem = document.createElement('li');
        listItem.textContent = `${participant}: €${participantCosts[participant].toFixed(2)}`;
        costsPerParticipantElement.appendChild(listItem);
    }
}
