document.addEventListener('DOMContentLoaded', function() {
    const outingsList = document.getElementById('outings');
    const outingDetailsSection = document.getElementById('outing-details');
    const outingNameElement = document.getElementById('outing-name');
    const savedParticipantsList = document.getElementById('saved-participants');
    const participantFields = document.getElementById('participant-fields');
    const addParticipantButton = document.getElementById('add-participant');
    const saveParticipantsButton = document.getElementById('save-participants');

    let participantCount = 2;

    const outings = JSON.parse(localStorage.getItem('outings')) || [];
    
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

    outingsList.addEventListener('click', function(event) {
        if (event.target.tagName === 'LI') {
            const outingIndex = parseInt(event.target.dataset.index);
            const outingName = outings[outingIndex];
            outingNameElement.textContent = outingName;

            const participantsKey = `participants_${outingIndex}`;
            const savedParticipants = JSON.parse(localStorage.getItem(participantsKey)) || [];
            displaySavedParticipants(savedParticipants);

            addParticipantButton.addEventListener('click', function() {
                participantCount++;
                const newInput = document.createElement('input');
                newInput.type = 'text';
                newInput.placeholder = `Deelnemer ${participantCount}`;
                participantFields.appendChild(newInput);
            });

            saveParticipantsButton.addEventListener('click', function() {
                const participantNames = [];
                const inputs = participantFields.querySelectorAll('input');
                
                inputs.forEach(input => {
                    const name = input.value.trim();
                    if (name && !participantNames.includes(name)) {
                        participantNames.push(name);
                    }
                });

                if (participantNames.length < 2) {
                    alert('Vul minimaal twee unieke namen in.');
                    return;
                }

                localStorage.setItem(participantsKey, JSON.stringify(participantNames));
                displaySavedParticipants(participantNames);
                alert('Deelnemers zijn opgeslagen.');
            });
        }
    });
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
});
