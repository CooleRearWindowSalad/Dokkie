const faqQuestions = document.querySelectorAll('.faq-question') as NodeListOf<HTMLElement>;

Array.from(faqQuestions).forEach((question) => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling as HTMLElement | null;

        if (answer) {
            answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
        }

        question.classList.toggle('active');
    });
});
