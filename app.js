// APEXFIT AI - Core Engine & Interactive State Manager

// Global State
let state = {
  // Navigation & Screens
  currentTab: 'home', // home, workout, nutrition, progress, community
  currentScreen: 'splash', // splash, onboarding, welcome, goals, level, equipment, metrics, age, target, aigen, main, workout_detail, workout_player, premium, settings
  activeOnboardingPage: 0,
  
  // User Profile
  user: {
    name: "Ahmet Yılmaz",
    email: "ahmet@apexfit.ai",
    role: "User",
    age: 26,
    gender: "Erkek",
    height: 180,
    weight: 82,
    targetWeight: 75,
    fatRatio: 18,
    muscleRatio: 41,
    activityLevel: "active", // sedentary, light, active, athlete
    sleepDuration: 7.5,
    waterGoal: 3.0,
    waterCurrent: 1.25,
    caloriesGoal: 2450,
    caloriesCurrent: 1540,
    macrosGoal: { protein: 160, carbs: 250, fat: 70 },
    macrosCurrent: { protein: 95, carbs: 165, fat: 48 },
    stepsGoal: 10000,
    stepsCurrent: 8240,
    heartRate: 72,
    recoveryScore: 82,
    sleepScore: 78,
    activeMinutes: 45,
    xp: 3450,
    level: 4,
    streak: 5,
    subscriptionTier: "Pro", // Free, Pro, Admin
    badges: ["Iron Chest", "Road Warrior"],
    joinedChallenges: ["ch_2"],
    createdAt: new Date().toLocaleDateString('tr-TR')
  },
  
  // Onboarding Wizard Data
  onboardingData: {
    goals: [],
    level: '',
    equipment: [],
    gender: 'Erkek',
    height: 175,
    weight: 80,
    age: 25,
    targetWeight: 72,
    activityLevel: 'active'
  },

  // Active Workout Player State
  workoutPlayer: {
    activeWorkout: null,
    currentExerciseIndex: 0,
    currentSet: 1,
    elapsedSeconds: 0,
    caloriesBurned: 0,
    totalVolume: 0,
    isPaused: false,
    intervalId: null,
    status: 'warmup' // warmup, active, rest, completed
  },

  // AI Coach Chat
  chatHistory: [
    { role: 'assistant', content: 'Merhaba Ahmet! Ben ApexFit AI Koçun. Bugün bacak antrenmanından sonra toparlanman biraz düşük görünüyor (%82). Hafif tempolu bir aktif dinlenme veya esneme seansı öneririm. Nasıl hissediyorsun?', time: '10:42' }
  ],
  isVoiceMode: false,
  
  // Nutrition Scanning Mock
  isScanning: false,
  detectedFoods: null,

  // Social feed posts
  posts: [
    { id: "p1", user: "Can Yılmaz", avatar: "💪", content: "Bugün bench press'te 100kg PR denedim! 🔥 ApexFit AI sayesinde gücüm her hafta artıyor.", likes: 14, liked: false, comments: 2 },
    { id: "p2", user: "Selin Şahin", avatar: "🧘", content: "Sabah yogası tamamlandı. Zihinsel toparlanma skorum %95. 🧘‍♀️✨", likes: 8, liked: true, comments: 1 }
  ],

  // Admin stats
  admin: {
    totalUsers: 14205,
    premiumSubs: 3824,
    dailyActive: 8940,
    monthlyRevenue: 38240,
    pushTitle: "Akşam Antrenmanını Unutma!",
    pushMessage: "Bugünkü 10.000 adım hedefine ulaşmak için sadece 1.500 adım kaldı! 💪"
  }
};

// Formula calculations helper
const calculateBMR = (w, h, a, g) => {
  if (g === 'Erkek') {
    return 10 * w + 6.25 * h - 5 * a + 5;
  } else {
    return 10 * w + 6.25 * h - 5 * a - 161;
  }
};

const calculateTDEE = (bmr, activity) => {
  const multipliers = { sedentary: 1.2, light: 1.375, active: 1.55, athlete: 1.9 };
  return Math.round(bmr * (multipliers[activity] || 1.375));
};

// UI Sound Synthesizer
const playSound = (type) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'success') {
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'beep') {
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'achievement') {
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880.00, ctx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    }
  } catch(e) {
    console.log("Audio not supported or blocked by user action");
  }
};

// Web Speech TTS Engine
const speakText = (text) => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel(); // Stop current speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    
    // Attempt to find a Turkish voice
    const voices = window.speechSynthesis.getVoices();
    const trVoice = voices.find(v => v.lang.includes('tr') || v.lang.includes('TR'));
    if (trVoice) utterance.voice = trVoice;
    
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  }
};

// Page views routing mapper
const navigateToScreen = (screenName) => {
  state.currentScreen = screenName;
  
  // Hide all screens
  document.querySelectorAll('.app-screen-view').forEach(el => el.classList.add('hidden'));
  
  // Show active screen
  const activeEl = document.getElementById(`screen-${screenName}`);
  if (activeEl) activeEl.classList.remove('hidden');
  
  // Nav bar visibility check
  const navBar = document.getElementById('phone-nav-bar');
  if (['splash', 'onboarding', 'welcome', 'goals', 'level', 'equipment', 'metrics', 'age', 'target', 'aigen', 'workout_player'].includes(screenName)) {
    navBar.classList.add('hidden');
  } else {
    navBar.classList.remove('hidden');
  }
  
  // Trigger chart renders when entering home or progress
  if (screenName === 'main' && state.currentTab === 'home') {
    renderHomeCharts();
  } else if (screenName === 'main' && state.currentTab === 'progress') {
    renderProgressCharts();
  }
};

const switchTab = (tabName) => {
  state.currentTab = tabName;
  
  // Update nav UI active class
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.remove('active');
    if (el.dataset.tab === tabName) el.classList.add('active');
  });
  
  // Hide all subtabs
  document.querySelectorAll('.tab-view').forEach(el => el.classList.add('hidden'));
  
  // Show active subtab
  const activeTabEl = document.getElementById(`tab-${tabName}`);
  if (activeTabEl) activeTabEl.classList.remove('hidden');
  
  if (tabName === 'home') {
    renderHomeCharts();
  } else if (tabName === 'progress') {
    renderProgressCharts();
  } else if (tabName === 'workout') {
    renderWorkoutList();
  } else if (tabName === 'nutrition') {
    renderNutritionTab();
  } else if (tabName === 'community') {
    renderCommunityTab();
  }
};

// Onboarding steps controller
const setOnboardingPage = (pageIndex) => {
  state.activeOnboardingPage = pageIndex;
  
  // Update progress dots
  const dots = document.querySelectorAll('.onboarding-progress-bar .progress-dot');
  dots.forEach((dot, index) => {
    if (index === pageIndex) dot.classList.add('active');
    else dot.classList.remove('active');
  });
  
  // Hide all sub-pages
  document.querySelectorAll('.onboarding-subpage').forEach(el => el.classList.add('hidden'));
  
  // Show active page
  const pageEl = document.getElementById(`onboarding-step-${pageIndex}`);
  if (pageEl) pageEl.classList.remove('hidden');
};

const nextOnboardingPage = () => {
  if (state.activeOnboardingPage < 7) {
    setOnboardingPage(state.activeOnboardingPage + 1);
    if (state.activeOnboardingPage === 7) {
      triggerAIProfileGeneration();
    }
  }
};

const prevOnboardingPage = () => {
  if (state.activeOnboardingPage > 0) {
    setOnboardingPage(state.activeOnboardingPage - 1);
  }
};

// AI Profile Generation Simulation
const triggerAIProfileGeneration = () => {
  setTimeout(() => {
    document.getElementById('ai-gen-step-1').innerHTML = '<i class="fas fa-check-circle" style="color: var(--success)"></i> Verileriniz analiz edildi.';
    playSound('beep');
  }, 1000);
  
  setTimeout(() => {
    document.getElementById('ai-gen-step-2').innerHTML = '<i class="fas fa-check-circle" style="color: var(--success)"></i> Günlük kalori ihtiyacı hesaplandı.';
    playSound('beep');
  }, 2000);
  
  setTimeout(() => {
    document.getElementById('ai-gen-step-3').innerHTML = '<i class="fas fa-check-circle" style="color: var(--success)"></i> Protein, yağ ve karbonhidrat dengelendi.';
    playSound('beep');
  }, 3000);
  
  setTimeout(() => {
    document.getElementById('ai-gen-step-4').innerHTML = '<i class="fas fa-check-circle" style="color: var(--success)"></i> Antrenman ve dinlenme planı oluşturuldu.';
    playSound('success');
    
    // Complete AI calculations
    const o = state.onboardingData;
    const bmr = calculateBMR(o.weight, o.height, o.age, o.gender);
    const tdee = calculateTDEE(bmr, o.activityLevel);
    
    state.user.caloriesGoal = tdee;
    state.user.height = o.height;
    state.user.weight = o.weight;
    state.user.age = o.age;
    state.user.gender = o.gender;
    state.user.targetWeight = o.targetWeight;
    
    // Adjust goals based on targets
    if (o.goals.includes('Kas Kazan')) {
      state.user.caloriesGoal = Math.round(tdee + 300);
      state.user.macrosGoal = { protein: Math.round(state.user.weight * 2), fat: 75, carbs: Math.round((state.user.caloriesGoal - (state.user.weight * 8 + 675)) / 4) };
    } else {
      state.user.caloriesGoal = Math.round(tdee - 400);
      state.user.macrosGoal = { protein: Math.round(state.user.weight * 1.8), fat: 60, carbs: Math.round((state.user.caloriesGoal - (state.user.weight * 7.2 + 540)) / 4) };
    }
    
    // Setup fields
    document.getElementById('result-calories').textContent = state.user.caloriesGoal;
    document.getElementById('result-protein').textContent = state.user.macrosGoal.protein + 'g';
    document.getElementById('result-carbs').textContent = state.user.macrosGoal.carbs + 'g';
    document.getElementById('result-fat').textContent = state.user.macrosGoal.fat + 'g';
    
    document.getElementById('ai-profile-results-card').classList.remove('hidden');
    document.getElementById('ai-profile-loading-card').classList.add('hidden');
    
    triggerConfetti();
  }, 4200);
};

// Simple Canvas Confetti Particle System
const triggerConfetti = () => {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = 390;
  canvas.height = 800;
  
  let particles = [];
  const colors = ['#C8FF2E', '#00FF95', '#FFB800', '#FF4D4D', '#00E1FF'];
  
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * canvas.height,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    });
  }
  
  let animationFrameId;
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;
    
    particles.forEach((p, index) => {
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
      p.x += Math.sin(p.tiltAngle);
      p.tilt = Math.sin(p.tiltAngle - index / 3) * 15;
      
      if (p.y < canvas.height) active = true;
      
      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();
    });
    
    if (active) {
      animationFrameId = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };
  draw();
};

// HOME SCREEN MODULE RENDERING
const renderHomeCharts = () => {
  // Update Profile parameters inside home screen HTML
  document.getElementById('home-greeting-name').textContent = state.user.name.split(' ')[0];
  
  // Render Gauge Recovery Score using simple HTML canvas
  const canvas = document.getElementById('recovery-gauge-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const x = canvas.width / 2;
    const y = canvas.height / 2;
    const radius = 40;
    
    // Background track arc
    ctx.beginPath();
    ctx.arc(x, y, radius, 0.75 * Math.PI, 2.25 * Math.PI);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#222';
    ctx.stroke();
    
    // Filled progress arc
    ctx.beginPath();
    const scoreFrac = state.user.recoveryScore / 100;
    const endAngle = 0.75 * Math.PI + (1.5 * Math.PI * scoreFrac);
    ctx.arc(x, y, radius, 0.75 * Math.PI, endAngle);
    ctx.lineWidth = 7;
    
    let color = 'var(--error)';
    if (state.user.recoveryScore >= 66) color = 'var(--success)';
    else if (state.user.recoveryScore >= 33) color = 'var(--warning)';
    ctx.strokeStyle = color;
    ctx.stroke();
    
    document.getElementById('home-recovery-val').textContent = `%${state.user.recoveryScore}`;
    document.getElementById('home-recovery-val').style.color = color;
  }
  
  // Update other variables on Home screen
  document.getElementById('home-steps-val').textContent = state.user.stepsCurrent.toLocaleString('tr-TR');
  document.getElementById('home-steps-pct').textContent = Math.round((state.user.stepsCurrent / state.user.stepsGoal) * 100) + '%';
  document.getElementById('home-steps-fill').style.width = Math.min((state.user.stepsCurrent / state.user.stepsGoal) * 100, 100) + '%';
  
  document.getElementById('home-calories-val').textContent = state.user.caloriesCurrent;
  document.getElementById('home-calories-pct').textContent = Math.round((state.user.caloriesCurrent / state.user.caloriesGoal) * 100) + '%';
  document.getElementById('home-calories-fill').style.width = Math.min((state.user.caloriesCurrent / state.user.caloriesGoal) * 100, 100) + '%';
  
  document.getElementById('home-water-val').textContent = state.user.waterCurrent.toFixed(2) + 'L';
  document.getElementById('home-water-pct').textContent = Math.round((state.user.waterCurrent / state.user.waterGoal) * 100) + '%';
  document.getElementById('home-water-fill').style.width = Math.min((state.user.waterCurrent / state.user.waterGoal) * 100, 100) + '%';
  
  document.getElementById('home-sleep-val').textContent = state.user.sleepDuration + ' Saat';
  document.getElementById('home-sleep-pct').textContent = state.user.sleepScore + ' Puan';
  document.getElementById('home-sleep-fill').style.width = state.user.sleepScore + '%';
  
  // Render Today's Activity Progress Chart using Chart.js loaded dynamically
  renderWeeklyHomeChart();
};

let homeChartInstance = null;
const renderWeeklyHomeChart = () => {
  const ctx = document.getElementById('home-weekly-chart-canvas');
  if (!ctx) return;
  
  if (homeChartInstance) {
    homeChartInstance.destroy();
  }
  
  if (typeof Chart === 'undefined') return; // Wait if Chart.js is not loaded yet
  
  homeChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
      datasets: [{
        label: 'Kalori',
        data: [1890, 2200, 2450, 1980, state.user.caloriesCurrent, 0, 0],
        backgroundColor: function(context) {
          const index = context.dataIndex;
          return index === 4 ? '#C8FF2E' : 'rgba(200, 255, 46, 0.3)';
        },
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#B8B8B8', font: { family: 'Outfit' } } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#B8B8B8', font: { family: 'Outfit' } } }
      }
    }
  });
};

// WORKOUT MODULE RENDERING
const renderWorkoutList = () => {
  const container = document.getElementById('workout-list-container');
  if (!container) return;
  container.innerHTML = '';
  
  EXERCISE_DATABASE.forEach(ex => {
    const card = document.createElement('div');
    card.className = 'card select-row-card';
    card.innerHTML = `
      <div style="flex: 1">
        <h4 style="margin-bottom: 4px;">${ex.nameTr}</h4>
        <div style="display: flex; gap: 8px; font-size: 11px; color: var(--text-muted);">
          <span><i class="fas fa-dumbbell"></i> ${ex.equipment}</span>
          <span><i class="fas fa-fire"></i> ${ex.difficulty}</span>
        </div>
      </div>
      <button class="glow-btn" style="padding: 8px 12px; font-size: 11px;" onclick="viewExerciseDetail('${ex.id}')">İncele</button>
    `;
    container.appendChild(card);
  });
};

const viewExerciseDetail = (id) => {
  const ex = EXERCISE_DATABASE.find(e => e.id === id);
  if (!ex) return;
  
  // Store active exercise in workout player
  state.workoutPlayer.activeWorkout = ex;
  
  document.getElementById('detail-ex-name').textContent = ex.nameTr;
  document.getElementById('detail-ex-category').innerHTML = `<i class="fas fa-tags"></i> ${ex.category} - ${ex.muscleGroup}`;
  document.getElementById('detail-ex-instructions').innerHTML = ex.instructions.map(i => `<li>${i}</li>`).join('');
  document.getElementById('detail-ex-tips').textContent = ex.tips;
  document.getElementById('detail-ex-errors').textContent = ex.errors;
  
  navigateToScreen('workout_detail');
};

// Live Workout Player Action
const startWorkoutSession = () => {
  const player = state.workoutPlayer;
  const ex = player.activeWorkout;
  
  player.currentExerciseIndex = 0;
  player.currentSet = 1;
  player.elapsedSeconds = 0;
  player.caloriesBurned = 0;
  player.totalVolume = 0;
  player.isPaused = false;
  player.status = 'active';
  
  document.getElementById('player-ex-name').textContent = ex.nameTr;
  document.getElementById('player-set-number').textContent = `Set ${player.currentSet} / 4`;
  document.getElementById('player-calories-val').textContent = player.caloriesBurned;
  document.getElementById('player-timer-text').textContent = "00:00";
  
  // Text-To-Speech introduction
  speakText(`${ex.nameTr} antrenmanına hoş geldin. İlk set için 12 tekrar hazırlığı yap!`);
  
  navigateToScreen('workout_player');
  
  if (player.intervalId) clearInterval(player.intervalId);
  player.intervalId = setInterval(() => {
    if (!player.isPaused) {
      player.elapsedSeconds++;
      
      // Update timer UI
      const mins = Math.floor(player.elapsedSeconds / 60).toString().padStart(2, '0');
      const secs = (player.elapsedSeconds % 60).toString().padStart(2, '0');
      document.getElementById('player-timer-text').textContent = `${mins}:${secs}`;
      
      // Update calories based on MET
      const kCal = ((ex.met * 3.5 * 80) / 200) / 60; // MET formula
      player.caloriesBurned += kCal;
      document.getElementById('player-calories-val').textContent = Math.round(player.caloriesBurned);
      
      // Heart rate simulation
      state.user.heartRate = Math.round(110 + Math.sin(player.elapsedSeconds / 10) * 15 + Math.random() * 5);
      const hrEl = document.getElementById('player-hr-val');
      if (hrEl) hrEl.textContent = state.user.heartRate + ' BPM';
      
      // Live Voice Coach Cues
      if (player.elapsedSeconds === 15) {
        speakText("Harika gidiyorsun Ahmet, göğsünü sıkıştır!");
      }
    }
  }, 1000);
};

const completeActiveSet = () => {
  const player = state.workoutPlayer;
  const ex = player.activeWorkout;
  
  playSound('beep');
  
  if (player.currentSet < 4) {
    // Rest mode
    player.status = 'rest';
    player.currentSet++;
    speakText(`Set tamamlandı. 30 saniye aktif dinlenme başladı. Su içmeyi unutma.`);
    
    // Visual Rest countdown trigger
    document.getElementById('player-set-number').innerHTML = `<span style="color: var(--warning)">Dinlenme</span>`;
    let restSec = 30;
    const originalInterval = player.intervalId;
    clearInterval(player.intervalId);
    
    const restTimer = setInterval(() => {
      restSec--;
      document.getElementById('player-timer-text').textContent = `00:${restSec.toString().padStart(2, '0')}`;
      
      if (restSec <= 5 && restSec > 0) {
        playSound('beep');
        speakText(restSec.toString());
      }
      
      if (restSec <= 0) {
        clearInterval(restTimer);
        player.status = 'active';
        document.getElementById('player-set-number').textContent = `Set ${player.currentSet} / 4`;
        speakText("Sıradaki set, başla!");
        
        // Restart normal timer
        player.intervalId = setInterval(() => {
          player.elapsedSeconds++;
          const mins = Math.floor(player.elapsedSeconds / 60).toString().padStart(2, '0');
          const secs = (player.elapsedSeconds % 60).toString().padStart(2, '0');
          document.getElementById('player-timer-text').textContent = `${mins}:${secs}`;
          player.caloriesBurned += ((ex.met * 3.5 * 80) / 200) / 60;
          document.getElementById('player-calories-val').textContent = Math.round(player.caloriesBurned);
        }, 1000);
      }
    }, 1000);
  } else {
    // Workout session complete
    clearInterval(player.intervalId);
    
    const xpReward = 150;
    state.user.xp += xpReward;
    state.user.caloriesCurrent += Math.round(player.caloriesBurned);
    
    // Check level up
    const nextLevelXp = state.user.level * 1000;
    let didLevelUp = false;
    if (state.user.xp >= nextLevelXp) {
      state.user.level++;
      didLevelUp = true;
    }
    
    speakText(`Antrenman başarıyla tamamlandı! ${xpReward} tecrübe puanı kazandın. Harika iş çıkardın Ahmet!`);
    playSound('success');
    
    // Show success results alert inside player screen
    alert(`Tebrikler! Antrenman Tamamlandı.\n\nSüre: ${Math.floor(player.elapsedSeconds/60)} dk\nYakılan Kalori: ${Math.round(player.caloriesBurned)} kcal\nKazanılan XP: +${xpReward} XP${didLevelUp ? '\n\n🎉 SEVİYE ATLADIN! Yeni Seviye: ' + state.user.level : ''}`);
    
    // Add to social feed
    state.posts.unshift({
      id: "p_" + Date.now(),
      user: state.user.name,
      avatar: "🔥",
      content: `Az önce ${ex.nameTr} antrenmanını tamamladım! ${Math.round(player.caloriesBurned)} kalori yaktım. 💪🔥`,
      likes: 0,
      liked: false,
      comments: 0
    });
    
    // Update admin stats
    state.admin.dailyActive++;
    
    navigateToScreen('main');
    switchTab('home');
  }
};

// AI COACH MODULE & GEMINI CHAT API SIMULATOR
const sendChatMessage = () => {
  const inputEl = document.getElementById('chat-input-text');
  const text = inputEl.value.trim();
  if (!text) return;
  
  inputEl.value = '';
  
  // Add user bubble
  state.chatHistory.push({ role: 'user', content: text, time: getFormattedTime() });
  renderChatBubbles();
  
  // Mocking AI Response using local Gemini-inspired rules based on Turkish inputs
  const lowerText = text.toLowerCase();
  let aiResponse = "Anladım. Hedeflerinize uygun beslenme ve antrenman taktiklerini hazırlıyorum. Başka nasıl yardımcı olabilirim?";
  
  if (lowerText.includes('selam') || lowerText.includes('merhaba')) {
    aiResponse = "Merhaba Ahmet! Bugün kendini nasıl hissediyorsun? Antrenman yapmaya hazır mısın yoksa dinlenme modunda mıyız?";
  } else if (lowerText.includes('bacak') || lowerText.includes('yorgun') || lowerText.includes('ağrı')) {
    aiResponse = "Kas yorgunluğun ve düşük recovery skorun göz önüne alındığında, bugün bacakları zorlamamalıyız. 20 dakikalık hafif bir mobilite ve foam roller seansı kaslarındaki kan akışını hızlandırıp toparlanmanı hızlandıracaktır. Ne dersin?";
  } else if (lowerText.includes('kalori') || lowerText.includes('yemek') || lowerText.includes('diyet')) {
    aiResponse = `Günlük kalori hedefin ${state.user.caloriesGoal} kcal. Şu ana kadar ${state.user.caloriesCurrent} kcal tükettin. Kalan hedefin için akşam yemeğinde somon füme ve kinoa gibi yüksek proteinli ve temiz karbonhidratlı bir öğün harika bir tercih olur.`;
  } else if (lowerText.includes('su') || lowerText.includes('susadım')) {
    aiResponse = `Bugün hedeflenen su miktarının %40'ını tamamlamışsın. Performans kaybı yaşamamak için hemen şimdi büyük bir bardak su (300ml) içmeni öneririm!`;
  }
  
  // AI Typing simulation
  const messagesContainer = document.getElementById('chat-messages-container');
  const typingEl = document.createElement('div');
  typingEl.className = 'chat-bubble assistant';
  typingEl.id = 'ai-typing-bubble';
  typingEl.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i> Apex AI düşünüyor...`;
  messagesContainer.appendChild(typingEl);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  
  setTimeout(() => {
    const bubble = document.getElementById('ai-typing-bubble');
    if (bubble) bubble.remove();
    
    state.chatHistory.push({ role: 'assistant', content: aiResponse, time: getFormattedTime() });
    renderChatBubbles();
    
    // Voice output support if user toggles speech mode
    if (state.isVoiceMode) {
      speakText(aiResponse);
    }
  }, 1200);
};

const renderChatBubbles = () => {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;
  container.innerHTML = '';
  
  state.chatHistory.forEach(msg => {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${msg.role}`;
    bubble.innerHTML = `
      <div>${msg.content}</div>
      <div style="font-size: 9px; opacity: 0.6; text-align: right; margin-top: 4px;">${msg.time}</div>
    `;
    
    // If assistant, add voice option
    if (msg.role === 'assistant') {
      const voiceBtn = document.createElement('div');
      voiceBtn.className = 'voice-coach-indicator';
      voiceBtn.innerHTML = `<i class="fas fa-volume-up"></i> Dinle`;
      voiceBtn.onclick = () => speakText(msg.content);
      bubble.appendChild(voiceBtn);
    }
    
    container.appendChild(bubble);
  });
  
  container.scrollTop = container.scrollHeight;
};

const toggleVoiceMode = () => {
  state.isVoiceMode = !state.isVoiceMode;
  const micBtn = document.getElementById('chat-voice-toggle');
  if (micBtn) {
    if (state.isVoiceMode) {
      micBtn.style.color = 'var(--error)';
      micBtn.style.boxShadow = '0 0 10px rgba(255, 77, 77, 0.4)';
      speakText("Sesli yönlendirme aktif hale getirildi.");
    } else {
      micBtn.style.color = '';
      micBtn.style.boxShadow = '';
    }
  }
};

// NUTRITION LOGGING & MEAL RECOGNITION
const renderNutritionTab = () => {
  document.getElementById('nut-calories-target').textContent = state.user.caloriesGoal;
  document.getElementById('nut-calories-current').textContent = state.user.caloriesCurrent;
  document.getElementById('nut-calories-remaining').textContent = state.user.caloriesGoal - state.user.caloriesCurrent;
  
  // Progress indicators
  document.getElementById('nut-prot-val').textContent = `${state.user.macrosCurrent.protein}g / ${state.user.macrosGoal.protein}g`;
  document.getElementById('nut-prot-fill').style.width = Math.min((state.user.macrosCurrent.protein / state.user.macrosGoal.protein) * 100, 100) + '%';
  
  document.getElementById('nut-carb-val').textContent = `${state.user.macrosCurrent.carbs}g / ${state.user.macrosGoal.carbs}g`;
  document.getElementById('nut-carb-fill').style.width = Math.min((state.user.macrosCurrent.carbs / state.user.macrosGoal.carbs) * 100, 100) + '%';
  
  document.getElementById('nut-fat-val').textContent = `${state.user.macrosCurrent.fat}g / ${state.user.macrosGoal.fat}g`;
  document.getElementById('nut-fat-fill').style.width = Math.min((state.user.macrosCurrent.fat / state.user.macrosGoal.fat) * 100, 100) + '%';
};

const addWaterIntake = (amount) => {
  state.user.waterCurrent += amount;
  playSound('beep');
  renderHomeCharts();
  renderNutritionTab();
};

// Simulated AI vision camera recognition
const captureFoodPhoto = () => {
  const container = document.getElementById('camera-scan-loading');
  container.classList.remove('hidden');
  
  // Simulating Gemini Vision API request
  setTimeout(() => {
    container.classList.add('hidden');
    
    // Detected output
    state.detectedFoods = {
      name: "Tavuklu Izgara Salata & Zeytinyağı",
      calories: 420,
      protein: 38,
      carbs: 12,
      fat: 24
    };
    
    const resultCard = document.getElementById('food-scan-result-card');
    resultCard.classList.remove('hidden');
    document.getElementById('detected-food-name').textContent = state.detectedFoods.name;
    document.getElementById('detected-food-cal').textContent = `${state.detectedFoods.calories} kcal`;
    document.getElementById('detected-food-macros').textContent = `P: ${state.detectedFoods.protein}g | K: ${state.detectedFoods.carbs}g | Y: ${state.detectedFoods.fat}g`;
    
    speakText("Yemek analiz edildi. Izgara tavuk salatası tespit edildi. Toplam 420 kalori.");
  }, 2000);
};

const approveFoodScan = () => {
  if (!state.detectedFoods) return;
  
  state.user.caloriesCurrent += state.detectedFoods.calories;
  state.user.macrosCurrent.protein += state.detectedFoods.protein;
  state.user.macrosCurrent.carbs += state.detectedFoods.carbs;
  state.user.macrosCurrent.fat += state.detectedFoods.fat;
  
  state.user.xp += 50;
  
  playSound('success');
  alert("Öğün günlüğünüze başarıyla eklendi! +50 XP");
  
  state.detectedFoods = null;
  document.getElementById('food-scan-result-card').classList.add('hidden');
  
  renderNutritionTab();
  renderHomeCharts();
  switchTab('nutrition');
};

// PROGRESS GRAPHS MODULE
let progressChartInstance = null;
const renderProgressCharts = () => {
  const ctx = document.getElementById('progress-history-canvas');
  if (!ctx) return;
  
  if (progressChartInstance) {
    progressChartInstance.destroy();
  }
  
  if (typeof Chart === 'undefined') return;
  
  progressChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['1 Hafta Önce', '2 Hafta Önce', '3 Hafta Önce', '4 Hafta Önce', 'Bu Hafta'],
      datasets: [{
        label: 'Ağırlık (kg)',
        data: [84.2, 83.5, 82.9, 82.3, state.user.weight],
        borderColor: '#C8FF2E',
        backgroundColor: 'rgba(200, 255, 46, 0.05)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#B8B8B8', font: { family: 'Outfit' } } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#B8B8B8', font: { family: 'Outfit' } } }
      }
    }
  });
  
  // Render user metrics values
  document.getElementById('prog-bmi').textContent = (state.user.weight / ((state.user.height/100)**2)).toFixed(1);
  document.getElementById('prog-fat').textContent = `%${state.user.fatRatio}`;
  document.getElementById('prog-muscle').textContent = `%${state.user.muscleRatio}`;
  
  // Render Badges
  const badgesGrid = document.getElementById('progress-badges-container');
  if (badgesGrid) {
    badgesGrid.innerHTML = '';
    state.user.badges.forEach(b => {
      const item = document.createElement('div');
      item.className = 'badge-item';
      item.innerHTML = `
        <div class="badge-icon">🏆</div>
        <div class="badge-name">${b}</div>
      `;
      badgesGrid.appendChild(item);
    });
  }
};

// COMMUNITY TAB
const renderCommunityTab = () => {
  const container = document.getElementById('community-feed-container');
  if (!container) return;
  container.innerHTML = '';
  
  state.posts.forEach(post => {
    const card = document.createElement('div');
    card.className = 'card post-card';
    card.innerHTML = `
      <div class="post-header">
        <div class="post-user">
          <div class="post-avatar">${post.avatar}</div>
          <div>
            <div style="font-size: 13px; font-weight: 600;">${post.user}</div>
            <div style="font-size: 9px; color: var(--text-muted);">Aktif</div>
          </div>
        </div>
        <div style="font-size: 11px; color: var(--text-muted);"><i class="far fa-clock"></i> Şimdi</div>
      </div>
      <div class="post-body">${post.content}</div>
      <div class="post-actions">
        <div class="post-action" onclick="likePost('${post.id}')" style="color: ${post.liked ? 'var(--primary)' : ''}">
          <i class="${post.liked ? 'fas' : 'far'} fa-heart"></i> ${post.likes}
        </div>
        <div class="post-action">
          <i class="far fa-comment"></i> ${post.comments} Yorum
        </div>
      </div>
    `;
    container.appendChild(card);
  });
  
  // Render leaderboard
  const lbContainer = document.getElementById('community-leaderboard');
  if (lbContainer) {
    lbContainer.innerHTML = '';
    LEADERBOARD_DATABASE.forEach(user => {
      const row = document.createElement('div');
      row.className = 'select-row-card';
      row.style.padding = '8px 12px';
      row.style.marginBottom = '6px';
      row.innerHTML = `
        <div style="width: 24px; font-weight: bold; color: var(--primary);">#${user.rank}</div>
        <div class="post-avatar" style="width: 26px; height: 26px; font-size: 12px;">${user.avatar}</div>
        <div style="flex: 1; font-size: 12px; font-weight: 600;">${user.name}</div>
        <div style="font-size: 10px; color: var(--text-muted);">Seviye ${user.level}</div>
      `;
      lbContainer.appendChild(row);
    });
  }
};

const likePost = (id) => {
  const post = state.posts.find(p => p.id === id);
  if (!post) return;
  
  if (post.liked) {
    post.liked = false;
    post.likes--;
  } else {
    post.liked = true;
    post.likes++;
    playSound('beep');
  }
  
  renderCommunityTab();
};

const createNewPost = () => {
  const input = document.getElementById('community-post-text');
  const text = input.value.trim();
  if (!text) return;
  
  state.posts.unshift({
    id: "p_" + Date.now(),
    user: state.user.name,
    avatar: "🔥",
    content: text,
    likes: 0,
    liked: false,
    comments: 0
  });
  
  input.value = '';
  renderCommunityTab();
};

// ADMIN PANEL HOOKS
const updateAdminStats = () => {
  document.getElementById('adm-users').textContent = state.admin.totalUsers.toLocaleString('tr-TR');
  document.getElementById('adm-premium').textContent = state.admin.premiumSubs.toLocaleString('tr-TR');
  document.getElementById('adm-active').textContent = state.admin.dailyActive.toLocaleString('tr-TR');
  document.getElementById('adm-revenue').textContent = `$${state.admin.monthlyRevenue.toLocaleString('tr-TR')}`;
};

const triggerPushNotification = () => {
  const title = document.getElementById('push-title-input').value || state.admin.pushTitle;
  const msg = document.getElementById('push-msg-input').value || state.admin.pushMessage;
  
  playSound('achievement');
  
  // Render mock Android notification at top of screen
  const notifEl = document.createElement('div');
  notifEl.style.position = 'absolute';
  notifEl.style.top = '12px';
  notifEl.style.left = '12px';
  notifEl.style.width = 'calc(100% - 24px)';
  notifEl.style.backgroundColor = 'rgba(17, 17, 17, 0.95)';
  notifEl.style.border = '1px solid rgba(200, 255, 46, 0.2)';
  notifEl.style.borderRadius = '16px';
  notifEl.style.padding = '12px 16px';
  notifEl.style.zIndex = '9999';
  notifEl.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
  notifEl.style.display = 'flex';
  notifEl.style.gap = '12px';
  notifEl.style.alignItems = 'center';
  notifEl.style.animation = 'fadeUpIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  
  notifEl.innerHTML = `
    <div style="background-color: rgba(200, 255, 46, 0.1); border-radius: 8px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; color: var(--primary);">
      <i class="fas fa-heartbeat"></i>
    </div>
    <div style="flex: 1">
      <div style="font-size: 12px; font-weight: bold; color: #fff;">${title}</div>
      <div style="font-size: 10px; color: var(--text-muted); margin-top: 2px;">${msg}</div>
    </div>
  `;
  
  const screen = document.getElementById('screen-main');
  screen.appendChild(notifEl);
  
  setTimeout(() => {
    notifEl.style.transition = 'opacity 0.4s';
    notifEl.style.opacity = '0';
    setTimeout(() => notifEl.remove(), 400);
  }, 5000);
};

const adminSetPremium = (tier) => {
  state.user.subscriptionTier = tier;
  const badge = document.getElementById('phone-user-tier-badge');
  if (badge) {
    badge.textContent = tier;
    if (tier === 'Pro') {
      badge.style.borderColor = 'var(--primary)';
      badge.style.color = 'var(--primary)';
    } else {
      badge.style.borderColor = '#555';
      badge.style.color = '#B8B8B8';
    }
  }
  
  state.admin.premiumSubs += (tier === 'Pro' ? 1 : -1);
  updateAdminStats();
};

const adminAddXP = (amount) => {
  state.user.xp += parseInt(amount);
  
  const nextLevelXp = state.user.level * 1000;
  if (state.user.xp >= nextLevelXp) {
    state.user.level++;
    playSound('success');
  } else {
    playSound('beep');
  }
  
  document.getElementById('profile-xp-val').textContent = `${state.user.xp} XP`;
  document.getElementById('profile-level-val').textContent = `Seviye ${state.user.level}`;
  
  renderHomeCharts();
};

// UTILS
const getFormattedTime = () => {
  const now = new Date();
  return now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
};

// Bootstrap Event Listeners and Init
window.onload = () => {
  updateAdminStats();
  
  // Auto-redirect from Splash to Welcome onboarding after 2.5s
  setTimeout(() => {
    navigateToScreen('welcome');
  }, 2500);
};
