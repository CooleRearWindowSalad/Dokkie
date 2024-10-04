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

            participantFields.innerHTML = ''; 
            const initialParticipants = [document.createElement('input'), document.createElement('input')];

            // todo: add validation//
            initialParticipants.forEach((input, index) => {
                input.type = 'text';
                input.placeholder = `Deelnemer ${index + 1}`;
                participantFields.appendChild(input);
            });

            addParticipantButton.onclick = function() {
                if (participantCount < 10) {
                    participantCount++;
                    const newInput = document.createElement('input');
                    newInput.type = 'text';
                    newInput.placeholder = `Deelnemer ${participantCount}`;
                    participantFields.appendChild(newInput);
                } else {
                    alert('Maximaal 10 deelnemers toegestaan.');
                }
            };

            saveParticipantsButton.onclick = function() {
                const participantNames = new Set(); 
                const inputs = participantFields.querySelectorAll('input');

                inputs.forEach(input => {
                    const name = input.value.trim();
                    if (name) participantNames.add(name);
                });

                if (participantNames.size < 2) {
                    alert('Vul minimaal twee unieke namen in.');
                    return;
                }

                localStorage.setItem(participantsKey, JSON.stringify(Array.from(participantNames)));
                displaySavedParticipants(Array.from(participantNames));
                alert('Deelnemers zijn opgeslagen.');
            };
        }
    });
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
    };
