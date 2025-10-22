// // feedback.js — single-file solution (creates HTML + CSS + behavior)
// function renderFeedbackSlider() {
//   const container = document.createElement('div');
//   container.className = 'feedback-container';
//   container.innerHTML = `
//     <h3>Share your Feedback</h3>
//     <hr class="divider" />
//     <p class="question">
//       How likely is that you would recommend our bank as preferred Banking Partner
//       to your known persons? (Rating of 10 being the best)
//     </p>
//     <div class="slider-wrapper">
//       <input id="ratingSlider" type="range" min="1" max="10" value="0" step="1" />
//       <div class="rating-dots">
//         ${Array.from({length:10},(_,i)=>`<span data-index="${i+1}">${i+1}</span>`).join('')}
//       </div>
//     </div>
//   `;
//   document.body.appendChild(container);

//   // inject CSS
//   const style = document.createElement('style');
//   style.textContent = `
//     :root { --track-width: 80%; --track-height: 10px; --gray: #E2E2E2; }
//     body { font-family: Arial, Helvetica, sans-serif; padding: 40px; background:#fff; }
//     .feedback-container { max-width:900px; margin:0 auto; background:#fff; padding:30px 40px; border-radius:10px; box-shadow:0 2px 8px rgba(0,0,0,0.08);}
//     .divider { border:1px solid #a51e36; margin-bottom:18px; }
//     .question { text-align:center; margin-bottom:30px; font-size:16px; font-weight:500; }
//     .slider-wrapper { position:relative; width:100%; text-align:center; }

//     /* visible track is created via background images on the <input> */
//     input[type="range"] {
//       -webkit-appearance:none;
//       appearance:none;
//       width: var(--track-width);
//       height: var(--track-height);
//       border-radius: 8px;
//       background: var(--gray);
//       margin: 0 auto;
//       display:block;
//       outline:none;
//       cursor:pointer;
//       transition: background .15s linear;
//     }

//     /* Thumb */
//     input[type="range"]::-webkit-slider-thumb {
//       -webkit-appearance:none;
//       height: 26px; width:26px; border-radius:50%;
//       background: #fff; border:2px solid #ddd; box-shadow:0 4px 12px rgba(0,0,0,0.12);
//       margin-top: calc((var(--track-height) * -1) / 2); /* center thumb vertically */
//     }
//     input[type="range"]::-moz-range-thumb {
//       height: 26px; width:26px; border-radius:50%; background:#fff; border:2px solid #ddd; box-shadow:0 4px 12px rgba(0,0,0,0.12);
//     }

//     /* labels/dots */
//     .rating-dots { display:flex; justify-content:space-between; width:var(--track-width); margin:18px auto 0; position:relative; font-weight:500; }
//     .rating-dots span { position:relative; text-align:center; color:#111; font-size:15px; }
//     .rating-dots span::before {
//       content:''; position:absolute; top:-34px; left:50%; transform:translateX(-50%);
//       border-radius:50%; background:#fff; border:2px solid var(--gray); box-shadow:0 0 2px rgba(0,0,0,0.12); transition:all .18s ease;
//     }

//     /* sizes 1..10 mapped to 6px..16px */
//     .rating-dots span[data-index="1"]::before { width:6px;height:6px; }
//     .rating-dots span[data-index="2"]::before { width:7px;height:7px; }
//     .rating-dots span[data-index="3"]::before { width:8px;height:8px; }
//     .rating-dots span[data-index="4"]::before { width:9px;height:9px; }
//     .rating-dots span[data-index="5"]::before { width:10px;height:10px; }
//     .rating-dots span[data-index="6"]::before { width:11px;height:11px; }
//     .rating-dots span[data-index="7"]::before { width:12px;height:12px; }
//     .rating-dots span[data-index="8"]::before { width:13px;height:13px; }
//     .rating-dots span[data-index="9"]::before { width:14px;height:14px; }
//     .rating-dots span[data-index="10"]::before { width:16px;height:16px; }

//     /* active dot highlight (color replaced dynamically by JS) */
//     .rating-dots span.active::before { box-shadow:0 0 8px rgba(0,0,0,0.18); border-color: transparent; }
//   `;
//   document.head.appendChild(style);

//   const slider = document.getElementById('ratingSlider');
//   const dots = document.querySelectorAll('.rating-dots span');

//   // full gradient (keeps color positions fixed across the full track)
//   const fullGradient = 'linear-gradient(90deg, #F40602 0%, #FC950B 21.77%, #FFD303 43.28%, #82E104 65.31%, #1BB003 100%)';

//   // returns the overlay CSS that hides gradient after the percent
//   // We place the overlay *on top* of the gradient: transparent until percent, then gray afterwards.
//   function overlayForPercent(percent) {
//     // percent 0..100
//     return `linear-gradient(to right, transparent 0%, transparent ${percent}%, ${getGray()} ${percent}%, ${getGray()} 100%)`;
//   }

//   function getGray() { return '#E2E2E2'; }

//   // show a small visible fill even for value == min by adding a half-step
//   function computePercentForValue(value, min, max) {
//     const totalSteps = max - min; // 9 for 1..10
//     const stepPercent = 100 / totalSteps;
//     const base = ((value - min) / totalSteps) * 100;
//     const halfStep = stepPercent / 2;
//     // clamp 0..100
//     return Math.min(100, Math.max(0, base + halfStep));
//   }

//   // set the slider background: top layer = overlay that hides gradient after percent,
//   // bottom layer = the full gradient
//   function setSliderBackground(percent) {
//     // top layer first (so it sits above), second layer is full gradient
//     const overlay = overlayForPercent(percent);
//     slider.style.backgroundImage = `${overlay}, ${fullGradient}`;
//     slider.style.backgroundRepeat = 'no-repeat, no-repeat';
//     slider.style.backgroundSize = `100% 100%, 100% 100%`;
//     // Keep border-radius visible (the input already has it)
//   }

//   function colorForValue(value) {
//     // Map value to main color (for active circle glow)
//     // As specified: 1 => red, 2 => red->orange, 3 => orange->yellow, 4 => yellow->lime, 5 => lime->green, 6+ => green
//     switch (parseInt(value,10)) {
//       case 1: return '#F40602';
//       case 2: return '#FC950B';
//       case 3: return '#FFD303';
//       case 4: return '#82E104';
//       case 5: return '#1BB003';
//       default: return '#1BB003';
//     }
//   }

//   function updateVisuals() {
//     const val = parseInt(slider.value, 10);
//     const min = parseInt(slider.min, 10);
//     const max = parseInt(slider.max, 10);

//     // percent of the track to reveal gradient (with half-step so 1 shows small fill)
//     const percent = computePercentForValue(val, min, max);
//     setSliderBackground(percent);

//     // mark active dot and color its pseudo-element via inline style on the element
//     dots.forEach(d => d.classList.remove('active'));
//     if (val >= 1 && val <= 10) {
//       const active = dots[val - 1];
//       active.classList.add('active');

//       // set the active circle's background/border color to match colorForValue
//       const c = colorForValue(val);
//       // we change pseudo-element styles by setting a CSS variable on the element
//       active.style.setProperty('--dot-bg', c);
//       active.style.setProperty('--dot-border', c);

//       // Insert a small style rule for this element's ::before via inline style attribute
//       // Because pseudo-element can't be styled directly from JS, we apply box-shadow/border via inline filter:
//       // Instead of fiddling with pseudo-element, we set a tiny colored circular overlay using box-shadow on the element
//       active.style.boxShadow = `0 -34px 0 0 ${c}`; // creates a colored circle visually above the number
//       // But to preserve original white circle look + border, we also tweak transform/opacity:
//       active.style.transition = 'box-shadow .18s ease';
//       // NOTE: Some browsers may render box-shadow differently; JS fallback below also toggles class to use CSS highlight.
//     }

//     console.log('Selected Rating:', val);
//   }

//   // initialize: show full gray overlay (percent=0)
//   slider.value = 0; // untouched state
//   setSliderBackground(0);

//   // add input listener
//   slider.addEventListener('input', updateVisuals);

//   // When user clicks on dots, set slider value (optional helper)
//   dots.forEach(d => {
//     d.addEventListener('click', () => {
//       const idx = parseInt(d.getAttribute('data-index'), 10);
//       slider.value = idx;
//       updateVisuals();
//     });
//   });

//   // ensure minimal visible fill for value 1 if user uses keyboard to step to 1
//   slider.addEventListener('change', updateVisuals);
// }

// // run on DOM ready
// window.addEventListener('DOMContentLoaded', renderFeedbackSlider);










function renderFeedbackSlider() {
  const container = document.createElement('div');
  container.className = 'feedback-container';
  container.innerHTML = `
    <h3>Share your Feedback</h3>
    <hr class="divider" />
    <p class="question">
      How likely is that you would recommend our bank as preferred Banking Partner
      to your known persons? (Rating of 10 being the best)
    </p>
    <div class="slider-wrapper">
      <input id="ratingSlider" type="range" min="1" max="10" value="0" step="1" />
      <div class="rating-dots">
        ${Array.from({ length: 10 }, (_, i) => `<span data-index="${i + 1}">${i + 1}</span>`).join('')}
      </div>
    </div>
  `;
  document.body.appendChild(container);

  // Inject CSS dynamically
  const style = document.createElement('style');
  style.textContent = `
    :root { --track-width: 80%; --track-height: 10px; --gray: #E2E2E2; }
    body { font-family: Arial, Helvetica, sans-serif; padding: 40px; background:#fff; }
    .feedback-container { max-width:900px; margin:0 auto; background:#fff; padding:30px 40px; border-radius:10px; box-shadow:0 2px 8px rgba(0,0,0,0.08);}
    .divider { border:1px solid #a51e36; margin-bottom:18px; }
    .question { text-align:center; margin-bottom:30px; font-size:16px; font-weight:500; }
    .slider-wrapper { position:relative; width:100%; text-align:center; }

    input[type="range"] {
      -webkit-appearance:none;
      appearance:none;
      width: var(--track-width);
      height: var(--track-height);
      border-radius: 8px;
      background: var(--gray);
      margin: 0 auto;
      display:block;
      outline:none;
      cursor:pointer;
      transition: background .15s linear;
    }

    input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance:none;
      height: 26px; width:26px; border-radius:50%;
      background: #fff; border:2px solid #ddd; box-shadow:0 4px 12px rgba(0,0,0,0.12);
      margin-top: calc((var(--track-height) * -1) / 2);
      cursor: pointer;
    }

    .rating-dots {
      display:flex;
      justify-content:space-between;
      width:var(--track-width);
    //   margin:18px auto 0;
      margin:23px auto 0;

      position:relative;
      font-weight:500;
      color:#111;
      font-size:15px;
    }
    .rating-dots span { position:relative; text-align:center; }

    .rating-dots span::before {
      content:''; position:absolute; top:-34px; left:50%; transform:translateX(-50%);
      border-radius:50%; background:#fff; border:2px solid var(--gray);
      box-shadow:0 0 2px rgba(0,0,0,0.12);
      transition:all .18s ease;
    }

    /* Circle sizes */
    .rating-dots span[data-index="1"]::before { width:6px;height:6px; }
    .rating-dots span[data-index="2"]::before { width:7px;height:7px; }
    .rating-dots span[data-index="3"]::before { width:8px;height:8px; }
    .rating-dots span[data-index="4"]::before { width:9px;height:9px; }
    .rating-dots span[data-index="5"]::before { width:10px;height:10px; }
    .rating-dots span[data-index="6"]::before { width:11px;height:11px; }
    .rating-dots span[data-index="7"]::before { width:12px;height:12px; }
    .rating-dots span[data-index="8"]::before { width:13px;height:13px; }
    .rating-dots span[data-index="9"]::before { width:14px;height:14px; }
    .rating-dots span[data-index="10"]::before { width:16px;height:16px; }

    .rating-dots span.active::before {
      background: #1BB003;
      border-color: #1BB003;
      box-shadow: 0 0 8px rgba(0,0,0,0.18);
    }
  `;
  document.head.appendChild(style);

  const slider = document.getElementById('ratingSlider');
  const dots = document.querySelectorAll('.rating-dots span');

  // Full gradient (keeps color positions fixed across full track)
  const fullGradient = 'linear-gradient(90deg, #F40602 0%, #FC950B 21.77%, #FFD303 43.28%, #82E104 65.31%, #1BB003 100%)';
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
    slider.style.backgroundImage = `${overlay}, ${fullGradient}`;
    slider.style.backgroundRepeat = 'no-repeat, no-repeat';
    slider.style.backgroundSize = `100% 100%, 100% 100%`;
  }

  // Active color logic for glow
  function colorForValue(value) {
    if (value <= 1) return '#F40602';
    if (value <= 2) return '#FC950B';
    if (value <= 3) return '#FFD303';
    if (value <= 4) return '#82E104';
    return '#1BB003';
  }

  function updateVisuals() {
    const val = parseInt(slider.value, 10);
    const min = parseInt(slider.min, 10);
    const max = parseInt(slider.max, 10);

    // ✅ Fix 2: when value=0 (initial) or moving backward — fully reset gray for remainder
    if (val === 0) {
      slider.style.background = gray;
    } else {
      const percent = computePercentForValue(val, min, max);
      setSliderBackground(percent);
    }

    dots.forEach(dot => dot.classList.remove('active'));
    if (val >= 1 && val <= 10) {
      const active = dots[val - 1];
      active.classList.add('active');
      const c = colorForValue(val);
      active.style.boxShadow = `0 -34px 0 0 ${c}`;
    }

    console.log('Selected Rating:', val);
  }

  // Initialize
  slider.value = 0;
  slider.style.background = gray;
  slider.addEventListener('input', updateVisuals);
  slider.addEventListener('change', updateVisuals);

  // Click on dots to change value
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'));
      slider.value = idx;
      updateVisuals();
    });
  });
}

window.addEventListener('DOMContentLoaded', renderFeedbackSlider);
