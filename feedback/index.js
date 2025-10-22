// /**
//  * Satisfaction Slider
//  * A responsive, accessible, and interactive slider component
//  * that visualizes satisfaction ratings from 0 to 10.
//  */
// document.addEventListener("DOMContentLoaded", function () {
//   // Initialize all satisfaction sliders on the page
//   const satisfactionSliders = document.querySelectorAll(".satisfaction-slider");
//   satisfactionSliders.forEach((slider) => {
//     initSatisfactionSlider(slider);
//   });
// });

// /**
//  * Initializes a satisfaction slider component
//  * @param {HTMLElement} sliderContainer - The container element for the slider
//  */
// function initSatisfactionSlider(sliderContainer) {
//   // Get elements within this particular slider instance
//   const inputElement = sliderContainer.querySelector(".satisfaction-input");
//   const sliderFill = sliderContainer.querySelector(".slider-fill");
//   const indicatorsContainer =
//     sliderContainer.querySelector(".slider-indicators");
//   const numbersContainer = sliderContainer.querySelector(".slider-numbers");
//   const valueDisplay = sliderContainer.querySelector(".slider-value span");

//   // Create indicators and numbers
//   createIndicators(indicatorsContainer);
//   createNumbers(numbersContainer);

//   // Set initial state
//   updateSlider(
//     inputElement.value,
//     sliderFill,
//     indicatorsContainer,
//     numbersContainer,
//     valueDisplay
//   );

//   // Add event listeners for input changes
//   inputElement.addEventListener("input", function () {
//     updateSlider(
//       this.value,
//       sliderFill,
//       indicatorsContainer,
//       numbersContainer,
//       valueDisplay
//     );
//   });

//   // Add click handlers for indicators and numbers
//   // This allows users to directly click on a value
//   indicatorsContainer.addEventListener("click", function (e) {
//     if (e.target.classList.contains("indicator-dot")) {
//       const value = parseInt(e.target.getAttribute("data-value"));
//       inputElement.value = value;
//       updateSlider(
//         value,
//         sliderFill,
//         indicatorsContainer,
//         numbersContainer,
//         valueDisplay
//       );
//     }
//   });

//   numbersContainer.addEventListener("click", function (e) {
//     if (e.target.classList.contains("number-label")) {
//       const value = parseInt(e.target.getAttribute("data-value"));
//       inputElement.value = value;
//       updateSlider(
//         value,
//         sliderFill,
//         indicatorsContainer,
//         numbersContainer,
//         valueDisplay
//       );
//     }
//   });

//   // Handle keyboard accessibility
//   inputElement.addEventListener("keydown", function (event) {
//     let newValue = parseInt(this.value);

//     // Increment or decrement based on arrow keys
//     if (event.key === "ArrowRight" || event.key === "ArrowUp") {
//       newValue = Math.min(10, newValue + 1);
//       event.preventDefault();
//     } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
//       newValue = Math.max(0, newValue - 1);
//       event.preventDefault();
//     }

//     // Only update if value changed
//     if (newValue !== parseInt(this.value)) {
//       this.value = newValue;
//       updateSlider(
//         newValue,
//         sliderFill,
//         indicatorsContainer,
//         numbersContainer,
//         valueDisplay
//       );
//     }
//   });
// }

// /**
//  * Creates indicator dots for the slider
//  * @param {HTMLElement} container - The container for the indicators
//  */
// function createIndicators(container) {
//   for (let i = 0; i <= 10; i++) {
//     const indicator = document.createElement("div");
//     indicator.className = "indicator-dot";
//     indicator.setAttribute("data-value", i);
//     container.appendChild(indicator);
//   }
// }

// /**
//  * Creates number labels for the slider
//  * @param {HTMLElement} container - The container for the number labels
//  */
// function createNumbers(container) {
//   for (let i = 0; i <= 10; i++) {
//     const number = document.createElement("div");
//     number.className = "number-label";
//     number.setAttribute("data-value", i);
//     number.textContent = i;
//     container.appendChild(number);
//   }
// }

// /**
//  * Updates the visual state of the slider based on the current value
//  * @param {number} value - The current value of the slider
//  * @param {HTMLElement} sliderFill - The fill element that shows the gradient
//  * @param {HTMLElement} indicatorsContainer - Container for the indicator dots
//  * @param {HTMLElement} numbersContainer - Container for the number labels
//  * @param {HTMLElement} valueDisplay - Element to display the current value
//  */
// function updateSlider(
//   value,
//   sliderFill,
//   indicatorsContainer,
//   numbersContainer,
//   valueDisplay
// ) {
//   // Convert to integer and ensure within range
//   const numValue = Math.max(0, Math.min(10, parseInt(value)));

//   // Calculate percentage for filling the track
//   const fillPercent = (numValue / 10) * 100;

//   // Update the gradient to reflect the correct color up to the selected point
//   // This ensures the gradient shows only the appropriate part of the color spectrum
//   updateGradientFill(sliderFill, numValue);
//   sliderFill.style.width = `${fillPercent}%`;

//   // Update value display as whole number
//   valueDisplay.textContent = numValue;

//   // Update indicators
//   const indicators = indicatorsContainer.querySelectorAll(".indicator-dot");
//   indicators.forEach((dot) => {
//     const dotValue = parseInt(dot.getAttribute("data-value"));

//     // Get the color for this point on the gradient
//     if (dotValue <= numValue) {
//       // Calculate the relative position of this dot within the selected range
//       const relativePosition = dotValue / numValue;
//       const color = getColorAtPosition(relativePosition);
//       dot.style.borderColor = color;
//     } else {
//       dot.style.borderColor = "var(--slider-gray)";
//     }
//   });

//   // Update number labels
//   const numbers = numbersContainer.querySelectorAll(".number-label");
//   numbers.forEach((num) => {
//     const numLabelValue = parseInt(num.getAttribute("data-value"));

//     if (numLabelValue <= numValue) {
//       // Calculate the relative position of this number within the selected range
//       const relativePosition = numLabelValue / numValue;
//       const color = getColorAtPosition(relativePosition);
//       num.style.color = color;
//     } else {
//       num.style.color = "var(--slider-gray)";
//     }
//   });
// }

// /**
//  * Updates the gradient fill to reflect the correct color range up to the selected value
//  * @param {HTMLElement} sliderFill - The fill element that shows the gradient
//  * @param {number} value - The current value of the slider (0-10)
//  */

// function updateGradientFill(sliderFill, value) {
//   // For zero value, set a single color (red)
//   if (value === 0) {
//     sliderFill.style.background = "var(--slider-red)";
//     return;
//   }

//   // For full value (10), show full gradient with more color stops for smoothness
//   if (value === 10) {
//     sliderFill.style.background = `linear-gradient(to right,
//       var(--slider-red) 0%,
//       rgb(255, 149, 77) 20%,
//       var(--slider-yellow) 50%,
//       rgb(166, 255, 77) 75%,
//       var(--slider-green) 100%)`;
//     return;
//   }

//   // For values 1-4, show gradient from red to orange-yellow
//   if (value <= 4) {
//     const gradientSteps = [];
//     const baseColor = [255, 77, 77]; // Red
//     const targetColor = [255, 195, 77]; // Orange-yellow

//     // Create multiple gradient stops for smoother transition
//     for (let i = 0; i <= value; i++) {
//       const ratio = i / value;
//       const r = Math.round(
//         baseColor[0] + ratio * (targetColor[0] - baseColor[0])
//       );
//       const g = Math.round(
//         baseColor[1] + ratio * (targetColor[1] - baseColor[1])
//       );
//       const b = Math.round(
//         baseColor[2] + ratio * (targetColor[2] - baseColor[2])
//       );
//       gradientSteps.push(`rgb(${r}, ${g}, ${b}) ${(i / value) * 100}%`);
//     }

//     sliderFill.style.background = `linear-gradient(to right, ${gradientSteps.join(
//       ", "
//     )})`;
//     return;
//   }

//   // For values 5, show perfect yellow in the middle
//   if (value === 5) {
//     sliderFill.style.background = `linear-gradient(to right,
//       var(--slider-red) 0%,
//       rgb(255, 149, 77) 40%,
//       var(--slider-yellow) 100%)`;
//     return;
//   }

//   // For values 6-9, show gradient from red to yellow to partial green
//   const yellowPoint = Math.min(50, (5 / value) * 100); // Yellow position scales with the value
//   const greenPoint = 100; // Green always at the end

//   // Calculate additional color stops for smoother gradient
//   const orangePoint = yellowPoint * 0.6; // Add orange between red and yellow
//   const limePoint = yellowPoint + (greenPoint - yellowPoint) * 0.5; // Add lime between yellow and green

//   sliderFill.style.background = `linear-gradient(to right,
//     var(--slider-red) 0%,
//     rgb(255, 149, 77) ${orangePoint}%,
//     var(--slider-yellow) ${yellowPoint}%,
//     rgb(166, 255, 77) ${limePoint}%,
//     var(--slider-green) ${greenPoint}%)`;
// }

// /**
//  * Calculates the color at a specific position along the gradient
//  * @param {number} position - A value between 0 and 1 representing the position on the gradient
//  * @return {string} - The CSS color at that position
//  */
// function getColorAtPosition(position) {
//   // Ensure position is between 0 and 1
//   position = Math.max(0, Math.min(1, position));

//   // Define our color stops (red → yellow → green)
//   const colors = [
//     { pos: 0, r: 255, g: 77, b: 77 }, // Red
//     { pos: 0.5, r: 255, g: 221, b: 77 }, // Yellow
//     { pos: 1, r: 77, g: 255, b: 77 }, // Green
//   ];

//   // Find the two color stops this position falls between
//   let start = colors[0];
//   let end = colors[colors.length - 1];

//   for (let i = 0; i < colors.length - 1; i++) {
//     if (position >= colors[i].pos && position <= colors[i + 1].pos) {
//       start = colors[i];
//       end = colors[i + 1];
//       break;
//     }
//   }

//   // Calculate the interpolation factor between the two color stops
//   const rangeFactor = (position - start.pos) / (end.pos - start.pos);

//   // Interpolate between colors
//   const r = Math.round(start.r + rangeFactor * (end.r - start.r));
//   const g = Math.round(start.g + rangeFactor * (end.g - start.g));
//   const b = Math.round(start.b + rangeFactor * (end.b - start.b));

//   return `rgb(${r}, ${g}, ${b})`;
// }

/**
 * Satisfaction Slider
 * A responsive, accessible, and interactive slider component
 * that visualizes satisfaction ratings from 0 to 10.
 */
// document.addEventListener("DOMContentLoaded", function () {
//   // Initialize all satisfaction sliders on the page
//   const satisfactionSliders = document.querySelectorAll(".satisfaction-slider");
//   satisfactionSliders.forEach((slider) => {
//     initSatisfactionSlider(slider);
//   });
// });

// /**
//  * Initializes a satisfaction slider component
//  * @param {HTMLElement} sliderContainer - The container element for the slider
//  */
// function initSatisfactionSlider(sliderContainer) {
//   const inputElement = sliderContainer.querySelector(".satisfaction-input");
//   const sliderFill = sliderContainer.querySelector(".slider-fill");
//   const indicatorsContainer =
//     sliderContainer.querySelector(".slider-indicators");
//   const numbersContainer = sliderContainer.querySelector(".slider-numbers");
//   const valueDisplay = sliderContainer.querySelector(".slider-value span");
//   // let currentSliderValue = parseInt(inputElement.value) || 0;
//   // console.log("Slider changed to:", currentSliderValue);

//   // Create indicators and numbers
//   createIndicators(indicatorsContainer);
//   createNumbers(numbersContainer);

//   // Set initial state
//   updateSlider(
//     inputElement.value,
//     sliderFill,
//     indicatorsContainer,
//     numbersContainer,
//     valueDisplay
//   );

//   // Add event listeners for input changes
//   inputElement.addEventListener("input", function () {
//     updateSlider(
//       this.value,
//       sliderFill,
//       indicatorsContainer,
//       numbersContainer,
//       valueDisplay
//     );
//   });

//   // Click handlers for indicators and numbers
//   indicatorsContainer.addEventListener("click", function (e) {
//     if (e.target.classList.contains("indicator-dot")) {
//       const value = parseInt(e.target.getAttribute("data-value"));
//       inputElement.value = value;
//       updateSlider(
//         value,
//         sliderFill,
//         indicatorsContainer,
//         numbersContainer,
//         valueDisplay
//       );
//     }
//   });

//   numbersContainer.addEventListener("click", function (e) {
//     if (e.target.classList.contains("number-label")) {
//       const value = parseInt(e.target.getAttribute("data-value"));
//       inputElement.value = value;
//       updateSlider(
//         value,
//         sliderFill,
//         indicatorsContainer,
//         numbersContainer,
//         valueDisplay
//       );
//     }
//   });

//   // Keyboard accessibility
//   inputElement.addEventListener("keydown", function (event) {
//     let newValue = parseInt(this.value);

//     if (event.key === "ArrowRight" || event.key === "ArrowUp") {
//       newValue = Math.min(10, newValue + 1);
//       event.preventDefault();
//     } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
//       newValue = Math.max(0, newValue - 1);
//       event.preventDefault();
//     }

//     if (newValue !== parseInt(this.value)) {
//       this.value = newValue;
//       updateSlider(
//         newValue,
//         sliderFill,
//         indicatorsContainer,
//         numbersContainer,
//         valueDisplay
//       );
//     }
//   });
// }

// /**
//  * Creates indicator dots for the slider
//  */
// function createIndicators(container) {
//   for (let i = 0; i <= 10; i++) {
//     const indicator = document.createElement("div");
//     indicator.className = "indicator-dot";
//     indicator.setAttribute("data-value", i);
//     container.appendChild(indicator);
//   }
// }

// /**
//  * Creates number labels for the slider
//  */
// function createNumbers(container) {
//   for (let i = 0; i <= 10; i++) {
//     const number = document.createElement("div");
//     number.className = "number-label";
//     number.setAttribute("data-value", i);
//     number.textContent = i;
//     container.appendChild(number);
//   }
// }

// /**
//  * Updates the visual state of the slider based on the current value
//  */
// function updateSlider(
//   value,
//   sliderFill,
//   indicatorsContainer,
//   numbersContainer,
//   valueDisplay
// ) {
//   const numValue = Math.max(0, Math.min(10, parseInt(value)));
//   const fillPercent = (numValue / 10) * 100;

//   updateGradientFill(sliderFill, numValue);
//   sliderFill.style.width = `${fillPercent}%`;

//   valueDisplay.textContent = numValue;

//   const indicators = indicatorsContainer.querySelectorAll(".indicator-dot");
//   indicators.forEach((dot) => {
//     const dotValue = parseInt(dot.getAttribute("data-value"));
//     if (dotValue <= numValue) {
//       const relativePosition = dotValue / numValue;
//       const color = getColorAtPosition(relativePosition);
//       dot.style.borderColor = color;
//     } else {
//       dot.style.borderColor = "#ccc";
//     }
//   });

//   const numbers = numbersContainer.querySelectorAll(".number-label");
//   numbers.forEach((num) => {
//     const numLabelValue = parseInt(num.getAttribute("data-value"));
//     if (numLabelValue <= numValue) {
//       const relativePosition = numLabelValue / numValue;
//       const color = getColorAtPosition(relativePosition);
//       num.style.color = color;
//     } else {
//       num.style.color = "#ccc";
//     }
//   });
// }

// /**
//  * Updates the gradient fill to reflect the correct color range
//  */
// function updateGradientFill(sliderFill, value) {
//   if (value === 0) {
//     sliderFill.style.background = "#F40602";
//     return;
//   }

//   if (value === 10) {
//     sliderFill.style.background = `linear-gradient(90deg,
//       #F40602 0%,
//       #FC950B 21.77%,
//       #FFD303 43.28%,
//       #82E104 65.31%,
//       #1BB003 100%)`;
//     return;
//   }

//   if (value <= 4) {
//     sliderFill.style.background = `linear-gradient(90deg,
//       #F40602 0%,
//       #FC950B ${(value / 10) * 21.77}%)`;
//     return;
//   }

//   if (value === 5) {
//     sliderFill.style.background = `linear-gradient(90deg,
//       #F40602 0%,
//       #FC950B 21.77%,
//       #FFD303 43.28%)`;
//     return;
//   }

//   const endPercent = (value / 10) * 100;
//   sliderFill.style.background = `linear-gradient(90deg,
//     #F40602 0%,
//     #FC950B 21.77%,
//     #FFD303 43.28%,
//     #82E104 65.31%,
//     #1BB003 ${endPercent}%)`;
// }

// /**
//  * Calculates the color at a specific position along the gradient
//  */
// function getColorAtPosition(position) {
//   position = Math.max(0, Math.min(1, position));

//   const colors = [
//     { pos: 0, r: 244, g: 6, b: 2 }, // #F40602
//     { pos: 0.2177, r: 252, g: 149, b: 11 }, // #FC950B
//     { pos: 0.4328, r: 255, g: 211, b: 3 }, // #FFD303
//     { pos: 0.6531, r: 130, g: 225, b: 4 }, // #82E104
//     { pos: 1, r: 27, g: 176, b: 3 }, // #1BB003
//   ];

//   let start = colors[0];
//   let end = colors[colors.length - 1];

//   for (let i = 0; i < colors.length - 1; i++) {
//     if (position >= colors[i].pos && position <= colors[i + 1].pos) {
//       start = colors[i];
//       end = colors[i + 1];
//       break;
//     }
//   }

//   const ratio = (position - start.pos) / (end.pos - start.pos);
//   const r = Math.round(start.r + ratio * (end.r - start.r));
//   const g = Math.round(start.g + ratio * (end.g - start.g));
//   const b = Math.round(start.b + ratio * (end.b - start.b));

//   return `rgb(${r}, ${g}, ${b})`;
// }

// function renderSatisfactionSlider() {
//   // === Container ===
//   const container = document.createElement("div");
//   container.className = "container";

//   // === Heading ===
//   const heading = document.createElement("h1");
//   heading.className = "SliderHeading";
//   heading.textContent =
//     "How likely is that you would recommend our bank as preferred Banking Partner to your known persons?";
//   container.appendChild(heading);

//   // === Main slider wrapper ===
//   const satisfactionSlider = document.createElement("div");
//   satisfactionSlider.className = "satisfaction-slider";
//   satisfactionSlider.id = "slider1";

//   // === Label ===
//   const label = document.createElement("label");
//   label.className = "SliderHeading";
//   label.setAttribute("for", "satisfaction-input-1");
//   label.textContent = "(Rating of 10 being the best)";
//   satisfactionSlider.appendChild(label);

//   // === Slider Container ===
//   const sliderContainer = document.createElement("div");
//   sliderContainer.className = "slider-container";

//   // Track
//   const sliderTrack = document.createElement("div");
//   sliderTrack.className = "slider-track";

//   // Fill
//   const sliderFill = document.createElement("div");
//   sliderFill.className = "slider-fill";
//   sliderTrack.appendChild(sliderFill);

//   // Indicators and Numbers
//   const sliderIndicators = document.createElement("div");
//   sliderIndicators.className = "slider-indicators";

//   const sliderNumbers = document.createElement("div");
//   sliderNumbers.className = "slider-numbers";

//   // Input Range
//   const input = document.createElement("input");
//   input.type = "range";
//   input.id = "satisfaction-input-1";
//   input.className = "satisfaction-input";
//   input.min = "0";
//   input.max = "10";
//   input.step = "1";
//   input.value = "0";
//   input.setAttribute(
//     "aria-label",
//     "How likely is that you would recommend our bank as preferred Banking Partner to you"
//   );

//   // Append elements
//   sliderContainer.appendChild(sliderTrack);
//   sliderContainer.appendChild(sliderIndicators);
//   sliderContainer.appendChild(sliderNumbers);
//   sliderContainer.appendChild(input);
//   satisfactionSlider.appendChild(sliderContainer);

//   // Append main slider to container
//   container.appendChild(satisfactionSlider);

//   // Append container to body
//   document.body.appendChild(container);

//   // === JavaScript Logic ===
//   createIndicators(sliderIndicators);
//   createNumbers(sliderNumbers);

//   let selectedValue = 0; // Store the current slider value

//   updateSlider(selectedValue, sliderFill, sliderIndicators, sliderNumbers);

//   // Update when sliding
//   input.addEventListener("input", function () {
//     selectedValue = parseInt(this.value);
//     updateSlider(selectedValue, sliderFill, sliderIndicators, sliderNumbers);
//   });

//   // Click on dots
//   sliderIndicators.addEventListener("click", function (e) {
//     if (e.target.classList.contains("indicator-dot")) {
//       const value = parseInt(e.target.getAttribute("data-value"));
//       input.value = value;
//       selectedValue = value;
//       updateSlider(value, sliderFill, sliderIndicators, sliderNumbers);
//     }
//   });

//   // Click on numbers
//   sliderNumbers.addEventListener("click", function (e) {
//     if (e.target.classList.contains("number-label")) {
//       const value = parseInt(e.target.getAttribute("data-value"));
//       input.value = value;
//       selectedValue = value;
//       updateSlider(value, sliderFill, sliderIndicators, sliderNumbers);
//     }
//   });

//   // Keyboard support
//   input.addEventListener("keydown", function (event) {
//     let newValue = parseInt(this.value);
//     if (event.key === "ArrowRight" || event.key === "ArrowUp") {
//       newValue = Math.min(10, newValue + 1);
//       event.preventDefault();
//     } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
//       newValue = Math.max(0, newValue - 1);
//       event.preventDefault();
//     }
//     if (newValue !== parseInt(this.value)) {
//       this.value = newValue;
//       selectedValue = newValue;
//       updateSlider(newValue, sliderFill, sliderIndicators, sliderNumbers);
//     }
//   });

//   // Expose slider value getter
//   return {
//     getValue: () => selectedValue,
//   };
// }

// // === Helper functions ===
// function createIndicators(container) {
//   for (let i = 0; i <= 10; i++) {
//     const indicator = document.createElement("div");
//     indicator.className = "indicator-dot";
//     indicator.setAttribute("data-value", i);
//     container.appendChild(indicator);
//   }
// }

// function createNumbers(container) {
//   for (let i = 0; i <= 10; i++) {
//     const number = document.createElement("div");
//     number.className = "number-label";
//     number.setAttribute("data-value", i);
//     number.textContent = i;
//     number.style.color = "black"; // 👈 Always black color
//     container.appendChild(number);
//   }
// }

// function updateSlider(value, sliderFill, indicatorsContainer, numbersContainer) {
//   const numValue = Math.max(0, Math.min(10, parseInt(value)));
//   const fillPercent = (numValue / 10) * 100;
//   updateGradientFill(sliderFill, numValue);
//   sliderFill.style.width = `${fillPercent}%`;

//   const indicators = indicatorsContainer.querySelectorAll(".indicator-dot");
//   indicators.forEach((dot) => {
//     const dotValue = parseInt(dot.getAttribute("data-value"));
//     if (dotValue <= numValue) dot.style.borderColor = getColorAtPosition(dotValue / 10);
//     else dot.style.borderColor = "var(--slider-gray)";
//   });

//   // Keep number color black (no gradient)
//   const numbers = numbersContainer.querySelectorAll(".number-label");
//   numbers.forEach((num) => {
//     num.style.color = "black";
//   });
// }

// function updateGradientFill(sliderFill, value) {
//   sliderFill.style.background = `linear-gradient(90deg,
//     #F40602 0%, #FC950B 21.77%, #FFD303 43.28%, #82E104 65.31%, #1BB003 100%)`;
// }

// function getColorAtPosition(position) {
//   const colors = [
//     { pos: 0, r: 244, g: 6, b: 2 },
//     { pos: 0.2177, r: 252, g: 149, b: 11 },
//     { pos: 0.4328, r: 255, g: 211, b: 3 },
//     { pos: 0.6531, r: 130, g: 225, b: 4 },
//     { pos: 1, r: 27, g: 176, b: 3 },
//   ];
//   let start = colors[0];
//   let end = colors[colors.length - 1];
//   for (let i = 0; i < colors.length - 1; i++) {
//     if (position >= colors[i].pos && position <= colors[i + 1].pos) {
//       start = colors[i];
//       end = colors[i + 1];
//       break;
//     }
//   }
//   const rangeFactor = (position - start.pos) / (end.pos - start.pos);
//   const r = Math.round(start.r + rangeFactor * (end.r - start.r));
//   const g = Math.round(start.g + rangeFactor * (end.g - start.g));
//   const b = Math.round(start.b + rangeFactor * (end.b - start.b));
//   return `rgb(${r}, ${g}, ${b})`;
// }

// // === Initialize on load ===
// document.addEventListener("DOMContentLoaded", () => {
//   const sliderInstance = renderSatisfactionSlider();

//   // Example: Get slider value anytime (for saving to DB)
//   setInterval(() => {
//     console.log("Current Slider Value:", sliderInstance.getValue());
//   }, 3000);
// });

/**
 * Satisfaction Slider
 * A responsive, accessible, and interactive slider component
 * that visualizes satisfaction ratings from 0 to 10.
 */
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all satisfaction sliders on the page
  const satisfactionSliders = document.querySelectorAll(".satisfaction-slider");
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
  const inputElement = sliderContainer.querySelector(".satisfaction-input");
  const sliderFill = sliderContainer.querySelector(".slider-fill");
  const indicatorsContainer =
    sliderContainer.querySelector(".slider-indicators");
  const numbersContainer = sliderContainer.querySelector(".slider-numbers");
  const valueDisplay = sliderContainer.querySelector(".slider-value span");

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
  inputElement.addEventListener("input", function () {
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
  indicatorsContainer.addEventListener("click", function (e) {
    if (e.target.classList.contains("indicator-dot")) {
      const value = parseInt(e.target.getAttribute("data-value"));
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

  numbersContainer.addEventListener("click", function (e) {
    if (e.target.classList.contains("number-label")) {
      const value = parseInt(e.target.getAttribute("data-value"));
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
  inputElement.addEventListener("keydown", function (event) {
    let newValue = parseInt(this.value);

    // Increment or decrement based on arrow keys
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      newValue = Math.min(10, newValue + 1);
      event.preventDefault();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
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

/**
 * Creates indicator dots for the slider
 * @param {HTMLElement} container - The container for the indicators
 */
function createIndicators(container) {
  for (let i = 0; i <= 10; i++) {
    const indicator = document.createElement("div");
    indicator.className = "indicator-dot";
    indicator.setAttribute("data-value", i);
    container.appendChild(indicator);
  }
}

/**
 * Creates number labels for the slider
 * @param {HTMLElement} container - The container for the number labels
 */
function createNumbers(container) {
  for (let i = 0; i <= 10; i++) {
    const number = document.createElement("div");
    number.className = "number-label";
    number.setAttribute("data-value", i);
    number.textContent = i;
    container.appendChild(number);
  }
}

/**
 * Updates the visual state of the slider based on the current value
 * @param {number} value - The current value of the slider
 * @param {HTMLElement} sliderFill - The fill element that shows the gradient
 * @param {HTMLElement} indicatorsContainer - Container for the indicator dots
 * @param {HTMLElement} numbersContainer - Container for the number labels
 * @param {HTMLElement} valueDisplay - Element to display the current value
 */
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
  const indicators = indicatorsContainer.querySelectorAll(".indicator-dot");
  indicators.forEach((dot) => {
    const dotValue = parseInt(dot.getAttribute("data-value"));

    // Get the color for this point on the gradient
    if (dotValue <= numValue) {
      // Calculate the relative position of this dot within the selected range
      const relativePosition = dotValue / numValue;
      const color = getColorAtPosition(relativePosition);
      dot.style.borderColor = color;
    } else {
      dot.style.borderColor = "var(--slider-gray)";
    }
  });

  // Update number labels
  const numbers = numbersContainer.querySelectorAll(".number-label");
  numbers.forEach((num) => {
    const numLabelValue = parseInt(num.getAttribute("data-value"));

    if (numLabelValue <= numValue) {
      // Calculate the relative position of this number within the selected range
      const relativePosition = numLabelValue / numValue;
      const color = getColorAtPosition(relativePosition);
      num.style.color = color;
    } else {
      num.style.color = "var(--slider-gray)";
    }
  });
}

/**
 * Updates the gradient fill to reflect the correct color range up to the selected value
 * @param {HTMLElement} sliderFill - The fill element that shows the gradient
 * @param {number} value - The current value of the slider (0-10)
 */

function updateGradientFill(sliderFill, value) {
  // For zero value, set a single color (red)
  if (value === 0) {
    sliderFill.style.background = "var(--slider-red)";
    return;
  }

  // For full value (10), show full gradient with more color stops for smoothness
  if (value === 10) {
    sliderFill.style.background = `linear-gradient(to right,
      var(--slider-red) 0%,
      rgb(252, 149, 11) 20%,
      var(--slider-yellow) 50%,
      rgb(130, 225, 4) 75%,
      var(--slider-green) 100%)`;
    return;
  }

  // For values 1-4, show gradient from red to orange-yellow
  if (value <= 4) {
    const gradientSteps = [];
    const baseColor = [244, 6, 2]; // Red
    const targetColor = [254, 196, 5]; // Orange-yellow

    // Create multiple gradient stops for smoother transition
    for (let i = 0; i <= value; i++) {
      const ratio = i / value;
      const r = Math.round(
        baseColor[0] + ratio * (targetColor[0] - baseColor[0])
      );
      const g = Math.round(
        baseColor[1] + ratio * (targetColor[1] - baseColor[1])
      );
      const b = Math.round(
        baseColor[2] + ratio * (targetColor[2] - baseColor[2])
      );
      gradientSteps.push(`rgb(${r}, ${g}, ${b}) ${(i / value) * 100}%`);
    }

    sliderFill.style.background = `linear-gradient(to right, ${gradientSteps.join(
      ", "
    )})`;
    return;
  }

  // For values 5, show perfect yellow in the middle
  if (value === 5) {
    sliderFill.style.background = `linear-gradient(to right,
      var(--slider-red) 0%,
      rgb(252, 149, 11) 40%,
      var(--slider-yellow) 100%)`;
    return;
  }

  // For values 6-9, show gradient from red to yellow to partial green
  const yellowPoint = Math.min(50, (5 / value) * 100); // Yellow position scales with the value
  const greenPoint = 100; // Green always at the end

  // Calculate additional color stops for smoother gradient
  const orangePoint = yellowPoint * 0.6; // Add orange between red and yellow
  const limePoint = yellowPoint + (greenPoint - yellowPoint) * 0.5; // Add lime between yellow and green

  sliderFill.style.background = `linear-gradient(to right,
    var(--slider-red) 0%,
    rgb(252, 149, 11) ${orangePoint}%,
    var(--slider-yellow) ${yellowPoint}%,
    rgb(130, 225, 4) ${limePoint}%,
    var(--slider-green) ${greenPoint}%)`;
}

// function updateGradientFill(sliderFill, value) {
//   // For value = 0, show solid red
//   if (value === 0) {
//     sliderFill.style.background = "var(--slider-red)";
//     return;
//   }

//   // For full value (10), show the full gradient up to dark green
//   if (value === 10) {
//     sliderFill.style.background = `linear-gradient(to right,
//       var(--slider-red) 0%,
//       rgb(252, 149, 11) 20%,
//       var(--slider-yellow) 43%,
//       rgb(130, 225, 4) 65%,
//       rgb(27, 176, 3) 100%)`;
//     return;
//   }

//   // For values 1–4 → red to orange-yellow
//   if (value <= 4) {
//     const gradientSteps = [];
//     const baseColor = [244, 6, 2]; // #F40602 red
//     const targetColor = [254, 180, 7]; // mid orange-yellow mix (#FEB407)

//     // Smooth transition between red and orange-yellow
//     for (let i = 0; i <= value; i++) {
//       const ratio = i / value;
//       const r = Math.round(
//         baseColor[0] + ratio * (targetColor[0] - baseColor[0])
//       );
//       const g = Math.round(
//         baseColor[1] + ratio * (targetColor[1] - baseColor[1])
//       );
//       const b = Math.round(
//         baseColor[2] + ratio * (targetColor[2] - baseColor[2])
//       );
//       gradientSteps.push(`rgb(${r}, ${g}, ${b}) ${(i / value) * 100}%`);
//     }

//     // Add a faint dark-green tail for visual consistency
//     gradientSteps.push(`rgb(27, 176, 3) 100%`);
//     sliderFill.style.background = `linear-gradient(to right, ${gradientSteps.join(
//       ", "
//     )})`;
//     return;
//   }

//   // For exact mid value (5) → red → orange → yellow → dark-green tail
//   if (value === 5) {
//     sliderFill.style.background = `linear-gradient(to right,
//       var(--slider-red) 0%,
//       rgb(252, 149, 11) 25%,
//       var(--slider-yellow) 75%,
//       rgb(130, 225, 4) 80%,
//       rgb(27, 176, 3) 100%)`;
//     return;
//   }

//   //   if (value === 10) {
//   //   sliderFill.style.background = `linear-gradient(to right,
//   //     var(--slider-red) 0%,
//   //     rgb(252, 149, 11) 25%,
//   //     var(--slider-yellow) 55%,
//   //     rgb(130, 225, 4) 80%,
//   //     rgb(27, 176, 3) 100%)`;
//   //   return;
//   // }

//   // For values 6–9 → full multi-color blend ending in dark green
//   const yellowPoint = Math.min(50, (5 / value) * 100);
//   const greenPoint = 100;

//   // intermediate color points for smoother blending
//   const orangePoint = yellowPoint * 0.6;
//   const limePoint = yellowPoint + (greenPoint - yellowPoint) * 0.4;
//   const darkGreenPoint = 100;

//   sliderFill.style.background = `linear-gradient(to right,
//     var(--slider-red) 0%,
//     rgb(252, 149, 11) ${orangePoint}%,
//     var(--slider-yellow) ${yellowPoint}%,
//     rgb(130, 225, 4) ${limePoint}%,
//     rgb(27, 176, 3) ${darkGreenPoint}%)`;
// }

/**
 * Calculates the color at a specific position along the gradient
 * @param {number} position - A value between 0 and 1 representing the position on the gradient
 * @return {string} - The CSS color at that position
 */
function getColorAtPosition(position) {
  // Ensure position is between 0 and 1
  position = Math.max(0, Math.min(1, position));

  // Define our color stops (red → yellow → green)
  const colors = [
    { pos: 0, r: 244, g: 6, b: 2 }, // Red
    { pos: 0.5, r: 225, g: 221, b: 3 }, // Yellow
    { pos: 1, r: 130, g: 225, b: 4 }, // Green
  ];

  // const colors = [
  //   { pos: 0, r: 244, g: 6, b: 2 }, // Red (#F40602)
  //   { pos: 0.5, r: 255, g: 211, b: 3 }, // Yellow (#FFD303)
  //   { pos: 0.75, r: 130, g: 225, b: 4 }, // Light Green (#82E104)
  //   { pos: 1, r: 27, g: 176, b: 3 }, // Dark Green (#1BB003)
  // ];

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
