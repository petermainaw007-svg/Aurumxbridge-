// Smooth scroll
function scrollToSection(id) {
  const section = document.getElementById(id);
  section.scrollIntoView({ behavior: "smooth" });
}

// Animate How It Works & Features
const animateCards = document.querySelectorAll('.how-card, .card');
window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight / 5 * 4;
  animateCards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if(cardTop < triggerBottom) card.classList.add('show');
  });
});

// Waiting list form
document.getElementById('waitlist-form').addEventListener('submit', function(e){
  e.preventDefault();
  document.getElementById('waitlist-message').textContent = "Thank you! You are now on the waiting list.";
  this.reset();
});

// Miners form
document.getElementById('miners-form').addEventListener('submit', function(e){
  e.preventDefault();
  document.getElementById('miners-message').textContent = "Thank you! Your inquiry has been submitted.";
  this.reset();
});