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

// Complete program structure breaking out every warmup into discrete items
function getWorkoutData(wk, dy) {
  const w = parseInt(wk), d = parseInt(dy);

  // Week 8: Meet Week (Taper)
  if (w === 8) {
    if (d === 1) return {
      warmups: [
        { n: "3 min Bike", l: "none", s: ["3 min"], hasWeight: false },
        { n: "2x10 Band Passthrus", l: "none", s: ["2x10"], hasWeight: false },
        { n: "2x10ea Birddogs", l: "none", s: ["2x10ea"], hasWeight: false }
      ],
      main: [
        { n: "Squat (Taper)", l: "squat", s: ["2@65%", "2@65%", "2@65%", "2@65%", "2@65%"], hasWeight: true },
        { n: "Bench Press", l: "bench", s: ["1@95%", "1@100%", "1@105%"], hasWeight: true },
        { n: "Deadlift", l: "deadlift", s: ["2@75%", "2@75%", "2@75%", "3@60%", "3@60%"], hasWeight: true }
      ]
    };
    if (d === 2) return {
      warmups: [
        { n: "500m Row", l: "none", s: ["500m"], hasWeight: false },
        { n: "20 Behind Neck Lat Pulldowns", l: "none", s: ["20"], hasWeight: true }
      ],
      main: [
        { n: "Squat (Opener Weight)", l: "squat", s: ["1", "1", "1"], hasWeight: true },
        { n: "Bench Press (Opener Weight)", l: "bench", s: ["1", "1", "1"], hasWeight: true },
        { n: "Deadlift (Opener Weight)", l: "deadlift", s: ["1", "1", "1"], hasWeight: true },
        { n: "Incline DB Bench Press", l: "none", s: ["6", "6", "6", "6"], hasWeight: true }
      ]
    };
    if (d === 3) return {
      warmups: [
        { n: "3 min Bike", l: "none", s: ["3 min"], hasWeight: false },
        { n: "10 Squat to Stand", l: "none", s: ["10"], hasWeight: false }
      ],
      main: [
        { n: "Squat", l: "squat", s: ["3@50%", "3@50%", "3@50%"], hasWeight: true },
        { n: "Bench Press", l: "bench", s: ["3@50%", "3@50%", "3@50%"], hasWeight: true }
      ]
    };
    return { warmups: [], main: [] };
  }

  // Week 7: Peak Block
  if (w === 7) {
    if (d === 1) return {
      warmups: [
        { n: "3 min Bike", l: "none", s: ["3 min"], hasWeight: false },
        { n: "2x10 Band Passthrus", l: "none", s: ["2x10"], hasWeight: false },
        { n: "2x10ea Birddogs", l: "none", s: ["2x10ea"], hasWeight: false }
      ],
      main: [
        { n: "Squat (Peak)", l: "squat", s: ["1@95%", "1@100%", "1@105%", "1@110%"], hasWeight: true },
        { n: "Deadlift", l: "deadlift", s: ["3@80%", "3@80%", "3@80%"], hasWeight: true },
        { n: "Rope Triceps", l: "none", s: ["12", "12", "12", "12", "12"], hasWeight: true },
        { n: "Weighted GHRs", l: "none", s: ["10", "10", "10"], hasWeight: true }
      ]
    };
    if (d === 2) return {
      warmups: [
        { n: "500m Row", l: "none", s: ["500m"], hasWeight: false },
        { n: "20 Behind Neck Lat Pulldowns", l: "none", s: ["20"], hasWeight: true }
      ],
      main: [
        { n: "Bench Press (Peak)", l: "bench", s: ["1@95%", "1@100%", "1@105%", "3@80%", "3@80%"], hasWeight: true },
        { n: "Barbell Bent Over Rows", l: "none", s: ["8", "8", "6", "4"], hasWeight: true },
        { n: "Incline DB Bench Press", l: "none", s: ["6", "6", "6", "6"], hasWeight: true },
        { n: "Ab Wheel 3 Way", l: "none", s: ["5ea", "5ea", "5ea", "5ea"], hasWeight: false }
      ]
    };
    if (d === 3) return {
      warmups: [
        { n: "50m Sled Push", l: "none", s: ["50m"], hasWeight: true },
        { n: "10 Squat to Stand", l: "none", s: ["10"], hasWeight: false },
        { n: "20ea Band Walks", l: "none", s: ["20ea"], hasWeight: false }
      ],
      main: [
        { n: "Squat", l: "squat", s: ["1@85%", "3@65%", "3@65%", "3@65%"], hasWeight: true },
        { n: "Bench Press", l: "bench", s: ["3@80%", "3@80%", "3@80%", "3@80%", "3@80%"], hasWeight: true },
        { n: "Competition Deadlift", l: "deadlift", s: ["1@95%", "1@100%", "1@105%", "1@110%"], hasWeight: true },
        { n: "Dumbbell Skull Crushers", l: "none", s: ["12", "12", "12", "12", "12"], hasWeight: true },
        { n: "RFE Split Squats Finisher", l: "none", s: ["10ea", "10ea"], hasWeight: true }
      ]
    };
    return { warmups: [], main: [] };
  }

  // Weeks 1 to 6
  const weekConfigs = {
    1: { sq: 0.75, bench: 0.65, dl: 0.75, sqReps: "6", benchReps: "5", dlReps: "5" },
    2: { sq: 0.80, bench: 0.85, dl: 0.80, sqReps: "6-8", benchReps: "4+", dlReps: "4" },
    3: { sq: 0.80, bench: 0.80, dl: 0.80, sqReps: "5", benchReps: "4-8", dlReps: "5" },
    4: { sq: 0.70, bench: 0.75, dl: 0.80, sqReps: "4-6", benchReps: "6", dlReps: "3" },
    5: { sq: 0.90, bench: 0.90, dl: 0.90, sqReps: "1", benchReps: "3", dlReps: "3" },
    6: { sq: 0.95, bench: 0.95, dl: 0.95, sqReps: "1", benchReps: "1", dlReps: "2" }
  };

  const cfg = weekConfigs[w] || weekConfigs[1];

  const standardDays = {
    1: {
      warmups: [
        { n: "50m Sled Walk", l: "none", s: ["50m"], hasWeight: true },
        { n: "Band Passthrus", l: "none", s: ["2x10"], hasWeight: false },
        { n: "Birddogs", l: "none", s: ["2x10ea"], hasWeight: false }
      ],
      main: [
        { n: "Squats", l: "squat", s: [`${cfg.sqReps}@${Math.round(cfg.sq * 100)}%`, `${cfg.sqReps}@${Math.round(cfg.sq * 100)}%`, `${cfg.sqReps}@${Math.round(cfg.sq * 100)}%`, `1MR@${Math.round(cfg.sq * 100)}%`], hasWeight: true },
        { n: "Bench Press", l: "bench", s: [`${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`, `${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`, `${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`, `${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`], hasWeight: true },
        { n: "RDL", l: "none", s: ["8", "6", "6", "6"], hasWeight: true },
        { n: "Dumbbell Skull Crushers", l: "none", s: ["12", "12", "12 heavy", "12 heavy"], hasWeight: true },
        { n: "Leg Extension", l: "none", s: ["75 reps total"], hasWeight: true }
      ]
    },
    2: {
      warmups: [
        { n: "500m Row", l: "none", s: ["500m"], hasWeight: false },
        { n: "Behind Neck Lat Pulldown", l: "none", s: ["20"], hasWeight: true }
      ],
      main: [
        { n: "Bench Press", l: "bench", s: [`${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`, `${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`, `${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`], hasWeight: true },
        { n: "Farmer Carry", l: "none", s: ["50m", "50m", "50m", "50m"], hasWeight: true },
        { n: "Barbell Pendlay Rows", l: "none", s: ["10", "8", "8", "6"], hasWeight: true },
        { n: "Incline DB Bench Press", l: "none", s: ["8", "8", "8", "8"], hasWeight: true },
        { n: "Ab Wheel - 3 Way", l: "none", s: ["4x5ea"], hasWeight: false }
      ]
    },
    3: {
      warmups: [
        { n: "3 min Bike", l: "none", s: ["3 min"], hasWeight: false },
        { n: "Squat to Stand", l: "none", s: ["10"], hasWeight: false },
        { n: "Band Walks", l: "none", s: ["20ea"], hasWeight: false }
      ],
      main: [
        { n: "High Bar Squats", l: "squat", s: [`4@${Math.round(cfg.sq * 90)}%`, `4@${Math.round(cfg.sq * 90)}%`, `4@${Math.round(cfg.sq * 90)}%`, `4@${Math.round(cfg.sq * 90)}%`], hasWeight: true },
        { n: "Deadlift", l: "deadlift", s: [`8@${Math.round(cfg.dl * 80)}%`, `5@${Math.round(cfg.dl * 100)}%`, `5@${Math.round(cfg.dl * 100)}%`, `5@${Math.round(cfg.dl * 100)}%`], hasWeight: true },
        { n: "Rope Triceps", l: "none", s: ["12", "12", "12", "12"], hasWeight: true },
        { n: "Lying Hamstring Curl Machine", l: "none", s: ["12", "12", "12"], hasWeight: true },
        { n: "Decline Situps", l: "none", s: ["10-15", "10-15", "10-15"], hasWeight: false }
      ]
    },
    4: {
      warmups: [
        { n: "GHRs", l: "none", s: ["3x8-12"], hasWeight: false },
        { n: "HR Pushups", l: "none", s: ["3x20"], hasWeight: false },
        { n: "Band Pull Aparts", l: "none", s: ["3x20"], hasWeight: false }
      ],
      main: [
        { n: "Long Pause Bench Press", l: "bench", s: [`4@${Math.round(cfg.bench * 100)}%`, `4@${Math.round(cfg.bench * 100)}%`, `4@${Math.round(cfg.bench * 100)}%`, `1MR@${Math.round(cfg.bench * 100)}%`], hasWeight: true },
        { n: "Heavy Lat Pulldowns", l: "none", s: ["8-15", "8-15", "8-15", "8-15"], hasWeight: true },
        { n: "Hammer Strength Chest Press", l: "none", s: ["10", "8", "6", "6+"], hasWeight: true },
        { n: "Heavy Preacher Curls", l: "none", s: ["12", "12", "12", "12"], hasWeight: true }
      ]
    }
  };

  return standardDays[d] || { warmups: [], main: [] };
}

function renderWorkout() {
  const week = document.getElementById('weekSelect').value;
  const day = document.getElementById('daySelect').value;
  const container = document.getElementById('workoutContainer');
  container.innerHTML = '';

  const workout = getWorkoutData(week, day);
  const warmups = workout.warmups || [];
  const mainEx = workout.main || [];

  if (warmups.length === 0 && mainEx.length === 0) {
    container.innerHTML = '<div class="card"><p style="text-align:center; color:var(--text-muted);">Rest Day / Off</p></div>';
    return;
  }

  // 1. Render Warmups Section Header & Card
  if (warmups.length > 0) {
    const warmupCard = document.createElement('div');
    warmupCard.className = 'card';
    warmupCard.style.borderLeft = '4px solid #ff9800';

    let warmupRows = '';
    warmups.forEach((wEx, wIdx) => {
      wEx.s.forEach((setStr, sIdx) => {
        const k = `w${week}_d${day}_warm_${wIdx}_s${sIdx}`;
        const wVal = localStorage.getItem(k + '_wt') || '';
        const chk = localStorage.getItem(k + '_check') === 'true' ? 'checked' : '';

        if (wEx.hasWeight) {
          warmupRows += `
            <div class="set-row">
              <div class="set-info"><strong>${wEx.n}</strong> (${setStr})</div>
              <div style="display:flex; align-items:center; gap:8px;">
                <input type="number" class="set-input" value="${wVal}" placeholder="lbs" onchange="saveData('${k}_wt', this.value)">
                <input type="checkbox" class="set-checkbox" ${chk} onchange="saveData('${k}_check', this.checked)">
              </div>
            </div>`;
        } else {
          warmupRows += `
            <div class="set-row">
              <div class="set-info"><strong>${wEx.n}</strong> — ${setStr}</div>
              <input type="checkbox" class="set-checkbox" ${chk} onchange="saveData('${k}_check', this.checked)">
            </div>`;
        }
      });
    });

    warmupCard.innerHTML = `
      <div class="exercise-title" style="color:#ff9800;">🔥 Warmup Routine</div>
      <div class="sets-grid">${warmupRows}</div>`;
    container.appendChild(warmupCard);
  }

  // 2. Render Main & Accessory Exercises
  mainEx.forEach((ex, exIdx) => {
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

function exportBackup() {
  const rawData = {};
  const workoutLog = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);
    rawData[key] = value;
  }

  const exportPayload = {
    exportDate: new Date().toISOString(),
    userPRs: {
      squat: localStorage.getItem('squatPR') || '195',
      bench: localStorage.getItem('benchPR') || '105',
      deadlift: localStorage.getItem('deadliftPR') || '225'
    },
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

function exportCSV() {
  const rows = [
    ["Type", "Week", "Day", "Exercise", "Set", "Target Weight", "Actual Weight", "Reps", "RPE", "Completed", "Notes"]
  ];

  for (let w = 1; w <= 8; w++) {
    for (let d = 1; d <= 4; d++) {
      const workout = getWorkoutData(w, d);
      const warmups = workout.warmups || [];
      const mainEx = workout.main || [];

      // Warmups
      warmups.forEach((wEx, wIdx) => {
        wEx.s.forEach((setStr, sIdx) => {
          const k = `w${w}_d${d}_warm_${wIdx}_s${sIdx}`;
          const actualWt = localStorage.getItem(k + '_wt') || "";
          const isDone = localStorage.getItem(k + '_check') === 'true' ? "Yes" : "No";

          rows.push([
            "Warmup", w, d, `"${wEx.n.replace(/"/g, '""')}"`, sIdx + 1, "—", `"${actualWt}"`, `"${setStr}"`, "—", `"${isDone}"`, ""
          ]);
        });
      });

      // Main Exercises
      mainEx.forEach((ex, exIdx) => {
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
            "Main/Accessory", w, d, `"${ex.n.replace(/"/g, '""')}"`, sIdx + 1, `"${targetWt}"`, `"${actualWt}"`, `"${repsVal.replace(/"/g, '""')}"`, `"${rpeVal}"`, `"${isDone}"`, `"${noteVal.replace(/"/g, '""')}"`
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
