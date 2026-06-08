// Start counting slider from first slide.
let slidesCount = 1;
// Change slides every 3 seconds.
const SLIDE_DURATION = 3000;

const handleSliderSlides = (slides) => {
  // Reset slider back to first slide after all slides are played.
  if (slidesCount > slides.length) {
    slidesCount = 1;
  }

  // Hide all slides.
  for (let index = 0; index < slides.length; index++) {
    slides[index].style.display = "none";
  }

  const currentPosition = slides[slidesCount - 1];

  // But, show slide in current position.
  if (currentPosition) {
    currentPosition.style.display = "block";
  }
};

const handleSliderDots = (
  dots,
  state = { activate: "active", deactivate: "" }
) => {
  const activeClass = ` ${state.activate}`;

  // Deactivate all dots.
  for (let current = 0; current < dots.length; current++) {
    dots[current].className = dots[current].className.replace(
      activeClass,
      state.deactivate
    );
  }

  const currentPosition = dots[slidesCount - 1];

  // But, activate dot for slide in current position.
  if (currentPosition) {
    currentPosition.className += activeClass;
  }
};

const runSlider = () => {
  // Search all slide elements.
  const slides = document.getElementsByClassName("slide");
  // Search all dot elements.
  const dots = document.getElementsByClassName("slide-dot");

  handleSliderSlides(slides);
  handleSliderDots(dots);
  // Re-evaluate slide count and position after each slide duration elapsed.
  setTimeout(runSlider, SLIDE_DURATION);
  // Increase slider's slide count after current slide is played.
  ++slidesCount;
};

// Initialize slider on load.
runSlider();

// Get the slider element by ID
const slider = document.getElementById('slider');

function slideLeft() {
  // Slide the container left by 320px (one image width + some margin)
  slider.scrollBy({ left: -320, behavior: 'smooth' });
}

function slideRight() {
  // Slide the container right by 320px
  slider.scrollBy({ left: 320, behavior: 'smooth' });
}