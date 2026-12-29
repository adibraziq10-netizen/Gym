const STORAGE_KEY = "gym-tracker-workouts-v1";
const $ = (selector) => document.querySelector(selector);
const exerciseList = $("#exerciseList");
const workoutForm = $("#workoutForm");

function loadWorkouts() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let workouts = loadWorkouts();

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function addExercise(name = "", weight = "", reps = "") {
  const card = document.createElement("div");
  card.className = "exercise-card";
  card.innerHTML = `
    <div class="exercise-top">
      <input class="exercise-name" aria-label="Nama gerakan" placeholder="Nama gerakan, contoh: Bench Press" maxlength="60" required value="${escapeHTML(name)}">
      <button class="remove-button" type="button">Hapus</button>
    </div>
    <div class="set-grid">
      <label>Beban (kg)<input class="exercise-weight" type="number" min="0" max="1000" step="0.5" placeholder="Contoh: 40" required value="${escapeHTML(weight)}"></label>
      <label>Repetisi<input class="exercise-reps" type="number" min="1" max="1000" step="1" placeholder="Contoh: 10" required value="${escapeHTML(reps)}"></label>
    </div>`;
  card.querySelector(".remove-button").addEventListener("click", () => {
    card.remove();
    if (!exerciseList.children.length) addExercise();
  });
  exerciseList.append(card);
}

function getVolume(workout) {
  return workout.exercises.reduce((sum, exercise) => sum + exercise.weight * exercise.reps, 0);
}

function formatNumber(number) {
  return new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }).format(number);
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(dateString));
}

function render() {
  const totalVolume = workouts.reduce((sum, workout) => sum + getVolume(workout), 0);
  $("#totalSessions").textContent = workouts.length;
  $("#totalVolume").textContent = `${formatNumber(totalVolume)} kg`;

  const latest = workouts[0];
  $("#lastWorkout").textContent = latest ? latest.name : "Belum ada";
  $("#lastWorkoutDate").textContent = latest ? formatDate(latest.date) : "Mulai sesi pertamamu";

  const recent = workouts.slice(0, 3);
  $("#recentList").innerHTML = recent.length ? recent.map((workout) => `
    <div class="recent-item"><div><strong>${escapeHTML(workout.name)}</strong><small>${formatDate(workout.date)} • ${workout.exercises.length} gerakan</small></div><span class="history-volume">${formatNumber(getVolume(workout))} kg</span></div>
  `).join("") : emptyMarkup("◷", "Belum ada aktivitas", "Latihan yang kamu simpan akan muncul di sini.");

  $("#historyList").innerHTML = workouts.length ? workouts.map((workout) => `
    <article class="history-item"><div><strong>${escapeHTML(workout.name)}</strong><small>${formatDate(workout.date)} • ${workout.exercises.map((exercise) => escapeHTML(exercise.name)).join(", ")}</small></div><span class="history-volume">${formatNumber(getVolume(workout))} kg</span></article>
  `).join("") : emptyMarkup("▤", "Riwayat masih kosong", "Sesi latihan pertamamu akan tercatat di sini.");
}

function emptyMarkup(icon, title, description) {
  return `<div class="empty-state"><span class="empty-icon">${icon}</span><strong>${title}</strong><p>${description}</p></div>`;
}

$("#todayLabel").textContent = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
$("#addExercise").addEventListener("click", () => addExercise());
workoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#workoutName").value.trim();
  const cards = [...exerciseList.querySelectorAll(".exercise-card")];
  const exercises = cards.map((card) => ({
    name: card.querySelector(".exercise-name").value.trim(),
    weight: Number(card.querySelector(".exercise-weight").value),
    reps: Number(card.querySelector(".exercise-reps").value)
  }));

  if (!name || !exercises.length || exercises.some((item) => !item.name || !Number.isFinite(item.weight) || item.weight < 0 || !Number.isInteger(item.reps) || item.reps < 1)) {
    $("#formMessage").textContent = "Periksa kembali nama sesi dan detail setiap gerakan.";
    return;
  }

  workouts.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), name, date: new Date().toISOString(), exercises });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
  } catch {
    workouts.shift();
    $("#formMessage").textContent = "Penyimpanan browser penuh atau tidak tersedia. Sesi belum tersimpan.";
    return;
  }

  workoutForm.reset();
  exerciseList.innerHTML = "";
  addExercise();
  $("#formMessage").textContent = "Sesi latihan berhasil disimpan.";
  render();
});

addExercise();
render();