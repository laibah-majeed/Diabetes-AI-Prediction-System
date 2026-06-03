// ── LocalStorage helpers ─────────────────────────────────────────────────────
export const getLS = (key, fallback = null) => {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
};

export const setLS = (key, val) => {
  localStorage.setItem(key, JSON.stringify(val));
};

export const removeLS = (key) => localStorage.removeItem(key);

// ── REAL ML Prediction — FastAPI se ─────────────────────────────────────────
export async function predictDiabetes({ glucose, bmi, age, insulin, bloodPressure, dpf, skinThickness, cholesterol, bloodSugar, gender }) {
  const response = await fetch("http://localhost:8000/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      gender: gender === 'Male' ? 1 : 0,
      glucose: Number(glucose),
      bloodPressure: Number(bloodPressure),
      bmi: Number(bmi),
      age: Number(age),
      insulin: Number(insulin || 0),
      dpf: Number(dpf || 0),
      skinThickness: Number(skinThickness || 0),
      cholesterol: Number(cholesterol || 0),
      bloodSugar: Number(bloodSugar || 0),
    }),
  });

  if (!response.ok) throw new Error("Backend se response nahi aaya");

  const data = await response.json();
  return data;
}

// ── Date formatting ──────────────────────────────────────────────────────────
export const formatDateTime = () =>
  new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

export const formatDate = () =>
  new Date().toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });

export const generateReportNo = () => {
  const d = new Date();
  const rand = String(Math.floor(Math.random() * 9000) + 1000);
  return `DAI-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${rand}`;
};