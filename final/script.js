function renderFeedbackSlider() {
  const sliderInput = document.getElementById('color-slider-input');
  const dots = document.querySelectorAll('.rating-dots span');
  const sliderDisplay = document.getElementById('color-slider-display');

  // Full gradient (keeps color positions fixed across full track)
  const fullGradient =
    'linear-gradient(90deg, #F40602 0%, #FC950B 21.77%, #FFD303 43.28%, #82E104 65.31%, #1BB003 100%)';
  const gray = '#E2E2E2';

  // Overlay generator (gray after current step)
  function overlayForPercent(percent) {
    return `linear-gradient(to right, transparent 0%, transparent ${percent}%, ${gray} ${percent}%, ${gray} 100%)`;
  }

  // ✅ Fix 1: precise percent per step — no “half-step overshoot”
  function computePercentForValue(value, min, max) {
    const totalSteps = max - min;
    const stepPercent = 100 / totalSteps;
    const exact = ((value - min) / totalSteps) * 100;
    return Math.min(100, Math.max(0, exact));
  }

  // Combine overlay (top) + full gradient (bottom)
  function setSliderBackground(percent) {
    const overlay = overlayForPercent(percent);
    sliderDisplay.style.backgroundImage = `${overlay}, ${fullGradient}`;
    sliderDisplay.style.backgroundRepeat = 'no-repeat, no-repeat';
    sliderDisplay.style.backgroundSize = `100% 100%, 100% 100%`;
  }

  function updateVisuals() {
    const val = parseInt(sliderInput.value, 10);
    const min = parseInt(sliderInput.min, 10);
    const max = parseInt(sliderInput.max, 10);

    // ✅ Fix 2: when value=0 (initial) or moving backward — fully reset gray for remainder
    if (val === 0) {
      sliderDisplay.style.background = gray;
    } else {
      const percent = computePercentForValue(val, min, max);
      setSliderBackground(percent);
    }

    console.log('Selected Rating:', val);
  }

  // Initialize
  sliderDisplay.style.background = gray;
  sliderInput.value = 0;
  sliderInput.addEventListener('input', updateVisuals);
  sliderInput.addEventListener('change', updateVisuals);

  // Click on dots to change value
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'));
      sliderInput.value = idx;
      updateVisuals();
    });
  });
}

window.addEventListener('DOMContentLoaded', renderFeedbackSlider);
