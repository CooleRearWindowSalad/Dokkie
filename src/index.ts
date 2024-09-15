// Selecteer alle FAQ-vragen
// Selecteer alle FAQ-vragen
const faqQuestions: NodeListOf<Element> = document.querySelectorAll(".faq-question");

// Voeg een click event listener toe aan elke vraag
faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
        const answer: HTMLElement | null = question.nextElementSibling as HTMLElement;

        // Toggle de zichtbaarheid van het antwoord
        if (answer.style.display === "block") {
            answer.style.display = "none";
        }
        else {
            answer.style.display = "block";
        }

        // Toggle actieve klasse voor vraag om de stijl te veranderen
        question.classList.toggle("active");
    });
});
