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
    const totalCostElement = document.getElementById('total-cost'); // Element voor totale kosten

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
            participantCount = 2;

            const initialParticipants = [document.createElement('input'), document.createElement('input')];
            initialParticipants.forEach((input, index) => {
                input.type = 'text';
                input.placeholder = `Deelnemer ${index + 1}`;
                participantFields.appendChild(input);
            });

            addParticipantButton.onclick = function () {
                const newInput = document.createElement('input');
                newInput.type = 'text';
                newInput.placeholder = `Deelnemer ${++participantCount}`;
                participantFields.appendChild(newInput);
            };

            saveParticipantsButton.onclick = function () {
                messageContainer.textContent = '';
                const participantNames = new Set();
                const inputs = participantFields.querySelectorAll('input');

                inputs.forEach(input => {
                    const name = input.value.trim();
                    if (name) participantNames.add(name);
                });

                if (participantNames.size < 2) {
                    messageContainer.textContent = 'Vul alstublieft minimaal twee namen in.';
                    messageContainer.style.color = 'red';
                    return;
                }

                if (inputs.length > participantNames.size) {
                    messageContainer.textContent = 'Er zijn dubbele namen ingevoerd. Pas dit aan.';
                    messageContainer.style.color = 'red';
                    return;
                }

                localStorage.setItem(participantsKey, JSON.stringify(Array.from(participantNames)));
                displaySavedParticipants(Array.from(participantNames));
                populatePaidByDropdown(Array.from(participantNames));
                messageContainer.textContent = 'Deelnemers zijn succesvol opgeslagen.';
                messageContainer.style.color = 'green';
            };
        }
    });

    // Functie om opgeslagen deelnemers weer te geven
    function displaySavedParticipants(participants) {
        savedParticipantsList.innerHTML = '';
        if (participants.length > 0) {
            participants.forEach(participant => {
                const listItem = document.createElement('li');
                listItem.textContent = participant;
                savedParticipantsList.appendChild(listItem);
            });
        }
    }

    // Functie om de "betaald door"-dropdown in te vullen
    function populatePaidByDropdown(participants) {
        paidBySelect.innerHTML = '<option value="">Kies een deelnemer</option>';
        participants.forEach(participant => {
            const option = document.createElement('option');
            option.value = participant;
            option.textContent = participant;
            paidBySelect.appendChild(option);
        });
    }

    // Functie om de datum te formatteren naar dd-mm-jjjj
    function formatDate(dateString) {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    }

    // Opslaan van de kosten
    saveCostsButton.onclick = function () {
        const costDate = costDateInput.value.trim();
        const costDescription = costDescriptionInput.value.trim();
        let costAmount = parseFloat(costAmountInput.value.trim()); // Parse het bedrag als een float
        const paidBy = paidBySelect.value.trim();

        // Validatie: controleren of alle velden zijn ingevuld en of het bedrag groter is dan 0
        if (!costDate || !costDescription || !costAmount || !paidBy) {
            messageContainer.textContent = 'Vul alstublieft alle velden in.';
            messageContainer.style.color = 'red';
            return;
        }

        if (costAmount < 0) {
            messageContainer.textContent = 'Het bedrag kan niet negatief zijn.';
            messageContainer.style.color = 'red';
            return;
        }

        if (costAmount === 0) {
            messageContainer.textContent = 'Het bedrag moet groter zijn dan 0.';
            messageContainer.style.color = 'red';
            return;
        }

        // Formatteren van het bedrag naar 2 decimalen
        costAmount = costAmount.toFixed(2);

        if (currentOutingIndex === null) {
            messageContainer.textContent = 'Kies een uitje om kosten op te slaan.';
            return;
        }

        const costsKey = `costs_${currentOutingIndex}`;
        const storedCosts = JSON.parse(localStorage.getItem(costsKey)) || [];

        const newCost = {
            date: costDate,
            description: costDescription,
            amount: costAmount, // Bewaar het bedrag met 2 decimalen
            paidBy: paidBy
        };

        storedCosts.push(newCost);
        localStorage.setItem(costsKey, JSON.stringify(storedCosts));

        displayCosts(storedCosts);

        // Reset invoervelden
        costDateInput.value = '';
        costDescriptionInput.value = '';
        costAmountInput.value = '';
        paidBySelect.value = '';

        messageContainer.textContent = 'Kosten zijn succesvol opgeslagen.';
        messageContainer.style.color = 'green';
    };

    // Functie om de opgeslagen kosten weer te geven
    function displayCosts(costs) {
        costsBreakdown.innerHTML = '';
        let totalAmount = 0; // Totale kosten bijhouden

        if (costs.length > 0) {
            costs.forEach(cost => {
                const formattedDate = formatDate(cost.date);
                const costItem = document.createElement('li');
                costItem.textContent = `${formattedDate}: ${cost.description} - €${cost.amount} (Betaald door: ${cost.paidBy})`;
                costsBreakdown.appendChild(costItem);
                totalAmount += parseFloat(cost.amount); // Totaal bedrag bijhouden
            });
        }

        // Toon het totaalbedrag onder de lijst met kosten
        totalCostElement.textContent = `Totale kosten: €${totalAmount.toFixed(2)}`;
    }
});
