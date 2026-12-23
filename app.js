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

const R = (n, p) => ({ n, type: 'reps', preset: p });
const LOAD = (n, p) => ({ n, type: 'weight', presc: p });
const TIME = (n, p) => ({ n, type: 'time', presc: p });
const DIST = (n, p) => ({ n, type: 'dist', presc: p });
const PASS = R("Band Passthrus", "2x10"), BIRD = R("Birddogs", "2x10ea");

function warmupsFor(w, d) {
  if (d === 1) {
    if (w <= 3) return [LOAD("Sled Walk", "50m"), PASS, BIRD];
    if (w <= 6) return [R("GHRs", "3x12"), PASS, BIRD];
    return [DIST("Bike", "3 min"), PASS, BIRD];
  }
  if (d === 2) return [TIME("Row", "500m"), LOAD("Behind Neck Lat Pulldown", "20 reps")];
  if (d === 3) {
    const first = (w === 4 || w === 5) ? LOAD("Sled Push", "50m") : DIST("Bike", "3 min");
    return [first, R("Squat to Stand", "10"), R("Band Walks", "20ea")];
  }
  if (d === 4) {
    if (w <= 3) return [R("GHRs", "3x8-12"), R("HR Pushups", "3x20"), R("Band Pull Aparts", "3x20")];
    if (w <= 6) return [TIME("Ski", "300m")];
  }
  return [];
}

function getWorkoutData(wk, dy) {
  const w = parseInt(wk), d = parseInt(dy);
  const data = baseWorkoutData(w, d);
  return { warmups: data.main.length ? warmupsFor(w, d) : [], main: data.main };
}

function baseWorkoutData(wk, dy) {
  const w = parseInt(wk), d = parseInt(dy);

  if (w === 8) {
    if (d === 1) return {
      main: [
        { b: "A", n: "Squat (Taper)", l: "squat", s: ["2@65%", "2@65%", "2@65%", "2@65%", "2@65%"] },
        { b: "B", n: "Bench Press", l: "bench", s: ["1@95%", "1@100%", "1@105%", "1@105% or 110%"] },
        { b: "B", n: "Deadlift", l: "deadlift", s: ["2@75%", "2@75%", "2@75%", "3@60%", "3@60%", "3@60%"] }
      ]
    };
    if (d === 2) return {
      main: [
        { b: "A", n: "Squat (Opener)", opener: true, l: "squat", s: ["1", "1", "1"] },
        { b: "A", n: "Bench (Opener)", opener: true, l: "bench", s: ["1", "1", "1"] },
        { b: "B", n: "Deadlift (Opener)", opener: true, l: "deadlift", s: ["1", "1", "1"] },
        { b: "B", n: "Incline DB Bench Press", l: "none", s: ["6", "6", "6", "6"] }
      ]
    };
    if (d === 3) return {
      main: [
        { b: "A", n: "Squat", l: "squat", s: ["3@50%", "3@50%", "3@50%"] },
        { b: "B", n: "Bench Press", l: "bench", s: ["3@50%", "3@50%", "3@50%"] }
      ]
    };
    return { main: [] };
  }

  if (w === 7) {
    if (d === 1) return {
      main: [
        { b: "A", n: "Squat (Peak)", l: "squat", note: "No missed reps this week. It'll be heavy but save your max efforts for the meet and use these % only as a guide.", s: ["1@95%", "1@100%", "1@105%", "1@110%"] },
        { b: "B", n: "Deadlift", l: "deadlift", s: ["3@80%", "3@80%", "3@80%"] },
        { b: "B", n: "Rope Triceps", l: "none", s: ["12", "12", "12", "12", "12"] },
        { b: "C", n: "Weighted GHRs", l: "none", s: ["10", "10", "10"] }
      ]
    };
    if (d === 2) return {
      main: [
        { b: "A", n: "Bench Press (Peak)", l: "bench", s: ["1@95%", "1@100%", "1@105%", "3@80%", "3@80%"] },
        { b: "B", n: "Barbell Bent Over Rows", l: "none", s: ["8", "8", "6", "4"] },
        { b: "B", n: "Incline DB Bench Press", l: "none", s: ["6", "6", "6", "6"] },
        { b: "C", n: "Ab Wheel 3 Way", l: "none", s: ["5ea", "5ea", "5ea", "5ea"] }
      ]
    };
    if (d === 3) return {
      main: [
        { b: "A", n: "Squat", l: "squat", s: ["1@85%", "3@65%", "3@65%", "3@65%"] },
        { b: "B", n: "Bench Press", l: "bench", s: ["3@80%", "3@80%", "3@80%", "3@80%", "3@80%"] },
        { b: "C", n: "Competition Deadlift", l: "deadlift", s: ["1@95%", "1@100%", "1@105%", "1@110%"] },
        { b: "C", n: "Dumbbell Skull Crushers", l: "none", s: ["12", "12", "12 heavy", "12 heavy"] },
        { b: "D", n: "RFE Split Squats Finisher", l: "none", s: ["10ea", "10ea"] }
      ]
    };
    return { main: [] };
  }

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
      main: [
        { b: "A", n: "Squats", l: "squat", s: [`${cfg.sqReps}@${Math.round(cfg.sq * 100)}%`, `${cfg.sqReps}@${Math.round(cfg.sq * 100)}%`, `${cfg.sqReps}@${Math.round(cfg.sq * 100)}%`, `1MR@${Math.round(cfg.sq * 100)}%`] },
        { b: "B", n: "Bench Press", l: "bench", s: [`${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`, `${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`, `${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`, `${cfg.benchReps}@${Math.round(cfg.bench * 100)}%`] },
        { b: "C", n: "RDL", l: "none", s: ["8", "6", "6", "6"] },
        { b: "C", n: "Dumbbell Skull Crushers", l: "none", s: ["12", "12", "12 heavy", "12 heavy"] },
        { b: "D", n: "Leg Extension", l: "none", s: ["75 reps total"] }
      ]
    },
    2: {
      main: [
        { b: "A", n: "Bench Press", l: "bench", s: Array(3).fill("4-8@80%") },
        { b: "A", n: "Farmer Carry", l: "none", s: ["50m", "50m", "50m", "50m"] },
        { b: "B", n: "Barbell Pendlay Rows", l: "none", s: ["10", "8", "8", "6"] },
        { b: "B", n: "Incline DB Bench Press", l: "none", s: ["8", "8", "8", "8"] },
        { b: "C", n: "Ab Wheel - 3 Way", l: "none", s: ["4x5ea"] }
      ]
    },
    3: {
      main: [
        { b: "A", n: "High Bar Squats", l: "squat", s: Array(5).fill("4@70%") },
        { b: "B", n: "Deadlift", l: "deadlift", s: ["8@65%", ...Array(4).fill("5@75%")] },
        { b: "B", n: "Rope Triceps", l: "none", s: ["12", "12", "12", "12"] },
        { b: "C", n: "Lying Hamstring Curl Machine", l: "none", s: ["12", "12", "12"] },
        { b: "C", n: "Decline Situps", l: "none", s: ["10-15", "10-15", "10-15"] }
      ]
    },
    4: {
      main: [
        { b: "A", n: "Long Pause Bench Press", l: "bench", s: [...Array(3).fill("4@70%"), "MR@70%"] },
        { b: "A", n: "Heavy Lat Pulldowns", l: "none", s: ["8-15", "8-15", "8-15", "8-15"] },
        { b: "B", n: "Hammer Strength Chest Press", l: "none", s: ["10", "8", "6", "6+"] },
        { b: "B", n: "Heavy Preacher Curls", l: "none", s: ["12", "12", "12", "12"] }
      ]
    }
  };

  if (w === 2) {
    const week2 = {
      1: {
        main: [
          { b: "A", n: "Squats", l: "squat", s: Array(3).fill("6-8@80%") },
          { b: "A", n: "Dumbbell Bench Press", l: "none", s: ["8", "8", "8", "8"] },
          { b: "B", n: "RDL", l: "none", s: ["8", "6", "6", "6"] },
          { b: "B", n: "Dumbbell Skull Crushers", l: "none", s: ["12", "12", "12 heavy", "12 heavy"] },
          { b: "C", n: "Leg Extension", l: "none", s: ["75 reps total"] }
        ]
      },
      2: {
        main: [
          { b: "A", n: "Bench Press", l: "bench", s: Array(3).fill("4+@85%") },
          { b: "A", n: "Farmer Carry", l: "none", s: ["50m", "50m", "50m", "50m"] },
          { b: "B", n: "Barbell Pendlay Rows", l: "none", s: ["10", "8", "8", "6"] },
          { b: "B", n: "Incline DB Bench Press", l: "none", s: ["8", "8", "8", "8"] },
          { b: "C", n: "Ab Wheel - 3 Way", l: "none", s: ["4x5ea"] }
        ]
      },
      3: {
        main: [
          { b: "A", n: "High Bar Squats", l: "squat", s: Array(5).fill("3@75%") },
          { b: "B", n: "Deadlift", l: "deadlift", s: Array(5).fill("4@80%") },
          { b: "B", n: "Rope Triceps", l: "none", s: ["12", "12", "12", "12"] },
          { b: "C", n: "Lying Hamstring Curl Machine", l: "none", s: ["12", "12", "12"] },
          { b: "C", n: "Decline Situps", l: "none", s: ["10-15", "10-15", "10-15"] }
        ]
      },
      4: {
        main: [
          { b: "A", n: "Long Pause Bench Press", l: "bench", s: ["5@75%", "3@80%", "3@80%", "3@80%"] },
          { b: "A", n: "Heavy Lat Pulldowns", l: "none", s: ["8-15", "8-15", "8-15", "8-15"] },
          { b: "B", n: "Hammer Strength Chest Press", l: "none", s: ["10", "8", "6", "6+"] },
          { b: "B", n: "Heavy Preacher Curls", l: "none", s: ["12", "12", "12", "12"] }
        ]
      }
    };
    if (week2[d]) return week2[d];
  }

  if (w === 3) {
    const week3 = {
      1: {
        main: [
          { b: "A", n: "Squats", l: "squat", s: Array(5).fill("5@80%") },
          { b: "A", n: "Dumbbell Bench Press", l: "none", s: ["8", "8", "8", "8"] },
          { b: "B", n: "RDL", l: "none", s: ["8", "6", "2x6", "Grip Work"] },
          { b: "B", n: "Dumbbell Skull Crushers", l: "none", s: ["12", "12", "12 heavy", "12 heavy"] },
          { b: "C", n: "Leg Extension", l: "none", s: ["75 reps total"] }
        ]
      },
      2: {
        main: [
          { b: "A", n: "Bench Press", l: "bench", s: Array(3).fill("4-8@80%") },
          { b: "A", n: "Farmer Carry", l: "none", s: ["100m", "100m", "100m", "100m"] },
          { b: "B", n: "Barbell Pendlay Rows", l: "none", s: ["10", "8", "8", "6"] },
          { b: "B", n: "Incline DB Bench Press", l: "none", s: ["8", "8", "8", "8"] },
          { b: "C", n: "Ab Wheel - 3 Way", l: "none", s: ["12", "12", "12", "12"] }
        ]
      },
      3: {
        main: [
          { b: "A", n: "Squats", l: "squat", s: Array(3).fill("3@85%") },
          { b: "B", n: "Deadlift", l: "deadlift", s: ["7@75%", ...Array(3).fill("5@80%")] },
          { b: "B", n: "Rope Triceps", l: "none", s: Array(5).fill("12") },
          { b: "C", n: "Lying Hamstring Curl Machine", l: "none", s: ["12", "12", "12"] },
          { b: "C", n: "Decline Situps", l: "none", s: ["10-15", "10-15", "10-15"] }
        ]
      },
      4: {
        main: [
          { b: "A", n: "Long Pause Bench Press", l: "bench", s: ["4@70%", "4@75%", "4@80%", "MR@80%"] },
          { b: "A", n: "Heavy Lat Pulldowns", l: "none", s: Array(4).fill("8-12") },
          { b: "B", n: "Hammer Strength Chest Press", l: "none", s: ["10", "8", "6", "6+"] },
          { b: "B", n: "Heavy Preacher Curls", l: "none", s: ["12", "12", "12", "12"] }
        ]
      }
    };
    if (week3[d]) return week3[d];
  }

  if (w === 4) {
    const week4 = {
      1: {
        main: [
          { b: "A", n: "Squats", l: "squat", s: ["6@75%", "5@85%", "3@90%", "3@90%"] },
          { b: "A", n: "Dumbbell Bench Press", l: "none", s: ["6", "6", "6", "6"] },
          { b: "B", n: "Pause Deadlift", l: "deadlift", s: Array(3).fill("6@75%") },
          { b: "B", n: "Dumbbell Skull Crushers", l: "none", s: Array(4).fill("12") },
          { b: "C", n: "Leg Extension", l: "none", s: ["75 reps total"] }
        ]
      },
      2: {
        main: [
          { b: "A", n: "Bench Press", l: "bench", s: Array(3).fill("4-8@85%") },
          { b: "A", n: "Farmer Carry", l: "none", s: Array(4).fill("100m") },
          { b: "B", n: "Barbell Pendlay Rows", l: "none", s: ["10", "8", "8", "6"] },
          { b: "B", n: "Incline DB Bench Press", l: "none", s: ["8", "8", "8", "8"] },
          { b: "C", n: "Ab Wheel - 3 Way", l: "none", s: Array(4).fill("12") }
        ]
      },
      3: {
        main: [
          { b: "A", n: "Squats", l: "squat", s: Array(4).fill("4-6@70%") },
          { b: "B", n: "Deadlift", l: "deadlift", s: ["7@75%", "5@80%", "3@85%", "3@85%"] },
          { b: "B", n: "Rope Triceps", l: "none", s: Array(5).fill("12") },
          { b: "C", n: "Lying Hamstring Curl Machine", l: "none", s: ["12", "12", "12"] },
          { b: "C", n: "Decline Situps", l: "none", s: ["10-15", "10-15", "10-15"] }
        ]
      },
      4: {
        main: [
          { b: "A", n: "Long Pause Bench Press", l: "bench", s: ["6@75%", "6@75%", "6@75%", "MR@75%"] },
          { b: "A", n: "Heavy Lat Pulldowns", l: "none", s: ["8-15", "8-15", "8-15", "8-15"] },
          { b: "B", n: "Hammer Strength Chest Press", l: "none", s: ["10", "8", "6", "6+"] },
          { b: "B", n: "Heavy Preacher Curls", l: "none", s: ["12", "12", "12", "12"] }
        ]
      }
    };
    if (week4[d]) return week4[d];
  }

  if (w === 5) {
    const week5 = {
      1: {
        main: [
          { b: "A", n: "Squats", l: "squat", s: ["1@90%", "1@90%", "1@90%", "3@80%", "3@80%", "3@80%"] },
          { b: "B", n: "Bench Press", l: "bench", s: Array(5).fill("4@75%"), note: "Minimal rest" },
          { b: "C", n: "Competition Deadlift", l: "deadlift", s: ["5@75%", "3@80%", "3@85%", "3@90%"] },
          { b: "C", n: "Dumbbell Skull Crushers", l: "none", s: ["12", "12", "12 heavy", "12 heavy"] }
        ]
      },
      2: {
        main: [
          { b: "A", n: "Bench Press", l: "bench", s: Array(5).fill("3@90%"), note: "RPE=" },
          { b: "A", n: "Farmer Carry", l: "none", s: Array(4).fill("100m") },
          { b: "B", n: "Barbell Pendlay Rows", l: "none", s: ["10", "8", "8", "6"] },
          { b: "B", n: "Incline DB Bench Press", l: "none", s: ["8", "8", "8", "8"] }
        ]
      },
      3: {
        main: [
          { b: "A", n: "Squats", l: "squat", s: Array(5).fill("3@75%"), note: "Beltless, low rest" },
          { b: "B", n: "Pause Deadlifts", l: "deadlift", s: ["5@70%", "4@75%", "4@85%", "4@85%"] },
          { b: "B", n: "Dumbbell Skull Crushers", l: "none", s: Array(5).fill("12") },
          { b: "C", n: "Lying Hamstring Curl Machine", l: "none", s: Array(3).fill("12") }
        ]
      },
      4: {
        main: [
          { b: "A", n: "Long Pause Bench Press", l: "bench", s: ["1@90%", "1@90%", "1@90%", "3@75%", "3@75%", "3@75%"] },
          { b: "A", n: "Chin-ups", l: "none", s: Array(4).fill("8-12") },
          { b: "B", n: "Standing Barbell Military Press", l: "none", s: ["10", "8", "6", "6+"] },
          { b: "B", n: "Heavy Cable Curls", l: "none", s: Array(4).fill("12") }
        ]
      }
    };
    if (week5[d]) return week5[d];
  }

  if (w === 6) {
    const week6 = {
      1: {
        main: [
          { b: "A", n: "Squats", l: "squat", s: ["1@95%", "1@100%", "1@100%", "3@85%", "3@85%"] },
          { b: "A", n: "Bench Press", l: "bench", s: Array(4).fill("3@80%"), note: "Minimal rest" },
          { b: "B", n: "Competition Deadlift", l: "deadlift", s: ["5@70%", "4@75%", "3@80%", "3@80%"] },
          { b: "B", n: "Dumbbell Skull Crushers", l: "none", s: ["12", "12", "12 heavy", "12 heavy"] }
        ]
      },
      2: {
        main: [
          { b: "A", n: "Bench Press", l: "bench", s: ["1@95%", "1@95%", "1@95%", "3@85%", "3@85%", "3@85%"] },
          { b: "B", n: "Barbell Pendlay Rows", l: "none", s: ["10", "8", "8", "6"] },
          { b: "B", n: "Incline DB Bench Press", l: "none", s: ["8", "8", "8", "8"] },
          { b: "C", n: "Ab Wheel", l: "none", s: Array(4).fill("12") }
        ]
      },
      3: {
        main: [
          { b: "A", n: "Squats", l: "squat", s: Array(3).fill("3@80%") },
          { b: "B", n: "Competition Deadlifts", l: "deadlift", s: Array(4).fill("2@95%") },
          { b: "B", n: "Dumbbell Skull Crushers", l: "none", s: Array(5).fill("12") }
        ]
      },
      4: {
        main: [
          { b: "A", n: "Long Pause Bench Press", l: "bench", s: ["1@90%", "1@90%", "1@90%", "3@80%", "3@80%", "3@80%"], note: "RPE=" },
          { b: "A", n: "Chin-ups", l: "none", s: Array(4).fill("8-12") },
          { b: "B", n: "Standing Barbell Military Press", l: "none", s: ["10", "8", "6", "6+"] },
          { b: "B", n: "Heavy Cable Curls", l: "none", s: Array(4).fill("12") }
        ]
      }
    };
    if (week6[d]) return week6[d];
  }

  return standardDays[d] || { main: [] };
}

function warmupUnit(k, wEx) {
  if (wEx.type === 'time') return localStorage.getItem(k + '_unit') === 'sec' ? 'sec' : 'min';
  return wEx.type === 'dist' ? 'm' : 'lbs';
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

  // 1. Warmups Table
  if (warmups.length > 0) {
    const warmupCard = document.createElement('div');
    warmupCard.className = 'card warmup-card';

    let warmupRows = '';
    warmups.forEach((wEx, wIdx) => {
      const k = `w${week}_d${day}_warm_${wIdx}`;
      const chk = localStorage.getItem(k + '_check') === 'true' ? 'checked' : '';

      let middleColHTML = '';
      if (wEx.type === 'time') {
        const val = localStorage.getItem(k + '_val') || '';
        const unit = warmupUnit(k, wEx);
        middleColHTML = `
          <div style="display:flex; align-items:center; justify-content:center; gap:4px;">
            <input type="number" class="set-input" value="${val}" placeholder="Time" onchange="saveData('${k}_val', this.value)">
            <select class="unit-select" onchange="saveData('${k}_unit', this.value)">
              <option value="min" ${unit === 'min' ? 'selected' : ''}>min</option>
              <option value="sec" ${unit === 'sec' ? 'selected' : ''}>sec</option>
            </select>
          </div>`;
      } else if (wEx.type === 'dist' || wEx.type === 'weight') {
        const val = localStorage.getItem(k + '_val') || '';
        const unit = warmupUnit(k, wEx);
        middleColHTML = `
          <div style="display:flex; align-items:center; justify-content:center; gap:4px;">
            <input type="number" class="set-input" value="${val}" placeholder="${unit}" onchange="saveData('${k}_val', this.value)">
            <span style="font-size:12px; color:var(--text-muted);">${unit}</span>
          </div>`;
      } else {
        middleColHTML = `<span style="font-size:13px; color:var(--text-muted);">${wEx.preset || '—'}</span>`;
      }

      warmupRows += `
        <tr>
          <td style="text-align:left; font-weight:500; font-size:14px;">${wEx.n}${wEx.presc ? ` <span style="font-weight:400; color:var(--text-muted);">· ${wEx.presc}</span>` : ''}</td>
          <td>${middleColHTML}</td>
          <td style="text-align:right;">
            <input type="checkbox" class="set-checkbox" ${chk} onchange="saveData('${k}_check', this.checked)">
          </td>
        </tr>`;
    });

    warmupCard.innerHTML = `
      <div class="exercise-title" style="color:var(--warmup-accent);">🔥 Warmup Routine</div>
      <table class="set-table">
        <thead>
          <tr>
            <th style="text-align:left;">Exercise</th>
            <th style="text-align:center;">Load / Distance</th>
            <th style="text-align:right;">Done</th>
          </tr>
        </thead>
        <tbody>
          ${warmupRows}
        </tbody>
      </table>`;
    container.appendChild(warmupCard);
  }

  // 2. Main & Accessory Exercises
  let prevBlock = null;
  let target = container;
  mainEx.forEach((ex, exIdx) => {
    if (ex.b && ex.b !== prevBlock) {
      const bk = `w${week}_d${day}_block_${ex.b}_open`;
      const box = document.createElement('details');
      box.className = 'block-box';
      box.open = localStorage.getItem(bk) !== 'false';
      box.addEventListener('toggle', () => saveData(bk, box.open));
      const sum = document.createElement('summary');
      sum.className = 'block-header';
      sum.textContent = `Block ${ex.b}`;
      box.appendChild(sum);
      container.appendChild(box);
      target = box;
    } else if (!ex.b) {
      target = container;
    }
    prevBlock = ex.b || null;
    const tm = getTM(ex.l);
    const card = document.createElement('div');
    card.className = 'card exercise-card';
    let rows = '';
    const hasTime = ex.n === 'Leg Extension';

    ex.s.forEach((setStr, sIdx) => {
      let pctMatches = setStr.match(/@(\d+)%/);
      let pct = pctMatches ? parseFloat(pctMatches[1]) / 100 : null;
      let tgt = (ex.l !== 'none' && pct) ? `${pctMatches[1]}% @ ${roundWeight(tm * pct)}lbs` : '—';

      const k = `w${week}_d${day}_e${exIdx}_s${sIdx}`;
      const wVal = localStorage.getItem(k + '_wt') || ((ex.l !== 'none' && pct) ? roundWeight(tm * pct) : '');
      const rVal = localStorage.getItem(k + '_reps') || setStr.split('@')[0];
      const rpeVal = localStorage.getItem(k + '_rpe') || '';
      const chk = localStorage.getItem(k + '_check') === 'true' ? 'checked' : '';

      const timeVal = localStorage.getItem(k + '_time') || '';
      const timeCell = hasTime ? `<td><input type="text" class="set-input" value="${timeVal}" placeholder="time" onchange="saveData('${k}_time', this.value)"></td>` : '';
      rows += `<tr>
        <td class="target-text">${tgt}</td>
        <td><input type="number" class="set-input" value="${wVal}" placeholder="lbs" onchange="${ex.opener ? `saveOpener('w${week}_d${day}_e${exIdx}', ${ex.s.length}, this.value)` : `saveData('${k}_wt', this.value)`}"></td>
        <td><input type="text" class="set-input" value="${rVal}" placeholder="reps" onchange="saveData('${k}_reps', this.value)"></td>
        <td><input type="number" step="0.5" class="set-input" value="${rpeVal}" placeholder="RPE" onchange="saveData('${k}_rpe', this.value)"></td>
        ${timeCell}
        <td><input type="checkbox" class="set-checkbox" ${chk} onchange="saveData('${k}_check', this.checked)"></td>
      </tr>`;
    });

    const noteKey = `w${week}_d${day}_e${exIdx}_note`;
    const savedNote = localStorage.getItem(noteKey) || ex.note || '';
    card.innerHTML = `<div class="exercise-title">${ex.n}</div>
      <table class="set-table">
        <thead><tr><th>Target</th><th>Weight</th><th>Reps</th><th>RPE</th>${hasTime ? '<th>Time</th>' : ''}<th>Done</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <textarea class="notes-area" placeholder="Exercise notes..." onchange="saveData('${noteKey}', this.value)">${savedNote}</textarea>`;
    target.appendChild(card);
  });
}

function saveData(k, v) { localStorage.setItem(k, v); }

function saveOpener(prefix, n, v) {
  for (let i = 0; i < n; i++) saveData(`${prefix}_s${i}_wt`, v);
  renderWorkout();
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

function exportBackup() {
  const rawData = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    rawData[key] = localStorage.getItem(key);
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
    ["Type", "Week", "Day", "Exercise", "Set/Detail", "Target Weight", "Actual Weight/Value", "Unit/Reps", "RPE", "Completed", "Notes", "Time"]
  ];

  for (let w = 1; w <= 8; w++) {
    for (let d = 1; d <= 4; d++) {
      const workout = getWorkoutData(w, d);
      const warmups = workout.warmups || [];
      const mainEx = workout.main || [];

      warmups.forEach((wEx, wIdx) => {
        const k = `w${w}_d${d}_warm_${wIdx}`;

        const val = localStorage.getItem(k + '_val') || (wEx.preset || "");
        const unit = wEx.type === "reps" ? "" : warmupUnit(k, wEx);
        const isDone = localStorage.getItem(k + '_check') === 'true' ? "Yes" : "No";

        rows.push([
          "Warmup", w, d, `"${wEx.n.replace(/"/g, '""')}"`, 1, "—", `"${val}"`, `"${unit}"`, "—", `"${isDone}"`, "", ""
        ]);
      });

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
          const timeVal = ex.n === 'Leg Extension' ? (localStorage.getItem(keyPrefix + '_time') || "") : "";

          rows.push([
            "Main/Accessory", w, d, `"${ex.n.replace(/"/g, '""')}"`, sIdx + 1, `"${targetWt}"`, `"${actualWt}"`, `"${repsVal.replace(/"/g, '""')}"`, `"${rpeVal}"`, `"${isDone}"`, `"${noteVal.replace(/"/g, '""')}"`, `"${timeVal.replace(/"/g, '""')}"`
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
