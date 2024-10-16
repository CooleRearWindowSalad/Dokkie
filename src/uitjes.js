document.addEventListener('DOMContentLoaded', function () {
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

    let participantCount = 2;
    const outings = JSON.parse(localStorage.getItem('outings')) || [];
    let currentOutingIndex = null;

    console.log('Uitjes in localStorage:', outings); // Toegevoegd voor debugging

    // Functie om de bestaande uitjes weer te geven in de lijst
    function displayOutings() {
        outingsList.innerHTML = '';
        if (outings.length === 0) {
            outingsList.innerHTML = '<li>Er zijn geen uitjes beschikbaar.</li>'; // Als er geen uitjes zijn
        } else {
            outings.forEach((outing, index) => {
                const listItem = document.createElement('li');
                listItem.textContent = outing.name;
                listItem.addEventListener('click', () => {
                    showOutingDetails(index);
                });
                outingsList.appendChild(listItem);
            });
        }
    }

    // Functie om details van het geselecteerde uitje weer te geven
    function showOutingDetails(index) {
        currentOutingIndex = index;
        const outing = outings[index];
        outingNameElement.textContent = outing.name;
        displayParticipants(outing.participants);
        populatePaidByOptions(outing.participants);
        displayCosts(outing.costs || []);
        outingDetailsSection.style.display = 'block';
    }

    // Functie om de opgeslagen deelnemers te laten zien
    function displayParticipants(participants) {
        savedParticipantsList.innerHTML = '';
        participants.forEach(participant => {
            const listItem = document.createElement('li');
            listItem.textContent = participant;
            savedParticipantsList.appendChild(listItem);
        });
    }

    // Functie om de betaalopties te vullen op basis van de deelnemers
    function populatePaidByOptions(participants) {
        paidBySelect.innerHTML = '<option value="">Kies een deelnemer</option>';
        participants.forEach(participant => {
            const option = document.createElement('option');
            option.value = participant;
            option.textContent = participant;
            paidBySelect.appendChild(option);
        });
    }

    // Deelnemersveld dynamisch uitbreiden
    addParticipantButton.addEventListener('click', () => {
        participantCount++;
        const newParticipantField = document.createElement('input');
        newParticipantField.type = 'text';
        newParticipantField.id = `participant-${participantCount}`;
        newParticipantField.placeholder = `Deelnemer ${participantCount}`;
        participantFields.appendChild(newParticipantField);
    });

    // Deelnemers opslaan in localStorage
    saveParticipantsButton.addEventListener('click', () => {
        const participants = [];
        for (let i = 1; i <= participantCount; i++) {
            const participantInput = document.getElementById(`participant-${i}`);
            if (participantInput && participantInput.value.trim() !== '') {
                participants.push(participantInput.value.trim());
            }
        }
        if (participants.length > 0) {
            outings[currentOutingIndex].participants = participants;
            localStorage.setItem('outings', JSON.stringify(outings));
            displayParticipants(participants);
            populatePaidByOptions(participants);
            messageContainer.textContent = 'Deelnemers opgeslagen!';
        } else {
            messageContainer.textContent = 'Voer ten minste één deelnemer in.';
        }
    });

    // Kosten opslaan en weergeven
    saveCostsButton.addEventListener('click', () => {
        const date = costDateInput.value;
        const description = costDescriptionInput.value;
        const amount = costAmountInput.value;
        const paidBy = paidBySelect.value;

        if (date && description && amount && paidBy) {
            const cost = { date, description, amount, paidBy };
            if (!outings[currentOutingIndex].costs) {
                outings[currentOutingIndex].costs = [];
            }
            outings[currentOutingIndex].costs.push(cost);
            localStorage.setItem('outings', JSON.stringify(outings));
            displayCosts(outings[currentOutingIndex].costs);
        }
    });

    // Functie om de opgeslagen kosten weer te geven onder "Kostenverdeling"
    function displayCosts(costs) {
        costsBreakdown.innerHTML = '';
        let totalAmount = 0;

        if (costs.length > 0) {
            costs.forEach(cost => {
                const formattedDate = formatDate(cost.date);
                const costItem = document.createElement('li');
                costItem.textContent = `${formattedDate}: ${cost.description} - €${cost.amount} (Betaald door: ${cost.paidBy})`;

                costsBreakdown.appendChild(costItem);
                totalAmount += parseFloat(cost.amount);  // Totaal bedrag bijhouden
            });
        }

        // Toon het totaalbedrag onder de lijst met kosten
        const totalCostElement = document.getElementById('total-cost');
        totalCostElement.textContent = `Totale kosten: €${totalAmount.toFixed(2)}`;
    }

    // Datum formatteren naar leesbare vorm
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('nl-NL', options);
    }

    // Uitjes weergeven bij het laden van de pagina
    displayOutings();
});
