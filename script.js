const accordionButtons = document.querySelectorAll('.accordion-item button');

accordionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const body = button.nextElementSibling;
        body.style.display = body.style.display === 'block' ? 'none' : 'block';
        button.textContent = button.textContent === '+' ? '−' : '+';
    });
});