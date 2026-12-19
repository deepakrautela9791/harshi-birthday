import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const container = document.getElementById('cake-canvas-container');
const btnEnableMic = document.getElementById('btn-enable-mic');
const btnSoundToggle = document.getElementById('btn-sound-toggle');
const blowGuide = document.getElementById('blow-guide');
const micStatusText = document.getElementById('mic-status-text');
const candlesRemainingEl = document.getElementById('candles-remaining');
const blowMeterFill = document.getElementById('blow-meter-fill');
const celebrationBanner = document.getElementById('celebration-banner');
const btnNextStage = document.getElementById('btn-next-stage');
const btnBackCake = document.getElementById('btn-back-cake');
const stageCake = document.getElementById('stage-cake');
const stageCard = document.getElementById('stage-card');

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  42,
  container.clientWidth / container.clientHeight,
  0.1,
  100
);
camera.position.set(0, 4.7, 8.6);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.enableZoom = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.9;
controls.minPolarAngle = Math.PI / 4.5;
controls.maxPolarAngle = Math.PI / 2.15;
controls.target.set(0, 1.65, 0);

// Soft pink party lighting
const hemiLight = new THREE.HemisphereLight(0xffe3f0, 0x2a1030, 0.95);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff1e8, 2.0);
keyLight.position.set(4, 7, 5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);

const arcRimLeft = new THREE.PointLight(0xff8fb8, 2.8, 15);
arcRimLeft.position.set(-4.5, 3.6, -2.5);
scene.add(arcRimLeft);

const redRimRight = new THREE.PointLight(0xff4f8b, 2.8, 15);
redRimRight.position.set(4.5, 3.2, -3.0);
scene.add(redRimRight);

const candleGlowLight = new THREE.PointLight(0xffaa33, 3.4, 11);
candleGlowLight.position.set(0, 3.9, 0);
scene.add(candleGlowLight);

// Cake Group
const cakeGroup = new THREE.Group();
cakeGroup.scale.set(0.88, 0.88, 0.88);
scene.add(cakeGroup);

// Materials
const vibraniumMat = new THREE.MeshStandardMaterial({
  color: 0x4a1a45,
  roughness: 0.25,
  metalness: 0.78,
});
const silverMat = new THREE.MeshStandardMaterial({
  color: 0xfff0f6,
  roughness: 0.2,
  metalness: 0.88,
});
const goldMat = new THREE.MeshStandardMaterial({
  color: 0xffd1e3,
  roughness: 0.22,
  metalness: 0.82,
});
const heroBlueMat = new THREE.MeshStandardMaterial({
  color: 0xf7a8c8,
  roughness: 0.42,
  metalness: 0.1,
});
const heroRedMat = new THREE.MeshStandardMaterial({
  color: 0xe8508a,
  roughness: 0.36,
  metalness: 0.14,
});
const arcGlowMat = new THREE.MeshBasicMaterial({ color: 0xff8fb8 });

// 1. Stark-Tech Pedestal Stand with Arc-Reactor Cyan Rim
const baseFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.35, 0.22, 48), vibraniumMat);
baseFoot.position.y = 0.11;
cakeGroup.add(baseFoot);

const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 0.45, 36), silverMat);
stem.position.y = 0.42;
cakeGroup.add(stem);

const plate = new THREE.Mesh(new THREE.CylinderGeometry(2.72, 2.65, 0.16, 64), vibraniumMat);
plate.position.y = 0.7;
plate.receiveShadow = true;
cakeGroup.add(plate);

const plateTrim = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.032, 12, 64), arcGlowMat);
plateTrim.rotation.x = Math.PI / 2;
plateTrim.position.y = 0.72;
cakeGroup.add(plateTrim);

// 2. Bottom Tier — Captain America Royal Blue + Red/Silver Shield Bands + Stars
const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.18, 1.15, 64), heroBlueMat);
tier1.position.y = 1.35;
tier1.castShadow = true;
tier1.receiveShadow = true;
cakeGroup.add(tier1);

// Red & Silver hero belt bands around bottom tier
const redBelt = new THREE.Mesh(new THREE.CylinderGeometry(2.165, 2.165, 0.16, 64), heroRedMat);
redBelt.position.y = 1.24;
cakeGroup.add(redBelt);

const silverBelt = new THREE.Mesh(new THREE.CylinderGeometry(2.17, 2.17, 0.07, 64), silverMat);
silverBelt.position.y = 1.38;
cakeGroup.add(silverBelt);

// Captain America Mini Shield Medallions around bottom tier
for (let i = 0; i < 0; i++) {
  const angle = (i / 6) * Math.PI * 2;
  const shieldGroup = new THREE.Group();
  shieldGroup.position.set(Math.cos(angle) * 2.19, 1.32, Math.sin(angle) * 2.19);
  shieldGroup.lookAt(Math.cos(angle) * 4, 1.32, Math.sin(angle) * 4);

  const outerRed = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24), heroRedMat);
  outerRed.rotation.x = Math.PI / 2;
  const midSilver = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.046, 24), silverMat);
  midSilver.rotation.x = Math.PI / 2;
  const centerBlue = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.052, 24), heroBlueMat);
  centerBlue.rotation.x = Math.PI / 2;

  shieldGroup.add(outerRed, midSilver, centerBlue);
  cakeGroup.add(shieldGroup);
}

// Bottom Tier Red Ganache Cap + Drips
const ganacheCap1 = new THREE.Mesh(new THREE.CylinderGeometry(2.17, 2.17, 0.14, 64), heroRedMat);
ganacheCap1.position.y = 1.9;
cakeGroup.add(ganacheCap1);

function addFrostingDrips(radius, topY, count, mat) {
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (i % 2) * 0.08;
    const len = 0.22 + ((i * 37) % 10) * 0.032;
    const dripRadius = 0.072 + ((i * 13) % 5) * 0.008;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    const drip = new THREE.Mesh(
      new THREE.CylinderGeometry(dripRadius, dripRadius * 0.85, len, 12),
      mat
    );
    drip.position.set(x, topY - len / 2, z);
    cakeGroup.add(drip);

    const drop = new THREE.Mesh(new THREE.SphereGeometry(dripRadius * 0.9, 12, 12), mat);
    drop.position.set(x, topY - len, z);
    cakeGroup.add(drop);
  }
}

addFrostingDrips(2.16, 1.88, 26, heroRedMat);

function addPipedDollops(radius, y, count, mat) {
  const dollopGeo = new THREE.SphereGeometry(0.105, 14, 12);
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const d = new THREE.Mesh(dollopGeo, mat);
    d.scale.set(1.1, 0.85, 1.1);
    d.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    cakeGroup.add(d);
  }
}
addPipedDollops(2.18, 0.84, 34, silverMat);

// 3. Top Tier — Iron Man Crimson Red + Comic Gold Armor Drips + Arc Reactor Accents
const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.55, 0.95, 64), heroRedMat);
tier2.position.y = 2.42;
tier2.castShadow = true;
tier2.receiveShadow = true;
cakeGroup.add(tier2);

const ganacheCap2 = new THREE.Mesh(new THREE.CylinderGeometry(1.54, 1.54, 0.14, 64), goldMat);
ganacheCap2.position.y = 2.86;
cakeGroup.add(ganacheCap2);

addFrostingDrips(1.53, 2.84, 20, goldMat);
addPipedDollops(1.55, 2.0, 26, goldMat);

// Arc-Reactor Glowing Core Ring on top center
const arcRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.032, 12, 40), arcGlowMat);
arcRing.rotation.x = Math.PI / 2;
arcRing.position.y = 2.94;
cakeGroup.add(arcRing);

// Avengers Sprinkles on top
const sprinkleColors = [0xff4f8b, 0xff8fb8, 0xffd1e3, 0xc77dff, 0xffffff];
const sprinkleGeo = new THREE.CapsuleGeometry(0.024, 0.06, 4, 8);
for (let i = 0; i < 48; i++) {
  const angle = i * 2.39996;
  const r = 0.42 + Math.sqrt(i / 48) * 1.02;
  const mat = new THREE.MeshStandardMaterial({
    color: sprinkleColors[i % sprinkleColors.length],
    roughness: 0.3,
  });
  const s = new THREE.Mesh(sprinkleGeo, mat);
  s.position.set(Math.cos(angle) * r, 2.94, Math.sin(angle) * r);
  s.rotation.set(Math.PI / 2, 0, angle);
  cakeGroup.add(s);
}

// 4. Candles: 9 Toy Avenger 3D Cutout Candles + Center Big "9" Lit Candle
const HARSHITA_AGE = 21; // <-- yahan Harshita ki sahi age daalo
const CANDLE_COUNT = HARSHITA_AGE;
const candles = [];
const smokeParticles = [];
let big9FlameGroup = null;
const big9WorldTip = new THREE.Vector3(0, 4.05, 0);

function createFlameGroup(scale = 1) {
  const flameGroup = new THREE.Group();
  const outerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.052 * scale, 0.18 * scale, 12),
    new THREE.MeshBasicMaterial({ color: 0xff8c00, transparent: true, opacity: 0.94 })
  );
  const innerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.028 * scale, 0.105 * scale, 10),
    new THREE.MeshBasicMaterial({ color: 0xfff7cc })
  );
  innerFlame.position.y = -0.02 * scale;
  flameGroup.add(outerFlame, innerFlame);
  return flameGroup;
}

// Big 3D "9" Number Lit Candle in the center (extinguishes with the final toy candle)
function addBig9Candle() {
  const heartGroup = new THREE.Group();
  heartGroup.position.set(0, 2.93, 0);

  const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 12), silverMat);
  peg.position.y = 0.11;
  heartGroup.add(peg);

  const h = new THREE.Shape();
  h.moveTo(0.25, 0.25);
  h.bezierCurveTo(0.25, 0.25, 0.2, 0, 0, 0);
  h.bezierCurveTo(-0.3, 0, -0.3, 0.35, -0.3, 0.35);
  h.bezierCurveTo(-0.3, 0.55, -0.1, 0.77, 0.25, 0.95);
  h.bezierCurveTo(0.6, 0.77, 0.8, 0.55, 0.8, 0.35);
  h.bezierCurveTo(0.8, 0.35, 0.8, 0, 0.5, 0);
  h.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25);
  const heartGeo = new THREE.ExtrudeGeometry(h, { depth: 0.22, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 4 });
  heartGeo.center();
  const heart = new THREE.Mesh(heartGeo, heroRedMat);
  heart.scale.set(0.5, 0.5, 0.5);
  heart.rotation.z = Math.PI;
  heart.position.y = 0.52;
  heart.castShadow = true;
  heartGroup.add(heart);

  const wick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8),
    new THREE.MeshBasicMaterial({ color: 0x111111 })
  );
  wick.position.set(0, 0.95, 0);
  heartGroup.add(wick);

  big9FlameGroup = createFlameGroup(1.45);
  big9FlameGroup.position.set(0, 1.08, 0);
  heartGroup.add(big9FlameGroup);

  cakeGroup.add(heartGroup);
}

addBig9Candle();


// Pretty striped candles in two rings on the top tier
const wickGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.075, 6);
const candleBodyGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.5, 14);
const stripeMats = [heroRedMat, silverMat, goldMat].map((m) => m);

const innerCount = CANDLE_COUNT > 10 ? Math.floor(CANDLE_COUNT * 0.4) : 0;
const rings = innerCount
  ? [{ n: innerCount, r: 0.72 }, { n: CANDLE_COUNT - innerCount, r: 1.15 }]
  : [{ n: CANDLE_COUNT, r: 1.0 }];

let ci = 0;
rings.forEach((ring, ringIdx) => {
  for (let k = 0; k < ring.n; k++) {
    const angle = (k / ring.n) * Math.PI * 2 + ringIdx * 0.3;
    const x = Math.cos(angle) * ring.r;
    const z = Math.sin(angle) * ring.r;

    const candleGroup = new THREE.Group();
    candleGroup.position.set(x, 2.93, z);

    const body = new THREE.Mesh(candleBodyGeo, stripeMats[ci % stripeMats.length]);
    body.position.y = 0.25;
    body.castShadow = true;
    candleGroup.add(body);

    const wick = new THREE.Mesh(wickGeo, new THREE.MeshBasicMaterial({ color: 0x111111 }));
    wick.position.y = 0.54;
    candleGroup.add(wick);

    const flameGroup = createFlameGroup(1.0);
    flameGroup.position.y = 0.65;
    candleGroup.add(flameGroup);

    cakeGroup.add(candleGroup);
    candles.push({
      lit: true,
      flameGroup,
      worldTip: new THREE.Vector3(x, 3.6, z),
      phase: (ci + 1) * 0.7,
    });
    ci++;
  }
});

function spawnSmoke(pos) {
  const geo = new THREE.SphereGeometry(0.048, 7, 7);
  for (let i = 0; i < 5; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffe3f0,
      transparent: true,
      opacity: 0.55,
    });
    const puff = new THREE.Mesh(geo, mat);
    puff.position.copy(pos);
    puff.position.x += (Math.random() - 0.5) * 0.07;
    puff.position.z += (Math.random() - 0.5) * 0.07;
    cakeGroup.add(puff);
    smokeParticles.push({
      mesh: puff,
      vy: 0.015 + Math.random() * 0.012,
      vx: (Math.random() - 0.5) * 0.007,
      vz: (Math.random() - 0.5) * 0.007,
      life: 1.0,
    });
  }
}

// Real MP3 Audio Engine: Avengers Entry Loop + Happy Birthday Song
const heroAudio = new Audio('./bgm.mp3');
heroAudio.loop = true;
heroAudio.preload = 'auto';
heroAudio.volume = 0.45;

const birthdayAudio = new Audio('./happy-birthday.mp3');
birthdayAudio.loop = false;
birthdayAudio.preload = 'auto';
birthdayAudio.volume = 1.0;

let isMuted = false;

function startAvengersThemeLoop(onSuccess) {
  if (allOut || isMuted) return;
  const playPromise = heroAudio.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        if (typeof onSuccess === 'function') onSuccess();
      })
      .catch(() => {
        // Autoplay blocked on mobile until a click/touchend gesture
      });
  }
}

function stopAvengersTheme() {
  heroAudio.pause();
  heroAudio.currentTime = 0;
}

function playBirthdayChime() {
  if (isMuted) return;
  birthdayAudio.currentTime = 0;
  birthdayAudio.play().catch(() => {});
}

// 2.5-second delayed autoplay after website loads + reliable mobile unlock on click/touchend
let audioUnlocked = false;
const unlockEvents = ['click', 'touchend', 'keydown'];

function removeUnlockListeners() {
  audioUnlocked = true;
  unlockEvents.forEach((ev) => window.removeEventListener(ev, unlockAudioOnGesture, true));
}

function unlockAudioOnGesture() {
  if (audioUnlocked || allOut || isMuted) return;
  if (!heroAudio.paused) {
    removeUnlockListeners();
    return;
  }
  startAvengersThemeLoop(removeUnlockListeners);
}

unlockEvents.forEach((ev) => window.addEventListener(ev, unlockAudioOnGesture, { capture: true, passive: true }));

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    if (!allOut && !isMuted && heroAudio.paused) {
      startAvengersThemeLoop(removeUnlockListeners);
    }
  }, 2500);
});

if (btnSoundToggle) {
  btnSoundToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    isMuted = !isMuted;
    heroAudio.muted = isMuted;
    birthdayAudio.muted = isMuted;
    btnSoundToggle.textContent = isMuted ? '🔇 Music off' : '🔊 Music on';
    if (!isMuted && !allOut && heroAudio.paused) {
      startAvengersThemeLoop(removeUnlockListeners);
    }
  });
}

// Blow & Candle Extinguishing Logic
let blowStrength = 0;
let allOut = false;
let extinguishCooldown = 0;

function updateCandleCountUI() {
  const litCount = candles.filter((c) => c.lit).length;
  candlesRemainingEl.textContent = `🕯️ ${litCount} / ${CANDLE_COUNT} candles jal rahi hain`;
  candleGlowLight.intensity = (litCount / CANDLE_COUNT) * 3.4;
}

function extinguishNextCandle() {
  const litCandles = candles.filter((c) => c.lit);
  if (litCandles.length === 0) return;

  const target = litCandles[Math.floor(Math.random() * litCandles.length)];
  target.lit = false;
  target.flameGroup.visible = false;
  spawnSmoke(target.worldTip);
  updateCandleCountUI();

  if (candles.every((c) => !c.lit) && !allOut) {
    allOut = true;
    onAllCandlesOut();
  }
}

function onAllCandlesOut() {
  stopAvengersTheme();
  if (big9FlameGroup) {
    big9FlameGroup.visible = false;
    spawnSmoke(big9WorldTip);
  }
  blowGuide.classList.add('hidden');
  micStatusText.textContent = `🎉 Saari ${CANDLE_COUNT} candles bujh gayi!`;
  blowMeterFill.style.width = '100%';
  playBirthdayChime();

  if (typeof window.confetti === 'function') {
    const colors = ['#ff4f8b', '#ff8fb8', '#ffd166', '#c77dff', '#ffffff'];
    window.confetti({ particleCount: 100, spread: 80, origin: { y: 0.55 }, colors });
    setTimeout(() => {
      window.confetti({ particleCount: 65, angle: 60, spread: 55, origin: { x: 0 }, colors });
      window.confetti({ particleCount: 65, angle: 120, spread: 55, origin: { x: 1 }, colors });
    }, 300);
  }

  celebrationBanner.classList.remove('hidden');
}

function relightCandles() {
  birthdayAudio.pause();
  birthdayAudio.currentTime = 0;
  allOut = false;
  blowStrength = 0;
  blowMeterFill.style.width = '0%';
  if (big9FlameGroup) {
    big9FlameGroup.visible = true;
  }

  candles.forEach((c) => {
    c.lit = true;
    c.flameGroup.visible = true;
  });
  updateCandleCountUI();
  celebrationBanner.classList.add('hidden');
  if (micActive) {
    blowGuide.classList.remove('hidden');
  }
  if (!isMuted) {
    startAvengersThemeLoop();
  }
}

// Microphone Blow Detection with Auto-Calibration (Time-Domain RMS + Full-Spectrum)
let audioCtx = null;
let analyser = null;
let freqData = null;
let timeData = null;
let micActive = false;
let calibratingFrames = 0;
let calibrationSkip = 12;
let calFreqSamples = [];
let calRmsSamples = [];
let baselineFreq = 0;
let baselineRms = 0;

async function enableMicrophone() {
  if (micActive) return;
  try {
    micStatusText.textContent = '🎙️ Mic ki permission do...';
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }
    const source = audioCtx.createMediaStreamSource(stream);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.4;
    source.connect(analyser);
    freqData = new Uint8Array(analyser.frequencyBinCount);
    timeData = new Uint8Array(analyser.fftSize);

    calibrationSkip = 12;
    calibratingFrames = 30;
    calFreqSamples = [];
    calRmsSamples = [];
    baselineFreq = 0;
    baselineRms = 0;
    micActive = true;

    btnEnableMic.classList.add('listening');
    btnEnableMic.innerHTML = '<span class="btn-icon">🎙️</span> Tayyar ho raha hai...';
    micStatusText.textContent = '🎙️ Aas-paas ki awaaz check ho rahi hai...';
  } catch {
    micStatusText.textContent = '⚠️ Phoonk maarne ke liye mic ki permission do!';
  }
}

btnEnableMic.addEventListener('click', enableMicrophone);

// Smooth Animated Stage Transitions
function switchStage(fromEl, toEl, onEnter) {
  fromEl.classList.add('leaving');
  setTimeout(() => {
    fromEl.classList.remove('active', 'leaving');
    toEl.classList.add('active');
    if (typeof onEnter === 'function') onEnter();
  }, 380);
}

btnNextStage.addEventListener('click', () => {
  switchStage(stageCake, stageCard, () => {
    if (typeof window.initScratchCard === 'function') {
      window.initScratchCard();
    }
  });
});

btnBackCake.addEventListener('click', () => {
  switchStage(stageCard, stageCake, relightCandles);
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  if (cakeGroup.scale.x < 0.999) {
    const nextScale = THREE.MathUtils.lerp(cakeGroup.scale.x, 1, 0.08);
    cakeGroup.scale.set(nextScale, nextScale, nextScale);
  }

  let micLevel = 0;
  if (micActive && analyser && !allOut) {
    analyser.getByteFrequencyData(freqData);
    analyser.getByteTimeDomainData(timeData);

    let freqSum = 0;
    const bins = Math.min(64, freqData.length);
    for (let i = 1; i < bins; i++) {
      freqSum += freqData[i];
    }
    const avgFreq = freqSum / (bins - 1);

    let sqSum = 0;
    for (let i = 0; i < timeData.length; i++) {
      const centered = timeData[i] - 128;
      sqSum += centered * centered;
    }
    const rms = Math.sqrt(sqSum / timeData.length);

    if (calibrationSkip > 0) {
      calibrationSkip--;
    } else if (calibratingFrames > 0) {
      calFreqSamples.push(avgFreq);
      calRmsSamples.push(rms);
      calibratingFrames--;
      if (calibratingFrames === 0) {
        calFreqSamples.sort((a, b) => a - b);
        calRmsSamples.sort((a, b) => a - b);
        const mid = Math.floor(calFreqSamples.length / 2);
        baselineFreq = calFreqSamples[mid];
        baselineRms = calRmsSamples[mid];

        blowGuide.classList.remove('hidden');
        btnEnableMic.innerHTML = '<span class="btn-icon">🌬️</span> Ab mic mein phoonk maaro!';
        micStatusText.textContent = '🌬️ Mic ki taraf zor se phoonk maaro!';
      }
    } else {
      const freqDelta = Math.max(0, avgFreq - (baselineFreq + 10));
      const rmsDelta = Math.max(0, rms - (baselineRms + 3.5));
      const freqLevel = Math.min(1, freqDelta / 32);
      const rmsLevel = Math.min(1, rmsDelta / 16);
      micLevel = Math.max(freqLevel, rmsLevel);
    }
  }

  if (micActive && calibrationSkip === 0 && calibratingFrames === 0 && !allOut) {
    blowStrength = blowStrength * 0.65 + micLevel * 0.35;
  } else if (!allOut) {
    blowStrength = Math.max(0, blowStrength - dt * 1.8);
  }

  if (!allOut) {
    blowMeterFill.style.width = `${Math.round(blowStrength * 100)}%`;
  }

  if (blowStrength > 0.35 && !allOut) {
    extinguishCooldown -= dt;
    if (extinguishCooldown <= 0) {
      extinguishNextCandle();
      extinguishCooldown = 0.14;
    }
  } else {
    extinguishCooldown = 0;
  }

  if (big9FlameGroup && !allOut) {
    const f = Math.sin(elapsed * 15) * 0.12 + Math.cos(elapsed * 21) * 0.08;
    big9FlameGroup.scale.set(1 - blowStrength * 0.25, Math.max(0.45, 1 + f - blowStrength * 0.3), 1 - blowStrength * 0.25);
    big9FlameGroup.rotation.z = blowStrength * 0.75 + f * 0.35;
  }

  candles.forEach((c) => {
    if (!c.lit) return;
    const flicker = Math.sin(elapsed * 16 + c.phase) * 0.12 + Math.cos(elapsed * 23 + c.phase) * 0.08;
    const tilt = blowStrength * 0.75;
    c.flameGroup.scale.set(
      1 - blowStrength * 0.25,
      Math.max(0.45, 1 + flicker - blowStrength * 0.3),
      1 - blowStrength * 0.25
    );
    c.flameGroup.rotation.z = tilt + flicker * 0.35;
  });

  for (let i = smokeParticles.length - 1; i >= 0; i--) {
    const p = smokeParticles[i];
    p.mesh.position.y += p.vy;
    p.mesh.position.x += p.vx;
    p.mesh.position.z += p.vz;
    p.mesh.scale.multiplyScalar(1.025);
    p.life -= 0.02;
    p.mesh.material.opacity = Math.max(0, p.life * 0.55);
    if (p.life <= 0) {
      cakeGroup.remove(p.mesh);
      smokeParticles.splice(i, 1);
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  if (!container.clientWidth || !container.clientHeight) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});
