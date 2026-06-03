import { useState } from 'react';
import MedicalReport from './MedicalReport';

import {
  FiAlertTriangle,
  FiCheckCircle,
  FiInfo,
  FiFileText
} from 'react-icons/fi';

export default function ResultCard({ data, onReset, onNotify }) {
  const [showReport, setShowReport] = useState(false);

  const riskBorderColor =
    data.risk === 'High' ? '#fca5a5' :
      data.risk === 'Medium' ? '#fcd34d' :
        '#86efac';

  const riskBg =
    data.risk === 'High' ? '#fff8f8' :
      data.risk === 'Medium' ? '#fffdf0' :
        '#f8fff9';

  const barGradient =
    data.risk === 'High'
      ? 'linear-gradient(90deg,#f87171,#dc2626)'
      : data.risk === 'Medium'
        ? 'linear-gradient(90deg,#fcd34d,#d97706)'
        : 'linear-gradient(90deg,#6ee7b7,#059669)';

  const handleViewReport = () => {
    setShowReport(true);
    onNotify?.(`Report opened for ${data.patientName}`, 'report');
  };

  const StatusIcon = data.isDiabetic ? FiAlertTriangle : FiCheckCircle;

  return (
    <div className="fade-in" style={{ padding: '22px 26px', maxWidth: 700 }}>

      {showReport && (
        <MedicalReport
          data={data}
          onClose={() => setShowReport(false)}
          onNotify={onNotify}
        />
      )}

      <div style={{
        borderRadius: 20,
        padding: 26,
        border: `2px solid ${riskBorderColor}`,
        background: riskBg,
        boxShadow: '0 8px 30px rgba(0,0,0,0.07)'
      }}>

        {/* STATUS */}
        <div className="text-center mb-4">

          <div style={{ fontSize: 52, marginBottom: 8 }}>
            <StatusIcon color={data.isDiabetic ? '#ef4444' : '#10b981'} />
          </div>

          <h2 style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 900,
            color: 'var(--text-dark)',
            fontFamily: 'var(--font-display)'
          }}>
            {data.result}
          </h2>

          <p style={{ margin: '5px 0 0', color: 'var(--text-muted)', fontSize: 13 }}>
            Prediction for <strong>{data.patientName}</strong>
          </p>
        </div>

        {/* STATS */}
        <div className="row g-3 mb-4">
          {[
            { label: 'Probability', value: `${data.probability}%`, color: 'var(--teal-700)' },
            {
              label: 'Risk Level',
              value: data.risk,
              color:
                data.risk === 'High' ? '#dc2626' :
                  data.risk === 'Medium' ? '#d97706' :
                    '#059669'
            },
            { label: 'Date & Time', value: data.datetime, color: 'var(--text-muted)' },
          ].map(c => (
            <div className="col-4" key={c.label}>
              <div style={{
                textAlign: 'center',
                background: 'rgba(255,255,255,0.75)',
                borderRadius: 11,
                padding: '12px 8px'
              }}>
                <p style={{
                  margin: 0,
                  fontSize: 10,
                  color: '#94a3b8',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em'
                }}>
                  {c.label}
                </p>

                <p style={{
                  margin: '5px 0 0',
                  fontSize: 15,
                  fontWeight: 900,
                  color: c.color,
                  fontFamily: 'var(--font-display)'
                }}>
                  {c.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* PROGRESS BAR */}
        <div className="mb-4">
          <div className="d-flex justify-content-between mb-1"
            style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600 }}>

            <span>Risk Probability</span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              color: 'var(--teal-600)',
              fontWeight: 800
            }}>
              {data.probability}%
            </span>
          </div>

          <div style={{
            height: 10,
            borderRadius: 5,
            background: 'rgba(0,0,0,0.06)',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              borderRadius: 5,
              width: `${data.probability}%`,
              background: barGradient,
              transition: 'width 1s ease'
            }} />
          </div>
        </div>

        {/* DISCLAIMER */}
        <div style={{
          background: 'rgba(255,255,255,0.6)',
          borderRadius: 11,
          padding: '11px 14px',
          fontSize: 12,
          color: '#374151',
          marginBottom: 18,
          display: 'flex',
          gap: 6,
          alignItems: 'flex-start'
        }}>
          <FiInfo style={{ marginTop: 2 }} />
          <span>
            <strong>Disclaimer:</strong> This is an AI-based prediction for educational purposes only. Always consult a qualified physician for diagnosis.
          </span>
        </div>

        {/* BUTTONS */}
        <div className="d-flex gap-3">
          <button className="btn-teal flex-grow-1" onClick={onReset}>
            New Prediction
          </button>

          <button
            className="btn-teal-outline flex-grow-1 d-flex align-items-center justify-content-center gap-2"
            onClick={handleViewReport}
          >
            <FiFileText size={14} />
            View Full Report
          </button>
        </div>

      </div>
    </div>
  );
}