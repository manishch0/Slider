document.addEventListener('DOMContentLoaded', function () {
  // Initialize all satisfaction sliders on the page
  const satisfactionSliders = document.querySelectorAll('.satisfaction-slider');
  satisfactionSliders.forEach((slider) => {
    initSatisfactionSlider(slider);
  });
});

/**
 * Initializes a satisfaction slider component
 * @param {HTMLElement} sliderContainer - The container element for the slider
 */
function initSatisfactionSlider(sliderContainer) {
  // Get elements within this particular slider instance
  const inputElement = sliderContainer.querySelector('.satisfaction-input');
  const sliderFill = sliderContainer.querySelector('.slider-fill');
  const indicatorsContainer =
    sliderContainer.querySelector('.slider-indicators');
  const numbersContainer = sliderContainer.querySelector('.slider-numbers');
  const valueDisplay = sliderContainer.querySelector('.slider-value span');

  // Create indicators and numbers
  createIndicators(indicatorsContainer);
  createNumbers(numbersContainer);

  // Set initial state
  updateSlider(
    inputElement.value,
    sliderFill,
    indicatorsContainer,
    numbersContainer,
    valueDisplay
  );

  // Add event listeners for input changes
  inputElement.addEventListener('input', function () {
    updateSlider(
      this.value,
      sliderFill,
      indicatorsContainer,
      numbersContainer,
      valueDisplay
    );
  });

  // Add click handlers for indicators and numbers
  // This allows users to directly click on a value
  indicatorsContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('indicator-dot')) {
      const value = parseInt(e.target.getAttribute('data-value'));
      inputElement.value = value;
      updateSlider(
        value,
        sliderFill,
        indicatorsContainer,
        numbersContainer,
        valueDisplay
      );
    }
  });

  numbersContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('number-label')) {
      const value = parseInt(e.target.getAttribute('data-value'));
      inputElement.value = value;
      updateSlider(
        value,
        sliderFill,
        indicatorsContainer,
        numbersContainer,
        valueDisplay
      );
    }
  });

  // Handle keyboard accessibility
  inputElement.addEventListener('keydown', function (event) {
    let newValue = parseInt(this.value);

    // Increment or decrement based on arrow keys
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      newValue = Math.min(10, newValue + 1);
      event.preventDefault();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      newValue = Math.max(0, newValue - 1);
      event.preventDefault();
    }

    // Only update if value changed
    if (newValue !== parseInt(this.value)) {
      this.value = newValue;
      updateSlider(
        newValue,
        sliderFill,
        indicatorsContainer,
        numbersContainer,
        valueDisplay
      );
    }
  });
}

function createIndicators(container) {
  for (let i = 0; i <= 10; i++) {
    const indicator = document.createElement('div');
    indicator.className = 'indicator-dot';
    indicator.setAttribute('data-value', i);
    container.appendChild(indicator);
  }
}

function createNumbers(container) {
  for (let i = 0; i <= 10; i++) {
    const number = document.createElement('div');
    number.className = 'number-label';
    number.setAttribute('data-value', i);
    number.textContent = i;
    container.appendChild(number);
  }
}

function updateSlider(
  value,
  sliderFill,
  indicatorsContainer,
  numbersContainer,
  valueDisplay
) {
  // Convert to integer and ensure within range
  const numValue = Math.max(0, Math.min(10, parseInt(value)));

  // Calculate percentage for filling the track
  const fillPercent = (numValue / 10) * 100;

  // Update the gradient to reflect the correct color up to the selected point
  // This ensures the gradient shows only the appropriate part of the color spectrum
  updateGradientFill(sliderFill, numValue);
  sliderFill.style.width = `${fillPercent}%`;

  // Update value display as whole number
  valueDisplay.textContent = numValue;

  // Update indicators
  const indicators = indicatorsContainer.querySelectorAll('.indicator-dot');
  indicators.forEach((dot) => {
    const dotValue = parseInt(dot.getAttribute('data-value'));

    // Get the color for this point on the gradient
    if (dotValue <= numValue) {
      // Calculate the relative position of this dot within the selected range
      const relativePosition = dotValue / numValue;
      const color = getColorAtPosition(relativePosition);
      dot.style.borderColor = color;
    } else {
      dot.style.borderColor = 'var(--slider-gray)';
    }
  });

  // Update number labels
  const numbers = numbersContainer.querySelectorAll('.number-label');
  numbers.forEach((num) => {
    const numLabelValue = parseInt(num.getAttribute('data-value'));

    if (numLabelValue <= numValue) {
      // Calculate the relative position of this number within the selected range
      const relativePosition = numLabelValue / numValue;
      const color = getColorAtPosition(relativePosition);
      num.style.color = color;
    } else {
      num.style.color = 'var(--slider-gray)';
    }
  });
}

function updateGradientFill(sliderFill, value) {
  const colorStops = [
    [0, [244, 6, 2]], // red
    [2.5, [252, 149, 11]], // orange
    [5, [254, 230, 7]], // yellow
    [7.5, [130, 225, 4]], // lime
    [10, [27, 176, 3]], // dark green
  ];

  // Clamp value
  value = Math.max(0, Math.min(value, 10));

  // If value == 0 → solid red
  if (value === 0) {
    sliderFill.style.background = `rgb(${colorStops[0][1].join(',')})`;
    return;
  }

  // Filter stops up to the current value
  const activeStops = colorStops.filter(([v]) => v <= value);

  // Find lower & upper bounds to interpolate last color if in-between stops
  const lower = activeStops[activeStops.length - 1];
  const upper = colorStops.find(([v]) => v >= value);

  let finalStops = [...activeStops];

  // Add interpolated color if not exactly on a stop
  if (upper && lower && upper[0] !== lower[0]) {
    const ratio = (value - lower[0]) / (upper[0] - lower[0]);
    const r = Math.round(lower[1][0] + ratio * (upper[1][0] - lower[1][0]));
    const g = Math.round(lower[1][1] + ratio * (upper[1][1] - lower[1][1]));
    const b = Math.round(lower[1][2] + ratio * (upper[1][2] - lower[1][2]));
    finalStops.push([value, [r, g, b]]);
  }

  // Build gradient with all active stops + gray tail
  const gradientStops = finalStops
    .map(([v, c]) => `rgb(${c.join(',')}) ${(v / 10) * 100}%`)
    .join(', ');

  const fillPercent = (value / 10) * 100;

  sliderFill.style.background = `linear-gradient(to right,
    ${gradientStops},
    rgb(200,200,200) ${fillPercent}%,
    rgb(200,200,200) 100%)`;
}

function getColorAtPosition(position) {
  // Ensure position is between 0 and 1
  position = Math.max(0, Math.min(1, position));

  const colors = [
    { pos: 0, r: 244, g: 6, b: 2 }, // Red (#F40602)
    { pos: 0.5, r: 255, g: 211, b: 3 }, // Yellow (#FFD303)
    { pos: 0.75, r: 130, g: 225, b: 3 }, // Light Green (#82E104)
    { pos: 1, r: 27, g: 176, b: 3 }, // Dark Green (#1BB003)
  ];

  // Find the two color stops this position falls between
  let start = colors[0];
  let end = colors[colors.length - 1];

  for (let i = 0; i < colors.length - 1; i++) {
    if (position >= colors[i].pos && position <= colors[i + 1].pos) {
      start = colors[i];
      end = colors[i + 1];
      break;
    }
  }

  // Calculate the interpolation factor between the two color stops
  const rangeFactor = (position - start.pos) / (end.pos - start.pos);

  // Interpolate between colors
  const r = Math.round(start.r + rangeFactor * (end.r - start.r));
  const g = Math.round(start.g + rangeFactor * (end.g - start.g));
  const b = Math.round(start.b + rangeFactor * (end.b - start.b));

  return `rgb(${r}, ${g}, ${b})`;
}
