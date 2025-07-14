const outingsList = document.getElementById('outings'); // Lijst met opgeslagen uitjes
const outingDetailsSection = document.getElementById('outing-details'); // Sectie met details van het geselecteerde uitje
const outingNameElement = document.getElementById('outing-name'); // Naam van het geselecteerde uitje
const savedParticipantsList = document.getElementById('saved-participants'); // Lijst om opgeslagen deelnemers weer te geven
const participantFields = document.getElementById('participant-fields'); // Velden om deelnemers in te voeren
const addParticipantButton = document.getElementById('add-participant'); // Knop om extra deelnemers toe te voegen
const saveParticipantsButton = document.getElementById('save-participants'); // Knop om deelnemers op te slaan
const messageContainer = document.getElementById('message-container'); // Bericht om succes of fouten te tonen
const costDateInput = document.getElementById('cost-date'); // Datum van de kosten
const costDescriptionInput = document.getElementById('cost-description'); // Beschrijving van de kosten
const costAmountInput = document.getElementById('cost-amount'); // Bedrag van de kosten
const paidBySelect = document.getElementById('paid-by'); // Dropdown met de lijst van wie de kosten heeft betaald
const saveCostsButton = document.getElementById('save-costs'); // Knop om de kosten op te slaan
const costsBreakdown = document.getElementById('costs-breakdown'); // Lijst met overzicht van kosten
const totalCostElement = document.getElementById('total-cost'); // Totale kosten
const costsPerParticipantElement = document.getElementById('costs-per-participant'); // Kosten per deelnemer
const viewCostsButton = document.querySelector('.cost-link a'); // Selecteer de knop voor het bekijken van kosten

let participantCount = 2; // Initieel aantal deelnemers
const outings = JSON.parse(localStorage.getItem('outings')) || []; // Haal uitjes op uit localStorage of maak een lege array

let currentOutingIndex = null; // Huidige geselecteerde uitje

// Functie om de lijst van uitjes weer te geven
function displayOutings() {
    outingsList.innerHTML = ''; // Maak de lijst eerst leeg
    outings.forEach((outing, index) => {
        const listItem = document.createElement('li'); // Maak een lijstitem aan voor elk uitje
        listItem.textContent = outing; // Voeg de naam van het uitje toe aan het lijstitem
        listItem.dataset.index = index; // Sla de index van het uitje op als data-attribuut
        outingsList.appendChild(listItem); // Voeg het lijstitem toe aan de lijst
    });
}

displayOutings(); // Toon de lijst van uitjes

// Wanneer een uitje wordt geselecteerd
outingsList.addEventListener('click', function (event) {
    if (event.target.tagName === 'LI') { // Controleer of er op een lijstitem is geklikt
        const selectedOutingIndex = parseInt(event.target.dataset.index); // Haal de index van het geselecteerde uitje op
        currentOutingIndex = selectedOutingIndex; // Sla de huidige index op
        const outingName = outings[selectedOutingIndex]; // Haal de naam van het uitje op
        outingNameElement.textContent = outingName; // Toon de naam van het geselecteerde uitje

        // Verkrijg de querystring van de huidige URL
        const queryString = window.location.search;

        // Maak een URLSearchParams object
        const urlParams = new URLSearchParams(queryString);

        // Lees een specifieke parameter, bijvoorbeeld 'outingIndex'
        const urlOutingIndex = urlParams.get('outingIndex');

        // Controleer de waarde
        if (urlOutingIndex) {
            console.log('De waarde van outingIndex is:', urlOutingIndex);
        } else {
            console.log('De parameter outingIndex is niet gevonden in de URL.');
        }

        const participantsKey = `participants_${selectedOutingIndex}`; // Maak de key voor de opgeslagen deelnemers
        const savedParticipants = JSON.parse(localStorage.getItem(participantsKey)) || []; // Haal opgeslagen deelnemers op of maak een lege array
        displaySavedParticipants(savedParticipants); // Toon de opgeslagen deelnemers
        populatePaidByDropdown(savedParticipants); // Vul de dropdown met de deelnemers

        const costsKey = `costs_${selectedOutingIndex}`; // Maak de key voor de opgeslagen kosten
        const savedCosts = JSON.parse(localStorage.getItem(costsKey)) || []; // Haal de kosten op of maak een lege array
        displayCosts(savedCosts);  // Toon de kosten 
        participantFields.innerHTML = ''; // Maak het invoerveld voor deelnemers leeg
        participantCount = savedParticipants.length || 2; // Aantal deelnemersvelden: gebaseerd op opgeslagen deelnemers of minimaal 2
        for (let i = 1; i <= participantCount; i++) {
            const newParticipantInput = document.createElement('input'); // Maak een nieuw invoerveld voor een deelnemer
            newParticipantInput.type = 'text'; // Type text
            newParticipantInput.id = `participant-${i}`; // Geef het een uniek ID
            newParticipantInput.placeholder = `Deelnemer ${i}`; // Placeholder voor de deelnemer
            participantFields.appendChild(newParticipantInput); // Voeg het veld toe aan de pagina
            if (savedParticipants[i - 1]) {
                newParticipantInput.value = savedParticipants[i - 1]; // Vul het veld met de opgeslagen deelnemer
            }
        }
    }
});


// Dit komt in de 'Bestaande Uitjes' pagina
document.addEventListener('DOMContentLoaded', function () {
    // Haal de querystring van de huidige URL op
    const queryString = window.location.search;

    // Maak een URLSearchParams object om de parameters te lezen
    const urlParams = new URLSearchParams(queryString);

    // Haal de 'outingIndex' parameter op
    const outingIndex = urlParams.get('outingIndex');

    if (outingIndex !== null) {
        // Converteer de index naar een integer
        const selectedOutingIndex = parseInt(outingIndex);

        // Simuleer een klik op het betreffende lijstitem om het juiste uitje te openen
        const selectedOuting = outingsList.querySelector(`li[data-index="${selectedOutingIndex}"]`);
        if (selectedOuting) {
            selectedOuting.click();
        } else {
            console.error('Het geselecteerde uitje bestaat niet.');
        }
    }
});




// Functie om opgeslagen deelnemers weer te geven
function displaySavedParticipants(participants) {
    savedParticipantsList.innerHTML = ''; // Maak de deelnemerslijst leeg
    participants.forEach(participant => {
        const listItem = document.createElement('li'); // Maak een lijstitem voor elke deelnemer
        listItem.textContent = participant; // Voeg de naam van de deelnemer toe
        savedParticipantsList.appendChild(listItem); // Voeg het lijstitem toe aan de deelnemerslijst
    });
}

// Functie om de deelnemers toe te voegen aan de "Betaald door" dropdown
function populatePaidByDropdown(participants) {
    paidBySelect.innerHTML = '<option value="">Kies een deelnemer</option>'; // Reset de dropdown
    participants.forEach(participant => {
        const option = document.createElement('option'); // Maak een optie voor elke deelnemer
        option.value = participant; // De waarde is de naam van de deelnemer
        option.textContent = participant; // Tekst in de dropdown is de naam van de deelnemer
        paidBySelect.appendChild(option); // Voeg de optie toe aan de dropdown
    });
}

// Functie om een nieuw deelnemer input veld toe te voegen
addParticipantButton.addEventListener('click', () => {
    participantCount++; // Verhoog het aantal deelnemers
    const newParticipantInput = document.createElement('input'); // Maak een nieuw invoerveld
    newParticipantInput.type = 'text'; // Type text
    newParticipantInput.id = `participant-${participantCount}`; // Geef het een uniek ID
    newParticipantInput.placeholder = `Deelnemer ${participantCount}`; // Placeholder tekst
    participantFields.appendChild(newParticipantInput); // Voeg het veld toe aan de pagina
});

// Functie om de deelnemers op te slaan
saveParticipantsButton.addEventListener('click', () => {
    const participants = [];
    for (let i = 1; i <= participantCount; i++) {
        const participantInput = document.getElementById(`participant-${i}`); // Haal elk deelnemer veld op
        const participantName = participantInput.value.trim(); // Haal de waarde op en verwijder spaties
        if (participantName !== '') {
            participants.push(participantName); // Voeg niet-lege namen toe aan de lijst
        }
    }

    // Controleer of er minimaal 2 deelnemers zijn
    if (participants.length >= 2) {
        const participantsKey = `participants_${currentOutingIndex}`; // Key voor localStorage
        localStorage.setItem(participantsKey, JSON.stringify(participants)); // Sla de deelnemers op in localStorage
        displaySavedParticipants(participants); // Toon de opgeslagen deelnemers
        populatePaidByDropdown(participants); // Update de "Betaald door" dropdown
        messageContainer.textContent = 'Deelnemers succesvol opgeslagen!'; // Succesbericht
        messageContainer.style.color = 'green'; // Kleur groen voor succes
    } else {
        messageContainer.textContent = 'Er moeten minimaal 2 deelnemers worden toegevoegd.'; // Foutmelding bij te weinig deelnemers
        messageContainer.style.color = 'red'; // Kleur rood voor fout
    }
});

// Functie om kosten op te slaan
saveCostsButton.addEventListener('click', () => {
    const costDate = costDateInput.value; // Haal de datum van de kosten op
    const costDescription = costDescriptionInput.value; // Haal de beschrijving van de kosten op
    const costAmount = costAmountInput.value; // Haal het bedrag van de kosten op
    const paidBy = paidBySelect.value; // Haal de naam op van wie betaald heeft

    if (costDate && costDescription && costAmount && paidBy) { // Controleer of alle velden zijn ingevuld
        const costsKey = `costs_${currentOutingIndex}`; // Key voor kosten in localStorage
        const savedCosts = JSON.parse(localStorage.getItem(costsKey)) || []; // Haal de kosten op of maak een lege array

        // Voeg de nieuwe kosten toe
        savedCosts.push({
            date: costDate,
            description: costDescription,
            amount: parseFloat(costAmount), // Zorg ervoor dat het een getal is
            paidBy: paidBy
        });

        localStorage.setItem(costsKey, JSON.stringify(savedCosts)); // Sla de kosten op in localStorage
        displayCosts(savedCosts); // Toon de opgeslagen kosten

        // Reset de invoervelden
        costDateInput.value = '';
        costDescriptionInput.value = '';
        costAmountInput.value = '';
        paidBySelect.value = '';

        messageContainer.textContent = 'Kosten succesvol opgeslagen!'; // Succesbericht
        messageContainer.style.color = 'green'; // Kleur groen voor succes
    } else {
        messageContainer.textContent = 'Vul alle velden in om de kosten op te slaan.'; // Foutmelding als niet alles is ingevuld
        messageContainer.style.color = 'red'; // Kleur rood voor fout
    }
});

// Functie om het saldo per deelnemer te berekenen
function calculateBalances(participantCosts, totalAmount) {
    const participantsKey = `participants_${currentOutingIndex}`;
    const savedParticipants = JSON.parse(localStorage.getItem(participantsKey)) || [];
    const perParticipantShare = totalAmount / savedParticipants.length; // Gelijk verdeelde kosten per deelnemer

    const balances = {};
    savedParticipants.forEach(participant => {
        balances[participant] = participantCosts[participant] - perParticipantShare;
    });
    return balances;
}

// Functie om het saldo per deelnemer weer te geven
function displayBalances(balances) {
    const balanceSection = document.createElement('ul');
    balanceSection.innerHTML = ''; // Maak het saldo-overzicht leeg

    for (const participant in balances) {
        const listItem = document.createElement('li');
        const balance = balances[participant].toFixed(2);
        if (balance > 0) {
            listItem.textContent = `${participant} krijgt €${balance} terug.`;
        } else if (balance < 0) {
            listItem.textContent = `${participant} moet €${Math.abs(balance).toFixed(2)} betalen.`;
        } else {
            listItem.textContent = `${participant} heeft precies betaald wat hij/zij moest.`;
        }
        balanceSection.appendChild(listItem);
    }

    // Voeg het saldo-overzicht toe aan de pagina
    const existingBalanceSection = document.getElementById('balances');
    if (existingBalanceSection) {
        existingBalanceSection.replaceWith(balanceSection);
    } else {
        costsPerParticipantElement.parentElement.appendChild(balanceSection);
    }
    balanceSection.id = 'balances'; // Geef het saldo-overzicht een ID voor toekomstige vervanging
}

// Functie om de kosten weer te geven
function displayCosts(costs) {
    let totalAmount = 0; // Totale kosten
    let participantCosts = {}; // Kosten per deelnemer

    const participantsKey = `participants_${currentOutingIndex}`; // Key voor deelnemers
    const savedParticipants = JSON.parse(localStorage.getItem(participantsKey)) || []; // Haal de opgeslagen deelnemers op
    savedParticipants.forEach(participant => {
        participantCosts[participant] = 0; // Zet elke deelnemer op 0 kosten
    });

    if (costs.length > 0) {
        costs.forEach(cost => {
            totalAmount += parseFloat(cost.amount); // Tel de kosten op bij het totaal
            participantCosts[cost.paidBy] += parseFloat(cost.amount); // Tel de kosten op bij de deelnemer die betaald heeft
        });
    }

    totalCostElement.textContent = `Totale kosten: €${totalAmount.toFixed(2)}`; // Toon de totale kosten

    // Bereken het saldo per deelnemer en toon het overzicht 
    const balances = calculateBalances(participantCosts, totalAmount);
    displayBalances(balances);
}

function showCostsPopup() {
    // Haal de opgeslagen kosten op van het huidige uitje
    const costsKey = `costs_${currentOutingIndex}`;
    const savedCosts = JSON.parse(localStorage.getItem(costsKey)) || []; // Haal de kosten op of maak een lege array

    // Haal de opgeslagen deelnemers op
    const participantsKey = `participants_${currentOutingIndex}`;
    const savedParticipants = JSON.parse(localStorage.getItem(participantsKey)) || [];

    // Maak een pop-up element
    const popup = document.createElement('div');
    popup.className = 'popup';
    
    // Begin de inhoud van de pop-up
    let popupContent = `
        <div class="popup-content">
            <span class="close">&times;</span>
            <h2>Kosten Overzicht</h2>
            <ul>`;

    // Voeg elke kostenpost toe aan de pop-up
    savedCosts.forEach(cost => {
        const formattedDate = new Date(cost.date).toLocaleDateString();
        popupContent += `<li>${formattedDate}: ${cost.description} - €${cost.amount} (Betaald door: ${cost.paidBy})</li>`;
    });

    // Voeg de totale kosten en kosten per deelnemer toe aan de pop-up
    popupContent += `
            </ul>
            <div>${totalCostElement.textContent}</div>
            <h3>Kosten per Deelnemer</h3>
            <ul>`;

    // Bereken kosten per deelnemer
    let totalAmount = 0;
    let participantCosts = {};

    // Zet elke deelnemer op 0 kosten
    savedParticipants.forEach(participant => {
        participantCosts[participant] = 0;
    });

    // Tel de kosten per deelnemer
    savedCosts.forEach(cost => {
        totalAmount += parseFloat(cost.amount);
        participantCosts[cost.paidBy] += parseFloat(cost.amount);
    });

    // Voeg de kosten per deelnemer toe aan de pop-up
    savedParticipants.forEach(participant => {
        const participantTotal = participantCosts[participant].toFixed(2);
        popupContent += `<li>${participant}: €${participantTotal}</li>`;
    });

    popupContent += `
            </ul>
        </div>
    `;

    // Voeg de inhoud toe aan de pop-up
    popup.innerHTML = popupContent;
    document.body.appendChild(popup);

    // Sluit de pop-up wanneer de sluitknop wordt geklikt
    popup.querySelector('.close').addEventListener('click', () => {
        document.body.removeChild(popup);
    });

    // Sluit de pop-up wanneer er buiten de pop-up wordt geklikt
    window.addEventListener('click', (event) => {
        if (event.target === popup) {
            document.body.removeChild(popup);
        }
    });
}


// Voeg een event listener toe voor de 'Bekijk Kosten' knop
viewCostsButton.addEventListener('click', (event) => {
    event.preventDefault(); // Voorkom de standaardactie van de link
    showCostsPopup(); // Toon de kosten in de pop-up
});
