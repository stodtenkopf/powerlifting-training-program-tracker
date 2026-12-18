function showTab(t) {
  const w = t === 'workout';
  document.getElementById('tabWorkout').style.display = w ? 'block' : 'none';
  document.getElementById('tabInfo').style.display = w ? 'none' : 'block';
  document.getElementById('tabWorkoutNav').className = `nav-tab ${w ? 'active' : ''}`;
  document.getElementById('tabInfoNav').className = `nav-tab ${w ? '' : 'active'}`;
}

function roundWeight(w) { return Math.round(w / 2.5) * 2.5; }

function getTM(l) {
  const s = parseFloat(document.getElementById('squatPR').value) || 0;
  const b = parseFloat(document.getElementById('benchPR').value) || 0;
  const d = parseFloat(document.getElementById('deadliftPR').value) || 0;
  if (l === 'squat') return s * 0.90;
  if (l === 'bench') return b * 0.95;
  if (l === 'deadlift') return d * 0.90;
  return 0;
}

const weekSchedules = {
  1: {
    1: [{ n: "Warmup: 50m Sled Walk, Band Passthrus, Birddogs", l: "none", s: ["1"] }, { n: "Squats", l: "squat", s: ["6@75%", "6@75%", "6@75%", "1MR@75%"] }, { n: "Bench Press", l: "bench", s: ["5@65%", "5@65%", "5@65%", "5@65%"] }, { n: "RDL", l: "none", s: ["8", "6", "6", "6"] }, { n: "Leg Extensions", l: "none", s: ["75 reps total"] }],
    2: [{ n: "Warmup: 500m Row & Behind Neck Lat Pulldown", l: "none", s: ["1"] }, { n: "Bench Press", l: "bench", s: ["4-8@80%", "4-8@80%", "4-8@80%"] }, { n: "Farmer Carry", l: "none", s: ["50m", "50m", "50m", "50m"] }, { n: "Pendlay Rows", l: "none", s: ["10", "8", "8", "6"] }, { n: "3-Way Ab Wheel", l: "none", s: ["4x5ea"] }],
    3: [{ n: "Warmup: 3min Bike, Squat to Stand, Band Walks", l: "none", s: ["1"] }, { n: "High Bar Squats", l: "squat", s: ["4@70%", "4@70%", "4@70%", "4@70%", "4@70%"] }, { n: "Deadlift", l: "deadlift", s: ["8@65%", "5@75%", "5@75%", "5@75%", "5@75%"] }, { n: "Rope Triceps", l: "none", s: ["4x12"] }],
    4: [{ n: "Warmup: GHR, HR Pushups, Band Pull Aparts", l: "none", s: ["1"] }, { n: "Long Pause Bench Press", l: "bench", s: ["4@70%", "4@70%", "4@70%", "1MR@70%"] }, { n: "Heavy Lat Pulldowns", l: "none", s: ["8-15", "8-15", "8-15", "8-15"] }]
  },
  2: {
    1: [{ n: "Warmup: 50m Sled Walk & Birddogs", l: "none", s: ["1"] }, { n: "Squats", l: "squat", s: ["6-8@80%", "6-8@80%", "6-8@80%"] }, { n: "DB Bench Press", l: "none", s: ["8", "8", "8", "8"] }, { n: "RDL", l: "none", s: ["8", "6", "6", "6"] }],
    2: [{ n: "Warmup: 500m Row", l: "none", s: ["1"] }, { n: "Bench Press", l: "bench", s: ["4+@85%", "4+@85%", "4+@85%"] }, { n: "Farmer Carry", l: "none", s: ["50m", "50m", "50m", "50m"] }],
    3: [{ n: "Warmup: 3min Bike", l: "none", s: ["1"] }, { n: "High Bar Squats", l: "squat", s: ["3@75%", "3@75%", "3@75%", "3@75%", "3@75%"] }, { n: "Deadlift", l: "deadlift", s: ["4@80%", "4@80%", "4@80%", "4@80%", "4@80%"] }],
    4: [{ n: "Warmup: GHR & Pushups", l: "none", s: ["1"] }, { n: "Long Pause Bench Press", l: "bench", s: ["5@75%", "3@80%", "3@80%", "3@80%"] }]
  },
  7: {
    1: [{ n: "Warmup: 3min Bike", l: "none", s: ["1"] }, { n: "Squat (Peak)", l: "squat", s: ["1@95%", "1@100%", "1@105%", "1@110%"] }, { n: "Deadlift", l: "deadlift", s: ["3@80%", "3@80%", "3@80%"] }],
    2: [{ n: "Warmup: 500m Row", l: "none", s: ["1"] }, { n: "Bench Press (Peak)", l: "bench", s: ["1@95%", "1@100%", "1@105%", "3@80%", "3@80%"] }],
    3: [{ n: "Warmup: 3min Bike", l: "none", s: ["1"] }, { n: "Competition Deadlift", l: "deadlift", s: ["1@95%", "1@100%", "1@105%", "1@110%"] }],
    4: []
  },
  8: {
    1: [{ n: "Warmup: Bike 3 min", l: "none", s: ["1"] }, { n: "Squat (Taper)", l: "squat", s: ["2@65%", "2@65%", "2@65%", "2@65%", "2@65%"] }, { n: "Bench Press", l: "bench", s: ["1@95%", "1@100%", "1@105%"] }, { n: "Deadlift", l: "deadlift", s: ["2@75%", "2@75%", "2@75%", "3@60%", "3@60%"] }],
    2: [{ n: "Warmup: 500m Row", l: "none", s: ["1"] }, { n: "Squat (Opener)", l: "squat", s: ["1", "1", "1"] }, { n: "Bench (Opener)", l: "bench", s: ["1", "1", "1"] }, { n: "Deadlift (Opener)", l: "deadlift", s: ["1", "1", "1"] }],
    3: [{ n: "Warmup: Bike 3 min", l: "none", s: ["1"] }, { n: "Squat", l: "squat", s: ["3@50%", "3@50%", "3@50%"] }, { n: "Bench Press", l: "bench", s: ["3@50%", "3@50%", "3@50%"] }],
    4: []
  }
};

function getWorkoutData(wk, dy) {
  const w = parseInt(wk), d = parseInt(dy);
  const weekObj = weekSchedules[w] || weekSchedules[1];
  return weekObj[d] || [];
}

function renderWorkout() {
  const week = document.getElementById('weekSelect').value;
  const day = document.getElementById('daySelect').value;
  const container = document.getElementById('workoutContainer');
  container.innerHTML = '';
  const exercises = getWorkoutData(week, day);

  if (exercises.length === 0) {
    container.innerHTML = '<div class="card"><p style="text-align:center; color:var(--text-muted);">Rest Day / Off</p></div>';
    return;
  }

  exercises.forEach((ex, exIdx) => {
    const tm = getTM(ex.l);
    const card = document.createElement('div');
    card.className = 'card exercise-card';
    let rows = '';

    ex.s.forEach((setStr, sIdx) => {
      let pctMatches = setStr.match(/@(\d+)%/);
      let pct = pctMatches ? parseFloat(pctMatches[1]) / 100 : null;
      let tgt = (ex.l !== 'none' && pct) ? `${roundWeight(tm * pct)} lbs` : '—';

      const k = `w${week}_d${day}_e${exIdx}_s${sIdx}`;
      const wVal = localStorage.getItem(k + '_wt') || ((ex.l !== 'none' && pct) ? roundWeight(tm * pct) : '');
      const rVal = localStorage.getItem(k + '_reps') || setStr;
      const rpeVal = localStorage.getItem(k + '_rpe') || '';
      const chk = localStorage.getItem(k + '_check') === 'true' ? 'checked' : '';

      rows += `<tr>
        <td class="target-text">${tgt}</td>
        <td><input type="number" class="set-input" value="${wVal}" placeholder="lbs" onchange="saveData('${k}_wt', this.value)"></td>
        <td><input type="text" class="set-input" value="${rVal}" placeholder="reps" onchange="saveData('${k}_reps', this.value)"></td>
        <td><input type="number" step="0.5" class="set-input" value="${rpeVal}" placeholder="RPE" onchange="saveData('${k}_rpe', this.value)"></td>
        <td><input type="checkbox" class="set-checkbox" ${chk} onchange="saveData('${k}_check', this.checked)"></td>
      </tr>`;
    });

    const noteKey = `w${week}_d${day}_e${exIdx}_note`;
    const savedNote = localStorage.getItem(noteKey) || '';
    card.innerHTML = `<div class="exercise-title">${ex.n}</div>
      <table class="set-table">
        <thead><tr><th>Target</th><th>Weight</th><th>Reps</th><th>RPE</th><th>Done</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <textarea class="notes-area" placeholder="Exercise notes..." onchange="saveData('${noteKey}', this.value)">${savedNote}</textarea>`;
    container.appendChild(card);
  });
}

function saveData(k, v) { localStorage.setItem(k, v); }

function updateWeights() {
  saveData('squatPR', document.getElementById('squatPR').value);
  saveData('benchPR', document.getElementById('benchPR').value);
  saveData('deadliftPR', document.getElementById('deadliftPR').value);
  renderWorkout();
}

function loadSavedPRs() {
  if (localStorage.getItem('squatPR')) document.getElementById('squatPR').value = localStorage.getItem('squatPR');
  if (localStorage.getItem('benchPR')) document.getElementById('benchPR').value = localStorage.getItem('benchPR');
  if (localStorage.getItem('deadliftPR')) document.getElementById('deadliftPR').value = localStorage.getItem('deadliftPR');
}

// Structured JSON Backup Export
function exportBackup() {
  const rawData = {};
  const workoutLog = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);
    rawData[key] = value;

    const match = key.match(/^w(\d+)_d(\d+)_e(\d+)_s(\d+)_(check|wt|reps|rpe)$/);
    if (match) {
      const [_, week, day, exIdx, setIdx, field] = match;
      const exData = getWorkoutData(week, day)[exIdx];

      if (exData) {
        let entry = workoutLog.find(
          item => item.week == week && item.day == day && item.exercise == exData.n && item.set == parseInt(setIdx) + 1
        );

        if (!entry) {
          entry = {
            week: parseInt(week),
            day: parseInt(day),
            exercise: exData.n,
            set: parseInt(setIdx) + 1,
            completed: false,
            actualWeight: "",
            reps: "",
            rpe: ""
          };
          workoutLog.push(entry);
        }

        if (field === 'check') entry.completed = value === 'true';
        if (field === 'wt') entry.actualWeight = value;
        if (field === 'reps') entry.reps = value;
        if (field === 'rpe') entry.rpe = value;
      }
    }
  }

  const exportPayload = {
    exportDate: new Date().toISOString(),
    userPRs: {
      squat: localStorage.getItem('squatPR') || '195',
      bench: localStorage.getItem('benchPR') || '105',
      deadlift: localStorage.getItem('deadliftPR') || '225'
    },
    readableLog: workoutLog.sort((a, b) => a.week - b.week || a.day - b.day || a.set - b.set),
    rawState: rawData
  };

  const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `powerlifting_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// Structured CSV Export (for Excel / Google Sheets)
function exportCSV() {
  const rows = [
    ["Week", "Day", "Exercise", "Set", "Target Weight", "Actual Weight", "Reps", "RPE", "Completed", "Notes"]
  ];

  for (let w = 1; w <= 8; w++) {
    for (let d = 1; d <= 4; d++) {
      const exercises = getWorkoutData(w, d);
      exercises.forEach((ex, exIdx) => {
        const tm = getTM(ex.l);
        const noteKey = `w${w}_d${d}_e${exIdx}_note`;
        const noteVal = localStorage.getItem(noteKey) || "";

        ex.s.forEach((setStr, sIdx) => {
          let pctMatches = setStr.match(/@(\d+)%/);
          let pct = pctMatches ? parseFloat(pctMatches[1]) / 100 : null;
          let targetWt = (ex.l !== 'none' && pct) ? `${roundWeight(tm * pct)} lbs` : "—";

          const keyPrefix = `w${w}_d${d}_e${exIdx}_s${sIdx}`;
          const actualWt = localStorage.getItem(keyPrefix + '_wt') || "";
          const repsVal = localStorage.getItem(keyPrefix + '_reps') || setStr;
          const rpeVal = localStorage.getItem(keyPrefix + '_rpe') || "";
          const isDone = localStorage.getItem(keyPrefix + '_check') === 'true' ? "Yes" : "No";

          rows.push([
            w,
            d,
            `"${ex.n.replace(/"/g, '""')}"`,
            sIdx + 1,
            `"${targetWt}"`,
            `"${actualWt}"`,
            `"${repsVal.replace(/"/g, '""')}"`,
            `"${rpeVal}"`,
            `"${isDone}"`,
            `"${noteVal.replace(/"/g, '""')}"`
          ]);
        });
      });
    }
  }

  const csvContent = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `powerlifting_workout_log_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// Import JSON Backup
function importBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      const data = parsed.rawState || parsed;
      Object.keys(data).forEach(key => {
        localStorage.setItem(key, data[key]);
      });
      alert('Backup successfully restored!');
      loadSavedPRs();
      renderWorkout();
    } catch (err) {
      alert('Invalid backup file format.');
    }
  };
  reader.readAsText(file);
}

loadSavedPRs();
renderWorkout();
