// =========================================================
// MedTech Expo 2026 — Interactive Showcase & Telemetry Engine
// =========================================================

const INNOVATIONS = [
  {
    id: 'aegis-ecg',
    track: 'diagnostics',
    trackLabel: 'Diagnostics & AI',
    trl: 'TRL-6 • Pilot Ready',
    title: 'AegisBio Edge-ECG Triage',
    summary: 'Single-lead wearable patch running a quantized 1D-CNN on Cortex-M33 to detect AFib and PVCs in under 12 ms offline.',
    metrics: ['99.2% F1', '<12 ms Edge', '₹3,200 BOM'],
    problem: 'Rural clinics and ambulances face 15–40 minute delays waiting for specialist ECG reads during acute cardiac events.',
    solution: 'Custom 24-bit ADS1292R analog front-end paired with an on-chip TinyML classifier that flags arrhythmias locally and syncs FHIR alerts.',
    specs: [
      'Validated on MIT-BIH & PTB-XL (patient-stratified 5-fold CV)',
      '14-hour continuous operation on 180 mAh Li-Po cell',
      'IEC 60601-1 galvanic isolation + 110 dB CMRR',
      '72-hour onboard NOR flash telemetry buffer'
    ],
    simMode: 'ecg'
  },
  {
    id: 'myogrip-pro',
    track: 'robotics',
    trackLabel: 'Bio-Robotics',
    trl: 'TRL-5 • Functional Rig',
    title: 'MyoGrip Adaptive Prosthetic Hand',
    summary: 'Closed-loop sEMG-controlled prosthetic hand with tactile slip sensors and variable-stiffness tendon actuation.',
    metrics: ['6-DoF Grip', '18 ms Response', '380g Mass'],
    problem: 'Conventional myoelectric prosthetics lack sensory feedback, causing fragile objects to crush or slip under muscle fatigue.',
    solution: 'Dual-channel surface EMG intent decoding fused with piezoresistive fingertip force sensors in a 200 Hz PID force-control loop.',
    specs: [
      'Recognizes 6 functional grasp postures at 96.4% accuracy',
      'Optical + force slip prevention within 18 ms',
      '3D-printed carbon-reinforced PA12 chassis (380 g)',
      'Haptic vibrotactile feedback cuff on residual limb'
    ],
    simMode: 'prosthetic'
  },
  {
    id: 'pulsesync-spo2',
    track: 'wearables',
    trackLabel: 'Wearable Telemetry',
    trl: 'TRL-6 • Bench Validated',
    title: 'PulseSync Motion-Resilient Oximeter',
    summary: 'Multi-wavelength PPG ring/wrist sensor using adaptive Kalman filtering to maintain SpO₂ accuracy during ambulation.',
    metrics: ['±1.2% SpO₂', '250 Hz PPG', 'IP67'],
    problem: 'Standard pulse oximeters fail or trigger false alarms when patients move, shiver, or have low peripheral perfusion.',
    solution: 'Synchronized 3-axis accelerometer reference feeds an adaptive LMS/Kalman filter that strips motion artifacts from red/IR PPG.',
    specs: [
      '+18.4 dB SNR gain under simulated walking artifacts',
      'Dual-wavelength 660 nm / 940 nm optical front-end',
      'Continuous perfusion index (PI) & respiratory rate extraction',
      'BLE 5.3 GATT profile with AES-256 link encryption'
    ],
    simMode: 'spo2'
  },
  {
    id: 'lumenguide-nav',
    track: 'surgical',
    trackLabel: 'Surgical Precision',
    trl: 'TRL-4 • Phantom Tested',
    title: 'LumenGuide Optical Needle Tracker',
    summary: 'Sub-millimeter electromagnetic + stereo-optical guidance overlay for minimally invasive biopsy needle placement.',
    metrics: ['0.7 mm Error', '60 FPS', 'Zero Radiation'],
    problem: 'Repeated CT/fluoroscopy scans during percutaneous biopsies expose patients and clinicians to ionizing radiation.',
    solution: 'Real-time stereo IR marker tracking fused with preoperative DICOM slices projects trajectory guidance onto a sterile tablet.',
    specs: [
      '0.72 mm RMS tip localization accuracy in agar phantom',
      '60 FPS low-latency pose estimation (<16 ms)',
      'Autoclavable anodized fiducial marker clamp',
      'DICOM / NIfTI 3D registration in under 20 seconds'
    ],
    simMode: 'ecg'
  },
  {
    id: 'neurocalm-eeg',
    track: 'diagnostics',
    trackLabel: 'Diagnostics & AI',
    trl: 'TRL-5 • Lab Prototype',
    title: 'NeuroCalm Dry-Electrode Seizure Alert',
    summary: '4-channel behind-the-ear dry-electrode EEG headband predicting focal seizure onset 45 seconds before clinical symptoms.',
    metrics: ['94.8% Sens.', '4-Ch Dry EEG', '45s Lead Time'],
    problem: 'Ambulatory epilepsy patients lack discreet, gel-free monitoring capable of warning caregivers before a seizure occurs.',
    solution: 'Spring-loaded Ag/AgCl comb electrodes capture temporal-lobe EEG, processed by a lightweight spectral-entropy + CNN pipeline.',
    specs: [
      'Zero conductive gel required; 90-second donning time',
      '50/60 Hz notch + wavelet blink-artifact removal',
      'Automated caregiver SMS/BLE alert dispatch',
      '18-hour battery life in 48 g ergonomic band'
    ],
    simMode: 'spo2'
  },
  {
    id: 'exostep-rehab',
    track: 'robotics',
    trackLabel: 'Bio-Robotics',
    trl: 'TRL-5 • Gait Lab',
    title: 'ExoStep Assistive Ankle Orthosis',
    summary: 'Lightweight powered ankle-foot orthosis that detects gait phase via IMU + FSR insoles to prevent foot-drop in stroke recovery.',
    metrics: ['42 Nm Torque', '98% Gait Sync', '890g'],
    problem: 'Post-stroke foot-drop causes tripping hazards and asymmetric gait, slowing neuromuscular rehabilitation.',
    solution: 'Brushless quasi-direct-drive actuator synced to heel-strike/toe-off FSR triggers assists dorsiflexion during swing phase.',
    specs: [
      '98.1% gait-phase classification across variable speeds',
      '42 Nm peak assistive torque with backdrivable gearbox',
      'Real-time symmetry metrics streamed to PT dashboard',
      'Quick-release straps for single-handed patient donning'
    ],
    simMode: 'prosthetic'
  }
];

// ---- Render Innovations Grid & Filters ----
const gridEl = document.getElementById('innovationsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderInnovations(filter = 'all') {
  const items = filter === 'all'
    ? INNOVATIONS
    : INNOVATIONS.filter((item) => item.track === filter);

  gridEl.innerHTML = items.map((item) => `
    <article class="innovation-card" data-id="${item.id}" tabindex="0" role="button" aria-label="Inspect ${item.title}">
      <div>
        <div class="card-top">
          <span class="track-pill">${item.trackLabel}</span>
          <span class="trl-tag">${item.trl}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
      </div>
      <div>
        <div class="card-metrics">
          ${item.metrics.map((m) => `<span class="mini-stat">${m}</span>`).join('')}
        </div>
        <span class="card-link">Inspect Engineering Specs →</span>
      </div>
    </article>
  `).join('');

  gridEl.querySelectorAll('.innovation-card').forEach((card) => {
    const open = () => openModal(card.dataset.id);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderInnovations(btn.dataset.filter);
  });
});

// ---- Detail Modal ----
const modal = document.getElementById('detailModal');
const modalClose = document.getElementById('modalClose');
const modalTryDemo = document.getElementById('modalTryDemo');
let activeModalSimMode = 'ecg';

function openModal(id) {
  const item = INNOVATIONS.find((x) => x.id === id);
  if (!item) return;

  document.getElementById('modalTrack').textContent = item.trackLabel;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalSubtitle').textContent = item.summary;
  document.getElementById('modalProblem').textContent = item.problem;
  document.getElementById('modalSolution').textContent = item.solution;
  document.getElementById('modalStatus').textContent = item.trl;
  document.getElementById('modalSpecsList').innerHTML = item.specs
    .map((s) => `<li>${s}</li>`)
    .join('');

  activeModalSimMode = item.simMode;
  modal.hidden = false;
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

modalTryDemo.addEventListener('click', () => {
  closeModal();
  setSimMode(activeModalSimMode);
});

// ---- Judge FAQ Accordion ----
document.querySelectorAll('.acc-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.acc-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item').forEach((el) => {
      el.classList.remove('open');
      el.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

// ---- Mobile Menu & Print Brief ----
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('printBriefBtn').addEventListener('click', () => {
  window.print();
});

// ---- Waveform Generators ----
function ecgWave(phase, anomaly) {
  // Synthetic P-QRS-T complex on [0, 1)
  const p = phase % 1;
  let val = 0;
  // P wave
  val += 0.14 * Math.exp(-Math.pow((p - 0.18) / 0.035, 2));
  // Q dip
  val -= 0.16 * Math.exp(-Math.pow((p - 0.34) / 0.012, 2));
  // R spike
  val += 1.05 * Math.exp(-Math.pow((p - 0.37) / 0.014, 2));
  // S dip
  val -= 0.28 * Math.exp(-Math.pow((p - 0.40) / 0.015, 2));
  // T wave
  val += 0.26 * Math.exp(-Math.pow((p - 0.62) / 0.055, 2));

  if (anomaly) {
    // Premature beat / irregular morphology
    val += 0.55 * Math.exp(-Math.pow((p - 0.78) / 0.022, 2));
    val -= 0.35 * Math.exp(-Math.pow((p - 0.82) / 0.02, 2));
  }
  return val;
}

function prostheticWave(phase, anomaly) {
  // Myoelectric burst envelope + grip force ramp
  const p = phase % 1;
  const burst = p > 0.2 && p < 0.72
    ? (0.55 + 0.35 * Math.sin(p * Math.PI * 22)) * Math.sin(((p - 0.2) / 0.52) * Math.PI)
    : 0.04 * Math.sin(p * Math.PI * 14);
  return anomaly ? burst * 1.45 - 0.25 * Math.sin(p * 40) : burst;
}

function spo2Wave(phase, anomaly) {
  // PPG dicrotic notch pulse waveform
  const p = phase % 1;
  const systolic = 0.9 * Math.exp(-Math.pow((p - 0.28) / 0.08, 2));
  const dicrotic = 0.42 * Math.exp(-Math.pow((p - 0.48) / 0.09, 2));
  const base = systolic + dicrotic - 0.25;
  return anomaly ? base * 0.65 + 0.18 * Math.sin(p * 30) : base;
}

// ---- Hero Mini ECG Canvas ----
const heroCanvas = document.getElementById('heroCanvas');
const heroCtx = heroCanvas.getContext('2d');
let heroT = 0;

function drawHeroWave() {
  const w = heroCanvas.width;
  const h = heroCanvas.height;
  heroCtx.clearRect(0, 0, w, h);

  // Subtle grid
  heroCtx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
  heroCtx.lineWidth = 1;
  for (let x = 0; x < w; x += 28) {
    heroCtx.beginPath();
    heroCtx.moveTo(x, 0);
    heroCtx.lineTo(x, h);
    heroCtx.stroke();
  }
  for (let y = 0; y < h; y += 28) {
    heroCtx.beginPath();
    heroCtx.moveTo(0, y);
    heroCtx.lineTo(w, y);
    heroCtx.stroke();
  }

  heroCtx.beginPath();
  heroCtx.strokeStyle = '#2dd4bf';
  heroCtx.lineWidth = 2.4;
  for (let x = 0; x < w; x++) {
    const phase = (x / 135) + heroT;
    const y = h * 0.62 - ecgWave(phase, false) * (h * 0.42);
    if (x === 0) heroCtx.moveTo(x, y);
    else heroCtx.lineTo(x, y);
  }
  heroCtx.stroke();

  heroT += 0.0085;
  requestAnimationFrame(drawHeroWave);
}

// ---- Interactive Bio-Telemetry Simulator ----
const simCanvas = document.getElementById('simCanvas');
const simCtx = simCanvas.getContext('2d');
const modeBtns = document.querySelectorAll('.mode-btn');
const rateSlider = document.getElementById('rateSlider');
const noiseSlider = document.getElementById('noiseSlider');
const filterToggle = document.getElementById('filterToggle');
const anomalyToggle = document.getElementById('anomalyToggle');

const rateValueEl = document.getElementById('rateValue');
const rateLabelEl = document.getElementById('rateLabel');
const noiseValueEl = document.getElementById('noiseValue');
const vpChannelNameEl = document.getElementById('vpChannelName');
const diagClassEl = document.getElementById('diagClass');
const diagConfEl = document.getElementById('diagConf');
const diagSnrEl = document.getElementById('diagSnr');

const simState = {
  mode: 'ecg',
  rate: 72,
  noise: 15,
  filtered: true,
  anomaly: false,
  t: 0
};

const MODE_META = {
  ecg: {
    channel: 'CH1: LEAD-II ECG (250 Hz)',
    rateLabel: 'Heart Rate',
    unit: 'BPM',
    normalText: 'Normal Sinus Rhythm',
    anomalyText: 'PVC / Arrhythmia Flagged'
  },
  prosthetic: {
    channel: 'CH2: sEMG + GRIP FORCE (500 Hz)',
    rateLabel: 'Contraction Cadence',
    unit: 'CPM',
    normalText: 'Stable Power Grasp',
    anomalyText: 'Slip / Fatigue Detected'
  },
  spo2: {
    channel: 'CH3: RED/IR PPG PULSE (250 Hz)',
    rateLabel: 'Pulse Rate',
    unit: 'BPM',
    normalText: 'Normal Perfusion (98.6%)',
    anomalyText: 'Low Perfusion / Motion Warn'
  }
};

function setSimMode(mode) {
  simState.mode = mode;
  modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  updateSimDiagnostics();
}

function updateSimDiagnostics() {
  const meta = MODE_META[simState.mode];
  vpChannelNameEl.textContent = meta.channel;
  rateLabelEl.textContent = meta.rateLabel;
  rateValueEl.textContent = `${simState.rate} ${meta.unit}`;
  noiseValueEl.textContent = `${simState.noise}%`;

  if (simState.anomaly) {
    diagClassEl.textContent = meta.anomalyText;
    diagClassEl.style.color = '#fb7185';
  } else {
    diagClassEl.textContent = meta.normalText;
    diagClassEl.style.color = '#22d3ee';
  }

  const baseConf = simState.filtered ? 99.4 : Math.max(71.5, 96 - simState.noise * 0.35);
  diagConfEl.textContent = `${baseConf.toFixed(1)}%`;
  const snrGain = simState.filtered ? (8.2 + simState.noise * 0.24).toFixed(1) : '0.0';
  diagSnrEl.textContent = `+${snrGain} dB`;
}

modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => setSimMode(btn.dataset.mode));
});

rateSlider.addEventListener('input', () => {
  simState.rate = Number(rateSlider.value);
  updateSimDiagnostics();
});

noiseSlider.addEventListener('input', () => {
  simState.noise = Number(noiseSlider.value);
  updateSimDiagnostics();
});

filterToggle.addEventListener('change', () => {
  simState.filtered = filterToggle.checked;
  updateSimDiagnostics();
});

anomalyToggle.addEventListener('change', () => {
  simState.anomaly = anomalyToggle.checked;
  updateSimDiagnostics();
});

function sampleMode(phase) {
  if (simState.mode === 'ecg') return ecgWave(phase, simState.anomaly);
  if (simState.mode === 'prosthetic') return prostheticWave(phase, simState.anomaly);
  return spo2Wave(phase, simState.anomaly);
}

function drawSimulator() {
  const w = simCanvas.width;
  const h = simCanvas.height;
  simCtx.clearRect(0, 0, w, h);

  // Clinical oscilloscope grid
  simCtx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
  simCtx.lineWidth = 1;
  for (let x = 0; x < w; x += 38) {
    simCtx.beginPath();
    simCtx.moveTo(x, 0);
    simCtx.lineTo(x, h);
    simCtx.stroke();
  }
  for (let y = 0; y < h; y += 32) {
    simCtx.beginPath();
    simCtx.moveTo(0, y);
    simCtx.lineTo(w, y);
    simCtx.stroke();
  }

  const cyclesAcross = (simState.rate / 72) * 3.2;
  const noiseAmp = (simState.noise / 100) * 0.42;

  // Raw noisy trace (muted)
  simCtx.beginPath();
  simCtx.strokeStyle = 'rgba(148, 163, 184, 0.42)';
  simCtx.lineWidth = 1.4;
  for (let x = 0; x < w; x += 2) {
    const phase = (x / w) * cyclesAcross + simState.t;
    const pseudoNoise =
      Math.sin(x * 0.37 + simState.t * 45) * noiseAmp * 0.65 +
      Math.cos(x * 0.81 - simState.t * 60) * noiseAmp * 0.45;
    const raw = sampleMode(phase) + pseudoNoise;
    const y = h * 0.6 - raw * (h * 0.36);
    if (x === 0) simCtx.moveTo(x, y);
    else simCtx.lineTo(x, y);
  }
  simCtx.stroke();

  // Filtered / AI output trace (cyan or rose on anomaly)
  simCtx.beginPath();
  simCtx.strokeStyle = simState.anomaly ? '#fb7185' : '#22d3ee';
  simCtx.lineWidth = 2.6;
  for (let x = 0; x < w; x += 2) {
    const phase = (x / w) * cyclesAcross + simState.t;
    const residualNoise = simState.filtered
      ? Math.sin(x * 0.37 + simState.t * 45) * noiseAmp * 0.08
      : Math.sin(x * 0.37 + simState.t * 45) * noiseAmp * 0.65 +
        Math.cos(x * 0.81 - simState.t * 60) * noiseAmp * 0.45;
    const val = sampleMode(phase) + residualNoise;
    const y = h * 0.6 - val * (h * 0.36);
    if (x === 0) simCtx.moveTo(x, y);
    else simCtx.lineTo(x, y);
  }
  simCtx.stroke();

  simState.t += 0.0045 * (simState.rate / 72);
  requestAnimationFrame(drawSimulator);
}

// Initialize
renderInnovations('all');
updateSimDiagnostics();
drawHeroWave();
drawSimulator();
