// Select all elements with the 'animated' class
const animatedElements = document.querySelectorAll('.animated');

// Function to apply the visible class when elements are in the viewport
function handleScrollAnimation() {
  animatedElements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      element.classList.add('visible');
    }
  });
}

// Apply animations on scroll
window.addEventListener('scroll', handleScrollAnimation);

// Initial check for already visible elements
handleScrollAnimation();
