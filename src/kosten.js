// Haal de kosten op uit localStorage
const costsList = document.getElementById('costs-list'); // Lijst met kosten
const outings = JSON.parse(localStorage.getItem('outings')) || []; // Haal uitjes op uit localStorage

function displayCosts() {
    costsList.innerHTML = ''; // Maak de lijst eerst leeg
    outings.forEach((outing, index) => {
        const costsKey = `costs_${index}`; // Key voor de kosten
        const savedCosts = JSON.parse(localStorage.getItem(costsKey)) || []; // Haal de kosten van het uitje op

        if (savedCosts.length > 0) {
            const outingItem = document.createElement('li'); // Maak een lijstitem voor het uitje
            const totalCost = savedCosts.reduce((acc, cost) => acc + parseFloat(cost.amount), 0); // Bereken de totale kosten
            outingItem.textContent = `${outing} - Totale kosten: €${totalCost.toFixed(2)}`; // Toon de naam van het uitje en de totale kosten
            costsList.appendChild(outingItem); // Voeg het lijstitem toe aan de lijst
        }
    });
}

displayCosts(); // Toon de kostenlijst

