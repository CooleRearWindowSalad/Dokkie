// Haal de kosten op uit localStorage
const costsList = document.getElementById('costs-list'); // Lijst met kosten
const outings = JSON.parse(localStorage.getItem('outings')) || []; // Haal uitjes op uit localStorage

// Filter inputs
const nameFilterInput = document.getElementById('nameFilter');
const costFilterInput = document.getElementById('costFilter');
const dateFilterInput = document.getElementById('dateFilter');
const filterBtn = document.getElementById('filterBtn');

// Modale elementen
const modal = document.getElementById('filterModal');
const openFilterBtn = document.getElementById('openFilterBtn');
const closeModal = document.getElementById('closeModal');

function displayCosts(filteredOutings = outings) {
    costsList.innerHTML = ''; // Maak de lijst eerst leeg
    filteredOutings.forEach((outing, index) => {
        const costsKey = `costs_${index}`; // Key voor de kosten
        const savedCosts = JSON.parse(localStorage.getItem(costsKey)) || []; // Haal de kosten van het uitje op

        if (savedCosts.length > 0) {
            savedCosts.forEach(cost => {
                const outingItem = document.createElement('li'); // Maak een lijstitem voor het uitje
                outingItem.textContent = `${outing} - Kosten: €${cost.amount} - Betaald door: ${cost.name} - Datum: ${cost.date}`; // Toon de naam van het uitje, kosten, naam van de persoon en datum
                costsList.appendChild(outingItem); // Voeg het lijstitem toe aan de lijst
            });
        }
    });
}

const costsBreakdown = JSON.parse(localStorage.getItem("costsBreakdown")) || [];
outings.push(costsBreakdown); // Voeg de nieuwe uitjesnaam toe aan de array
localStorage.setItem("CostsBreakdown", JSON.stringify(outings)); // De bijgewerkte array opslaan in localStorage

errorMessage.textContent = ""; // Wis eventuele foutmeldingen
outingNameInput.value = ""; // Maak het invoerveld leeg voor nieuwe invoer
displaySavedOutings(); // Werk de lijst met opgeslagen uitjes bij


// Voeg event listeners toe
filterBtn.addEventListener('click', () => {
    filterCosts(); // Filter de kosten
    modal.style.display = "none"; // Sluit de modale pop-up
});

openFilterBtn.addEventListener('click', () => {
    modal.style.display = "block"; // Open de modale pop-up
});

closeModal.addEventListener('click', () => {
    modal.style.display = "none"; // Sluit de modale pop-up
});

// Sluit de modale pop-up als je buiten de modal klikt
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = "none"; // Sluit de modale pop-up
    }
});

// Toon de kostenlijst
displayCosts();
