import { useState } from 'react';
import { getLS, setLS } from '../utils/helpers';
import { Icons } from './Icons';
import MedicalReport from './MedicalReport';

export default function HistoryTable() {
  const [history, setHistory]   = useState(() => getLS('predictionHistory', []).slice().reverse());
  const [search, setSearch]     = useState('');
  const [selected, setSelected] = useState(null);

  const deleteOne = (displayIdx) => {
    const raw = getLS('predictionHistory', []);
    raw.splice(raw.length - 1 - displayIdx, 1);
    setLS('predictionHistory', raw);
    setHistory(raw.slice().reverse());
  };

  const clearAll = () => {
    if (!window.confirm('Delete all prediction history? This cannot be undone.')) return;
    setLS('predictionHistory', []);
    setHistory([]);
  };

  const filtered = history.filter(h =>
    h.patientName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fade-in" style={{ padding: '22px 26px' }}>
      {selected && <MedicalReport data={selected} onClose={() => setSelected(null)} />}

      <div className="da-card" style={{ overflow: 'hidden' }}>

        {/* Header */}
        <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--teal-100)' }}>
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
            <div>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: 'var(--text-dark)', fontFamily: 'var(--font-display)' }}>
                Prediction History
              </h3>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: 'var(--text-muted)' }}>
                {history.length} record{history.length !== 1 ? 's' : ''} stored locally
              </p>
            </div>
            <div className="d-flex gap-2 align-items-center">
              {/* Search */}
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }}>
                  <Icons.Search size={13} />
                </span>
                <input
                  className="da-input"
                  placeholder="Search patient…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{ paddingLeft: 30, width: 180, padding: '8px 12px 8px 30px' }}
                />
              </div>
              {history.length > 0 && (
                <button className="btn-danger-soft d-flex align-items-center gap-1" onClick={clearAll}>
                  <Icons.Trash size={12} /> Clear All
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Table or empty state */}
        {filtered.length === 0 ? (
          <div className="text-center py-5" style={{ color: '#94a3b8' }}>
            <div style={{ fontSize: 44, marginBottom: 10 }}>{history.length === 0 ? '🔬' : '🔍'}</div>
            <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>
              {history.length === 0 ? 'No predictions yet' : 'No results found'}
            </p>
            <p style={{ margin: '5px 0 0', fontSize: 12.5 }}>
              {history.length === 0 ? 'Run your first prediction to build history' : 'Try a different search term'}
            </p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="da-table w-100" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['#', 'Patient Name', 'Age', 'Glucose', 'BMI', 'Diagnosis', 'Probability', 'Risk', 'Date', 'Actions'].map(h => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={i}>
                    <td style={{ color: '#94a3b8', fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>
                      {String(i + 1).padStart(2, '0')}
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--text-dark)' }}>{p.patientName}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{p.age}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: Number(p.glucose) > 99 ? '#dc2626' : '#059669' }}>
                      {p.glucose}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: Number(p.bmi) > 24.9 ? '#dc2626' : '#059669' }}>
                      {p.bmi}
                    </td>
                    <td>
                      <span className={p.isDiabetic ? 'tag tag-diabetic' : 'tag tag-nondiabetic'}>
                        {p.result}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, color: 'var(--teal-600)' }}>
                      {p.probability}%
                    </td>
                    <td>
                      <span className={`tag tag-${p.risk.toLowerCase()}`}>{p.risk}</span>
                    </td>
                    <td style={{ fontSize: 11, color: '#94a3b8', whiteSpace: 'nowrap' }}>{p.datetime}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          style={{ background: 'var(--teal-50)', color: 'var(--teal-600)', border: 'none', borderRadius: 8, padding: '5px 10px', fontSize: 11.5, fontWeight: 700, cursor: 'pointer' }}
                          onClick={() => setSelected(p)}
                        >
                          Report
                        </button>
                        <button className="btn-danger-soft d-flex align-items-center" style={{ padding: '5px 9px' }} onClick={() => deleteOne(i)}>
                          <Icons.Trash size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
