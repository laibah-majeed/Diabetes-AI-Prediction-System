import { useState } from 'react';
import { predictDiabetes, setLS, getLS, formatDateTime } from '../utils/helpers';
import ResultCard from './ResultCard';

import {
  FiUser,
  FiActivity,
  FiAlertTriangle,
  FiCpu,
  FiSearch
} from 'react-icons/fi';

const initialForm = {
  patientName: '', gender: 'Male', age: '',
  glucose: '', bloodPressure: '', bmi: '',
  insulin: '', skinThickness: '', dpf: '',
  cholesterol: '', bloodSugar: '',
};

function Field({ label, id, type = 'number', placeholder, value, onChange, error, hint, required }) {
  return (
    <div className="mb-2">
      <label htmlFor={id} style={{ fontSize: 11.5, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 4 }}>
        {label}{required && <span style={{ color: '#ef4444' }}> *</span>}
      </label>

      <input
        id={id}
        className={`da-input${error ? ' is-invalid' : ''}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

      {error && (
        <div style={{ fontSize: 11, color: '#ef4444', marginTop: 3, display: 'flex', gap: 6, alignItems: 'center' }}>
          <FiAlertTriangle size={12} />
          {error}
        </div>
      )}

      {hint && !error && (
        <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
          {hint}
        </div>
      )}
    </div>
  );
}

export default function PredictionForm({ onNotify }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const update = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    setErrors(err => ({ ...err, [field]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.patientName.trim()) e.patientName = 'Patient name is required';
    if (!form.age || Number(form.age) < 1) e.age = 'Enter a valid age';
    if (!form.glucose || Number(form.glucose) < 1) e.glucose = 'Glucose is required';
    if (!form.bloodPressure || Number(form.bloodPressure) < 1) e.bloodPressure = 'Blood pressure is required';
    if (!form.bmi || Number(form.bmi) < 1) e.bmi = 'BMI is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePredict = async () => {
    if (!validate()) return;

    setLoading(true);
    setApiError('');

    try {
      const pred = await predictDiabetes({
        gender: form.gender,
        glucose: Number(form.glucose),
        bmi: Number(form.bmi),
        age: Number(form.age),
        insulin: Number(form.insulin || 0),
        bloodPressure: Number(form.bloodPressure || 0),
        dpf: Number(form.dpf || 0),
        skinThickness: Number(form.skinThickness || 0),
        cholesterol: Number(form.cholesterol || 0),
        bloodSugar: Number(form.bloodSugar || 0),
      });

      const entry = { ...form, ...pred, datetime: formatDateTime() };
      const history = getLS('predictionHistory', []);
      setLS('predictionHistory', [...history, entry]);
      setResult(entry);

      onNotify?.(
        `Prediction complete for ${form.patientName} — ${pred.result} (${pred.probability}% · ${pred.risk} Risk)`,
        'prediction'
      );

    } catch (err) {
      setApiError(
        <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <FiAlertTriangle />
          Backend se connect nahi ho saka. Ensure FastAPI server is running (localhost:8000)
        </span>
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setForm(initialForm);
    setErrors({});
    setApiError('');
  };

  if (result) return <ResultCard data={result} onReset={handleReset} onNotify={onNotify} />;

  return (
    <div className="fade-in" style={{ padding: '22px 26px' }}>
      <div className="da-card" style={{ overflow: 'hidden' }}>

        {/* HEADER */}
        <div style={{
          padding: '16px 22px',
          borderBottom: '1px solid var(--teal-100)',
          background: 'linear-gradient(135deg,var(--teal-50),#f8fffe)'
        }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: 'var(--text-dark)' }}>
            Patient Information & Medical Inputs
          </h3>

          <p style={{ margin: '3px 0 0', fontSize: 12.5, color: 'var(--text-muted)' }}>
            Fields marked <span style={{ color: '#ef4444' }}>*</span> are required
          </p>
        </div>

        <div style={{ padding: '22px 24px' }}>

          {/* API ERROR */}
          {apiError && (
            <div style={{
              background: '#fef2f2',
              border: '1px solid #fca5a5',
              borderRadius: 8,
              padding: '10px 14px',
              marginBottom: 16,
              fontSize: 13,
              color: '#dc2626',
              display: 'flex',
              gap: 6,
              alignItems: 'center'
            }}>
              {apiError}
            </div>
          )}

          {/* PATIENT SECTION */}
          <div className="mb-4">

            <div style={{
              fontSize: 11.5,
              fontWeight: 800,
              color: 'var(--teal-600)',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              marginBottom: 12,
              borderLeft: '3px solid var(--teal-400)',
              paddingLeft: 9,
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}>
              <FiUser />
              Patient Information
            </div>

            <div className="row g-3">

              <div className="col-md-4">
                <Field
                  label="Full Name"
                  id="patientName"
                  type="text"
                  placeholder="e.g. Ali Hassan"
                  value={form.patientName}
                  onChange={update('patientName')}
                  error={errors.patientName}
                  required
                />
              </div>

              <div className="col-md-4 mb-2">
                <label style={{ fontSize: 11.5, fontWeight: 700 }}>Gender</label>
                <select className="da-input" value={form.gender} onChange={update('gender')}>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="col-md-4">
                <Field
                  label="Age"
                  id="age"
                  placeholder="e.g. 45"
                  value={form.age}
                  onChange={update('age')}
                  error={errors.age}
                  hint="Years"
                  required
                />
              </div>

            </div>
          </div>

          {/* MEDICAL SECTION */}
          <div>

            <div style={{
              fontSize: 11.5,
              fontWeight: 800,
              color: 'var(--teal-600)',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              marginBottom: 12,
              borderLeft: '3px solid var(--teal-400)',
              paddingLeft: 9,
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}>
              <FiActivity />
              Medical Values
            </div>

            <div className="row g-3">

              <div className="col-md-3 col-sm-6">
                <Field label="Glucose Level" id="glucose" placeholder="e.g. 120" value={form.glucose} onChange={update('glucose')} error={errors.glucose} hint="mg/dL — Normal: 70–99" required />
              </div>

              <div className="col-md-3 col-sm-6">
                <Field label="Blood Pressure" id="bloodPressure" placeholder="e.g. 80" value={form.bloodPressure} onChange={update('bloodPressure')} error={errors.bloodPressure} hint="mmHg (diastolic)" required />
              </div>

              <div className="col-md-3 col-sm-6">
                <Field label="BMI" id="bmi" placeholder="e.g. 28.5" value={form.bmi} onChange={update('bmi')} error={errors.bmi} hint="Body Mass Index" required />
              </div>

              <div className="col-md-3 col-sm-6">
                <Field label="Insulin" id="insulin" placeholder="e.g. 80" value={form.insulin} onChange={update('insulin')} hint="µU/mL (optional)" />
              </div>

              <div className="col-md-3 col-sm-6">
                <Field label="Skin Thickness" id="skinThickness" placeholder="e.g. 20" value={form.skinThickness} onChange={update('skinThickness')} hint="mm (optional)" />
              </div>

              <div className="col-md-3 col-sm-6">
                <Field label="DPF" id="dpf" placeholder="e.g. 0.47" value={form.dpf} onChange={update('dpf')} hint="Genetic risk score" />
              </div>

              <div className="col-md-3 col-sm-6">
                <Field label="Cholesterol" id="cholesterol" placeholder="e.g. 200" value={form.cholesterol} onChange={update('cholesterol')} hint="mg/dL" />
              </div>

              <div className="col-md-3 col-sm-6">
                <Field label="Blood Sugar" id="bloodSugar" placeholder="e.g. 95" value={form.bloodSugar} onChange={update('bloodSugar')} hint="Fasting glucose" />
              </div>

            </div>
          </div>

          {/* BUTTONS */}
          <div className="d-flex gap-3 mt-4">

            <button className="btn-teal" onClick={handlePredict} disabled={loading} style={{ minWidth: 170 }}>
              {loading ? (
                <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <FiCpu />
                  Analyzing...
                </span>
              ) : (
                <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <FiSearch />
                  Run Prediction
                </span>
              )}
            </button>

            <button className="btn-teal-outline" onClick={() => { setForm(initialForm); setErrors({}); setApiError(''); }}>
              Clear
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}