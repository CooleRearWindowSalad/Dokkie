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

function filterCosts() {
    const nameFilter = nameFilterInput.value.toLowerCase();
    const costFilter = parseFloat(costFilterInput.value);
    const dateFilter = dateFilterInput.value;

    const filteredOutings = outings.filter((outing, index) => {
        const costsKey = `costs_${index}`;
        const savedCosts = JSON.parse(localStorage.getItem(costsKey)) || [];

        return savedCosts.some(cost => {
            const matchesName = cost.name.toLowerCase().includes(nameFilter);
            const matchesCost = isNaN(costFilter) || cost.amount <= costFilter;
            const matchesDate = !dateFilter || cost.date === dateFilter;
            return matchesName && matchesCost && matchesDate;
        });
    });

    displayCosts(filteredOutings);
}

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
