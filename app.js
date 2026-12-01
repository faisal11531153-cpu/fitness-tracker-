lucide.createIcons();

let calories = 1130;
let steps = 9530;
let timerSeconds = 0;
let timerInterval = null;
let currentSession = { title: '', trainer: '', type: '' };

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('-translate-x-full');
}

function switchTab(tab) {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    if (btn.dataset.tab === tab) {
      btn.className = 'nav-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-[#6E44FF] text-white shadow-md shadow-purple-200/80 transition-all';
    } else {
      btn.className = 'nav-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all';
    }
  });

  const dashboardView = document.getElementById('view-dashboard');
  const secondaryView = document.getElementById('view-secondary');

  if (tab === 'dashboard') {
    dashboardView.classList.remove('hidden');
    secondaryView.classList.add('hidden');
  } else {
    dashboardView.classList.add('hidden');
    secondaryView.classList.remove('hidden');
    renderSecondaryTab(tab);
  }

  if (window.innerWidth < 1024) {
    document.getElementById('sidebar').classList.add('-translate-x-full');
  }
}

function renderSecondaryTab(tab) {
  const titleEl = document.getElementById('secondary-title');
  const subEl = document.getElementById('secondary-subtitle');
  const contentEl = document.getElementById('secondary-content');

  const views = {
    workouts: {
      title: 'All Workouts Library',
      sub: 'Choose any program to begin tracking your session.',
      html: `
        <div class="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <span class="text-[10px] font-bold text-[#6E44FF] uppercase">Strength • 45 Mins</span>
            <h4 class="font-bold text-slate-900 mt-1">Full Body Hypertrophy</h4>
            <p class="text-xs text-slate-500">Trainer: Marcus Lee</p>
          </div>
          <button onclick="openWorkoutModal('Full Body Hypertrophy', 'Marcus Lee', 'STRENGTH')" class="px-4 py-2 rounded-xl bg-[#6E44FF] text-white text-xs font-semibold">Start</button>
        </div>
        <div class="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <span class="text-[10px] font-bold text-rose-500 uppercase">Cardio • 30 Mins</span>
            <h4 class="font-bold text-slate-900 mt-1">HIIT Treadmill Burn</h4>
            <p class="text-xs text-slate-500">Trainer: Sarah Kim</p>
          </div>
          <button onclick="openWorkoutModal('HIIT Treadmill Burn', 'Sarah Kim', 'CARDIO')" class="px-4 py-2 rounded-xl bg-[#6E44FF] text-white text-xs font-semibold">Start</button>
        </div>
      `
    },
    nutrition: {
      title: 'Daily Nutrition & Macros',
      sub: 'Track your daily calorie intake and protein goals.',
      html: `
        <div class="p-5 rounded-2xl border border-slate-100 bg-emerald-50/40">
          <p class="text-xs text-slate-500">Daily Calorie Target</p>
          <p class="text-2xl font-bold text-slate-900 mt-1">1,850 / 2,200 kcal</p>
          <div class="w-full bg-slate-200 h-2 rounded-full mt-3 overflow-hidden">
            <div class="bg-emerald-500 h-full w-[84%]"></div>
          </div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-100 bg-purple-50/40">
          <p class="text-xs text-slate-500">Protein Intake</p>
          <p class="text-2xl font-bold text-slate-900 mt-1">142g / 160g</p>
          <div class="w-full bg-slate-200 h-2 rounded-full mt-3 overflow-hidden">
            <div class="bg-[#6E44FF] h-full w-[88%]"></div>
          </div>
        </div>
      `
    },
    progress: {
      title: 'Weekly Activity Progress',
      sub: 'Your consistency over the last 7 days.',
      html: `
        <div class="col-span-full p-6 rounded-2xl border border-slate-100 bg-slate-50/50">
          <div class="flex items-end justify-between h-40 gap-3 pt-6">
            ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
              const heights = [65, 80, 50, 95, 75, 90, 85];
              return `
                <div class="flex-1 flex flex-col items-center gap-2">
                  <div class="w-full max-w-[36px] bg-[#6E44FF] rounded-t-xl transition-all" style="height: ${heights[i]}%"></div>
                  <span class="text-xs font-medium text-slate-500">${day}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `
    },
    community: {
      title: 'Fitness Community & Buddies',
      sub: 'Stay motivated with your training partners.',
      html: `
        <div class="p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-sm">Weekend 10K Step Challenge</h4>
            <p class="text-xs text-slate-500 mt-1">Ali & Sarah khan joined</p>
          </div>
          <button onclick="showToast('Joined Weekend 10K Challenge!')" class="px-4 py-2 rounded-xl bg-[#6E44FF] text-white text-xs font-semibold">Join</button>
        </div>
      `
    }
  };

  titleEl.textContent = views[tab].title;
  subEl.textContent = views[tab].sub;
  contentEl.innerHTML = views[tab].html;
}

function logQuickStat(type) {
  if (type === 'calories') {
    calories += 100;
    document.getElementById('stat-calories').textContent = `${calories} cal`;
    showToast('+100 calories added!');
  } else if (type === 'steps') {
    steps += 500;
    document.getElementById('stat-steps').textContent = steps;
    showToast('+500 steps logged!');
  }
}

function measureHeartRate() {
  const bpm = Math.floor(Math.random() * (84 - 66 + 1)) + 66;
  document.getElementById('stat-bpm').textContent = `${bpm} bpm`;
  showToast(`Heart rate updated: ${bpm} bpm`);
}

function filterByCategory(category) {
  document.querySelectorAll('.category-pill').forEach(pill => {
    if (pill.textContent.toUpperCase() === category) {
      pill.className = 'category-pill active px-3 py-1 rounded-full text-xs font-semibold bg-[#6E44FF] text-white transition-colors';
    } else {
      pill.className = 'category-pill px-3 py-1 rounded-full text-xs font-semibold bg-white text-slate-600 hover:bg-slate-100 transition-colors';
    }
  });

  document.querySelectorAll('.workout-card').forEach(card => {
    const matchesCat = category === 'ALL' || card.dataset.category === category;
    card.style.display = matchesCat ? 'block' : 'none';
  });
}

function filterWorkouts() {
  const query = document.getElementById('search-input').value.toLowerCase();
  document.querySelectorAll('.workout-card').forEach(card => {
    const title = card.dataset.title.toLowerCase();
    const cat = card.dataset.category.toLowerCase();
    card.style.display = (title.includes(query) || cat.includes(query)) ? 'block' : 'none';
  });
}

function toggleLike(btn) {
  btn.classList.toggle('text-rose-500');
  btn.classList.toggle('text-slate-400');
  const icon = btn.querySelector('svg');
  if (icon) {
    if (btn.classList.contains('text-rose-500')) {
      icon.setAttribute('fill', 'currentColor');
      showToast('Saved to favorite workouts');
    } else {
      icon.removeAttribute('fill');
    }
  }
}

function openWorkoutModal(title, trainer, type) {
  currentSession = { title, trainer, type };
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-trainer').textContent = `Trainer: ${trainer}`;
  document.getElementById('modal-badge').textContent = type;

  resetTimer();
  document.getElementById('workout-modal').classList.remove('hidden');
  toggleTimer();
}

function closeWorkoutModal() {
  clearInterval(timerInterval);
  timerInterval = null;
  document.getElementById('workout-modal').classList.add('hidden');
}

function toggleTimer() {
  const btn = document.getElementById('timer-toggle-btn');
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    btn.textContent = 'Resume Timer';
  } else {
    btn.textContent = 'Pause Timer';
    timerInterval = setInterval(() => {
      timerSeconds++;
      const mins = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
      const secs = String(timerSeconds % 60).padStart(2, '0');
      document.getElementById('timer-display').textContent = `${mins}:${secs}`;
      document.getElementById('modal-cal-est').textContent = Math.max(1, Math.round(timerSeconds * 0.25));
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 0;
  document.getElementById('timer-display').textContent = '00:00';
  document.getElementById('modal-cal-est').textContent = '0';
  document.getElementById('timer-toggle-btn').textContent = 'Start Timer';
}

function completeWorkout() {
  const burned = Math.max(45, Math.round(timerSeconds * 0.25));
  calories += burned;
  document.getElementById('stat-calories').textContent = `${calories} cal`;

  const tbody = document.getElementById('workout-history-body');
  const today = new Date().toLocaleDateString('en-GB');
  const row = document.createElement('tr');
  row.className = 'hover:bg-slate-50/70 transition-colors bg-purple-50/30';
  row.innerHTML = `
    <td class="py-3.5 pl-2">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-[#6E44FF] text-white flex items-center justify-center font-bold text-xs">
          ${currentSession.trainer.charAt(0)}
        </div>
        <div>
          <p class="font-semibold text-slate-800 text-xs">${currentSession.trainer}</p>
          <p class="text-[11px] text-slate-400">${today}</p>
        </div>
      </div>
    </td>
    <td class="py-3.5">
      <span class="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-[#6E44FF]">${currentSession.type}</span>
    </td>
    <td class="py-3.5 text-xs font-medium text-slate-700">${currentSession.title}</td>
    <td class="py-3.5 text-right pr-2">
      <span class="text-[11px] font-semibold text-emerald-600">+${burned} kcal</span>
    </td>
  `;
  tbody.prepend(row);

  closeWorkoutModal();
  showToast(`Workout logged! +${burned} kcal burned.`);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = message;
  toast.classList.remove('translate-y-20', 'opacity-0');
  setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 2800);
}