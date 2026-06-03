import { getLS } from '../utils/helpers';
import StatCard from '../components/StatCard';

import {
  FiAlertTriangle,
  FiCheckCircle,
  FiActivity,
  FiPlus,
  FiCpu
} from 'react-icons/fi';

export default function Dashboard({ onNav }) {
  const history = getLS('predictionHistory', []);
  const total = history.length;
  const high = history.filter(h => h.risk === 'High').length;
  const medium = history.filter(h => h.risk === 'Medium').length;
  const low = history.filter(h => h.risk === 'Low').length;
  const recent = [...history].reverse().slice(0, 5);

  return (
    <div className="fade-in" style={{ padding: '22px 26px' }}>

      {/* STAT CARDS */}
      <div className="row g-3 mb-4">

        <div className="col-lg-3 col-md-6">
          <StatCard
            title="Total Predictions"
            value={total}
            icon={<FiActivity size={18} />}
            gradientClass="stat-teal"
            subtext={total > 0 ? `${total} records` : 'Start predicting'}
            iconBg="rgba(13,148,136,0.12)"
          />
        </div>

        <div className="col-lg-3 col-md-6">
          <StatCard
            title="High Risk Patients"
            value={high}
            icon={<FiAlertTriangle size={18} />}
            gradientClass="stat-red"
            subtext={high > 0 && total > 0 ? `${Math.round((high / total) * 100)}% of total` : 'None detected'}
            iconBg="rgba(239,68,68,0.1)"
          />
        </div>

        <div className="col-lg-3 col-md-6">
          <StatCard
            title="Low Risk Patients"
            value={low}
            icon={<FiCheckCircle size={18} />}
            gradientClass="stat-green"
            subtext={low > 0 && total > 0 ? `${Math.round((low / total) * 100)}% of total` : 'None detected'}
            iconBg="rgba(5,150,105,0.1)"
          />
        </div>

        <div className="col-lg-3 col-md-6">
          <StatCard
            title="Accuracy Score"
            value={total > 0 ? '91%' : '—'}
            icon={<FiCpu size={18} />}
            gradientClass="stat-blue"
            subtext="ML Model v1.0"
            iconBg="rgba(13,148,136,0.12)"
          />
        </div>

      </div>

      <div className="row g-3">

        {/* RECENT */}
        <div className="col-lg-8">
          <div className="da-card h-100" style={{ padding: 20 }}>

            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>
                Recent Predictions
              </h3>

              <button
                className="btn-teal-outline"
                style={{ fontSize: 12, padding: '5px 14px' }}
                onClick={() => onNav('history')}
              >
                View All
              </button>
            </div>

            {recent.length === 0 ? (
              <div className="text-center py-5" style={{ color: '#94a3b8' }}>
                <FiCpu size={40} style={{ marginBottom: 10 }} />
                <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>
                  No predictions yet
                </p>
                <p style={{ margin: '5px 0 14px', fontSize: 12.5 }}>
                  Run your first prediction to see results here
                </p>
                <button className="btn-teal" onClick={() => onNav('predict')}>
                  <FiPlus style={{ marginRight: 6 }} />
                  Start Predicting
                </button>
              </div>
            ) : (
              <div className="d-flex flex-column gap-2">
                {recent.map((p, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 13px',
                      borderRadius: 11,
                      background: 'var(--teal-50)',
                      border: '1px solid var(--teal-100)'
                    }}
                  >

                    <div className="d-flex align-items-center gap-3">

                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 10,
                          background: p.isDiabetic ? '#fef2f2' : '#f0fdf4',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {p.isDiabetic
                          ? <FiAlertTriangle color="#ef4444" />
                          : <FiCheckCircle color="#10b981" />
                        }
                      </div>

                      <div>
                        <p style={{ margin: 0, fontWeight: 700, fontSize: 13 }}>
                          {p.patientName}
                        </p>
                        <p style={{ margin: 0, fontSize: 11, color: '#94a3b8' }}>
                          {p.datetime}
                        </p>
                      </div>

                    </div>

                    <div className="text-end">
                      <span className={p.isDiabetic ? 'tag tag-diabetic' : 'tag tag-nondiabetic'}>
                        {p.result}
                      </span>
                      <p style={{
                        margin: '3px 0 0',
                        fontSize: 11,
                        color: 'var(--teal-600)',
                        fontWeight: 800
                      }}>
                        {p.probability}%
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* SIDE PANEL */}
        <div className="col-lg-4">

          <div className="d-flex flex-column gap-3">

            {/* CTA */}
            <div style={{
              background: 'linear-gradient(135deg,#0a4a44,#0d9488)',
              borderRadius: 16,
              padding: 20,
              color: 'white'
            }}>
              <h3 style={{ margin: '0 0 6px', fontSize: 15, fontWeight: 800 }}>
                Quick Prediction
              </h3>

              <p style={{ margin: '0 0 14px', fontSize: 12.5, opacity: 0.85 }}>
                Run a new diabetes risk assessment
              </p>

              <button
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.3)',
                  padding: '9px 16px',
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: 13,
                  width: '100%'
                }}
                onClick={() => onNav('predict')}
              >
                <FiPlus style={{ marginRight: 6 }} />
                New Prediction
              </button>
            </div>

            {/* RISK DISTRIBUTION */}
            <div className="da-card" style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 14px', fontSize: 14, fontWeight: 800 }}>
                Risk Distribution
              </h3>

              {total === 0 ? (
                <p className="text-center" style={{ color: '#94a3b8', fontSize: 13 }}>
                  No data yet
                </p>
              ) : (
                <div className="d-flex flex-column gap-3">

                  {[
                    { label: 'High Risk', count: high, color: '#ef4444' },
                    { label: 'Medium Risk', count: medium, color: '#f59e0b' },
                    { label: 'Low Risk', count: low, color: '#10b981' },
                  ].map(r => (
                    <div key={r.label}>
                      <div className="d-flex justify-content-between mb-1">
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{r.label}</span>
                        <span style={{ fontSize: 12, fontWeight: 800, color: r.color }}>
                          {r.count} ({Math.round((r.count / total) * 100)}%)
                        </span>
                      </div>

                      <div style={{ height: 7, borderRadius: 4, background: '#f1f5f9' }}>
                        <div style={{
                          height: '100%',
                          width: `${Math.round((r.count / total) * 100)}%`,
                          background: r.color,
                          borderRadius: 4
                        }} />
                      </div>
                    </div>
                  ))}

                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}