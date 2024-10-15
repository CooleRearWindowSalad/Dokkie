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
    let currentOutingIndex = null; // Houdt het geselecteerde uitje bij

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
            currentOutingIndex = selectedOutingIndex; // Stelt de huidige uitje-index in
            const outingName = outings[selectedOutingIndex];
            outingNameElement.textContent = outingName;

            const participantsKey = `participants_${selectedOutingIndex}`;
            const savedParticipants = JSON.parse(localStorage.getItem(participantsKey)) || [];
            displaySavedParticipants(savedParticipants);
            populatePaidByDropdown(savedParticipants);

            const costsKey = `costs_${selectedOutingIndex}`;
            const savedCosts = JSON.parse(localStorage.getItem(costsKey)) || [];
            displayCosts(savedCosts); // Laad de opgeslagen kosten van het geselecteerde uitje

            // Reset het deelnemersformulier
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

            // Sla deelnemers op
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

    // Opslaan van de kosten
    saveCostsButton.onclick = function () {
        const costDate = costDateInput.value.trim();
        const costDescription = costDescriptionInput.value.trim();
        const costAmount = costAmountInput.value.trim();
        const paidBy = paidBySelect.value.trim();

        if (!costDate || !costDescription || !costAmount || !paidBy) {
            messageContainer.textContent = 'Vul alstublieft alle velden in.';
            messageContainer.style.color = 'red';
            return;
        }

        if (currentOutingIndex === null) { // Controleer of er een uitje is geselecteerd
            messageContainer.textContent = 'Kies een uitje om kosten op te slaan.';
            return;
        }

        const costsKey = `costs_${currentOutingIndex}`;
        const storedCosts = JSON.parse(localStorage.getItem(costsKey)) || [];

        const newCost = {
            date: costDate,
            description: costDescription,
            amount: costAmount,
            paidBy: paidBy
        };

        storedCosts.push(newCost);
        localStorage.setItem(costsKey, JSON.stringify(storedCosts));

        displayCosts(storedCosts); // Toon de nieuwe kosten in de lijst

        // Reset de invoervelden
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
        if (costs.length > 0) {
            costs.forEach(cost => {
                const costItem = document.createElement('li');
                costItem.textContent = `${cost.date}: ${cost.description} - €${cost.amount} (Betaald door: ${cost.paidBy})`;
                costsBreakdown.appendChild(costItem);
            });
        }
    }
});
