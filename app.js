function showTab(tabName) {
  if (tabName === 'workout') {
    document.getElementById('tabWorkout').style.display = 'block';
    document.getElementById('tabInfo').style.display = 'none';
    document.getElementById('tabWorkoutNav').classList.add('active');
    document.getElementById('tabInfoNav').classList.remove('active');
  } else {
    document.getElementById('tabWorkout').style.display = 'none';
    document.getElementById('tabInfo').style.display = 'block';
    document.getElementById('tabWorkoutNav').classList.remove('active');
    document.getElementById('tabInfoNav').classList.add('active');
  }
}

function roundWeight(weight) {
  return Math.round(weight / 2.5) * 2.5;
}

function getTM(lift) {
  const squatPR = parseFloat(document.getElementById('squatPR').value) || 0;
  const benchPR = parseFloat(document.getElementById('benchPR').value) || 0;
  const deadliftPR = parseFloat(document.getElementById('deadliftPR').value) || 0;

  if (lift === 'squat') return squatPR * 0.90;
  if (lift === 'bench') return benchPR * 0.95;
  if (lift === 'deadlift') return deadliftPR * 0.90;
  return 0;
}

function getWorkoutData(week, day) {
  const weekPcts = {
    1: { sq: 0.75, bench: 0.65, dl: 0.75, sqReps: "6", benchReps: "5", dlReps: "5" },
    2: { sq: 0.80, bench: 0.85, dl: 0.80, sqReps: "6", benchReps: "4", dlReps: "4" },
    3: { sq: 0.80, bench: 0.80, dl: 0.80, sqReps: "5", benchReps: "8", dlReps: "5" },
    4: { sq: 0.70, bench: 0.75, dl: 0.80, sqReps: "5", benchReps: "6", dlReps: "3" },
    5: { sq: 0.90, bench: 0.90, dl: 0.90, sqReps: "1", benchReps: "3", dlReps: "3" },
    6: { sq: 0.95, bench: 0.95, dl: 0.95, sqReps: "1", benchReps: "1", dlReps: "2" },
    7: { sq: 1.00, bench: 1.00, dl: 1.00, sqReps: "1", benchReps: "1", dlReps: "1" },
    8: { sq: 0.65, bench: 0.65, dl: 0.60, sqReps: "2", benchReps: "1", dlReps: "3" }
  };

  const cfg = weekPcts[week] || weekPcts[1];

  const days = {
    1: [
      { name: "Squat", lift: "squat", sets: [{ reps: cfg.sqReps, pct: cfg.sq }, { reps: cfg.sqReps, pct: cfg.sq }, { reps: cfg.sqReps, pct: cfg.sq }, { reps: "MR", pct: cfg.sq }] },
      { name: "Bench Press", lift: "bench", sets: [{ reps: cfg.benchReps, pct: cfg.bench }, { reps: cfg.benchReps, pct: cfg.bench }, { reps: cfg.benchReps, pct: cfg.bench }, { reps: cfg.benchReps, pct: cfg.bench }] },
      { name: "RDL", lift: "none", sets: [{ reps: "8" }, { reps: "6" }, { reps: "6" }, { reps: "6" }] }
    ],
    2: [
      { name: "Bench Press", lift: "bench", sets: [{ reps: cfg.benchReps, pct: cfg.bench }, { reps: cfg.benchReps, pct: cfg.bench }, { reps: cfg.benchReps, pct: cfg.bench }] },
      { name: "Farmer Carry", lift: "none", sets: [{ reps: "50m" }, { reps: "50m" }, { reps: "50m" }, { reps: "50m" }] },
      { name: "Pendlay Rows", lift: "none", sets: [{ reps: "10" }, { reps: "8" }, { reps: "8" }, { reps: "6" }] }
    ],
    3: [
      { name: "High Bar / Pause Squat", lift: "squat", sets: [{ reps: "4", pct: cfg.sq * 0.9 }, { reps: "4", pct: cfg.sq * 0.9 }, { reps: "4", pct: cfg.sq * 0.9 }] },
      { name: "Deadlift", lift: "deadlift", sets: [{ reps: cfg.dlReps, pct: cfg.dl }, { reps: cfg.dlReps, pct: cfg.dl }, { reps: cfg.dlReps, pct: cfg.dl }, { reps: cfg.dlReps, pct: cfg.dl }] }
    ],
    4: [
      { name: "Long Pause Bench Press", lift: "bench", sets: [{ reps: "4", pct: cfg.bench * 0.95 }, { reps: "4", pct: cfg.bench * 0.95 }, { reps: "MR", pct: cfg.bench * 0.95 }] },
      { name: "Heavy Lat Pull Downs", lift: "none", sets: [{ reps: "12" }, { reps: "12" }, { reps: "15" }, { reps: "14" }] }
    ]
  };

  return days[day] || [];
}

function renderWorkout() {
  const week = document.getElementById('weekSelect').value;
  const day = document.getElementById('daySelect').value;
  const container = document.getElementById('workoutContainer');
  container.innerHTML = '';

  const exercises = getWorkoutData(week, day);

  exercises.forEach((ex, exIdx) => {
    const tm = getTM(ex.lift);
    const card = document.createElement('div');
    card.className = 'card exercise-card';

    let rowsHTML = '';
    ex.sets.forEach((set, setIdx) => {
      let targetWeight = '—';
      if (ex.lift !== 'none' && set.pct) {
        targetWeight = `${roundWeight(tm * set.pct)} lbs`;
      }

      const keyPrefix = `w${week}_d${day}_e${exIdx}_s${setIdx}`;
      const savedWeight = localStorage.getItem(keyPrefix + '_wt') || (ex.lift !== 'none' && set.pct ? roundWeight(tm * set.pct) : '');
      const savedReps = localStorage.getItem(keyPrefix + '_reps') || set.reps;
      const savedRpe = localStorage.getItem(keyPrefix + '_rpe') || '';
      const isChecked = localStorage.getItem(keyPrefix + '_check') === 'true';

      rowsHTML += `
        <tr>
          <td class="target-text">${targetWeight}</td>
          <td><input type="number" class="set-input" value="${savedWeight}" placeholder="lbs" onchange="saveData('${keyPrefix}_wt', this.value)"></td>
          <td><input type="text" class="set-input" value="${savedReps}" placeholder="reps" onchange="saveData('${keyPrefix}_reps', this.value)"></td>
          <td><input type="number" step="0.5" class="set-input" value="${savedRpe}" placeholder="RPE" onchange="saveData('${keyPrefix}_rpe', this.value)"></td>
          <td><input type="checkbox" class="set-checkbox" ${isChecked ? 'checked' : ''} onchange="saveData('${keyPrefix}_check', this.checked)"></td>
        </tr>
      `;
    });

    const noteKey = `w${week}_d${day}_e${exIdx}_note`;
    const savedNote = localStorage.getItem(noteKey) || '';

    card.innerHTML = `
      <div class="exercise-title">${ex.name}</div>
      <table class="set-table">
        <thead>
          <tr>
            <th>Target</th>
            <th>Weight</th>
            <th>Reps</th>
            <th>RPE</th>
            <th>Done</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHTML}
        </tbody>
      </table>
      <textarea class="notes-area" placeholder="Exercise notes..." onchange="saveData('${noteKey}', this.value)">${savedNote}</textarea>
    `;
    container.appendChild(card);
  });
}

function saveData(key, value) {
  localStorage.setItem(key, value);
}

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

loadSavedPRs();
renderWorkout();
