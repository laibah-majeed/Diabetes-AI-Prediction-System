import { useRef } from 'react';
import { generateReportNo, formatDate } from '../utils/helpers';
import { Icons } from './Icons';

function getFlag(val, low, high, criticalHigh) {
  if (val === '' || val === null || val === undefined) return null;
  const n = Number(val);
  if (isNaN(n)) return null;
  if (criticalHigh && n >= criticalHigh) return 'HH';
  if (n > high) return 'H';
  if (n < low) return 'L';
  return 'N';
}

function FlagBadge({ flag }) {
  if (!flag) return null;
  const cls = flag === 'N' ? 'flag-n' : flag === 'H' ? 'flag-h' : flag === 'HH' ? 'flag-hh' : 'flag-l';
  return <span className={cls}>{flag}</span>;
}

function ValueCell({ val, flag }) {
  if (val === '' || val === null || val === undefined) return <td style={{ color: '#94a3b8', fontStyle: 'italic', fontSize: 12 }}>—</td>;
  const cls =
    flag === 'N' ? 'report-value-normal' :
      flag === 'H' || flag === 'HH' ? 'report-value-high' :
        flag === 'L' ? 'report-value-low' : '';
  return <td className={cls} style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>{val}</td>;
}

export default function MedicalReport({ data, onClose, onNotify }) {
  const reportRef = useRef(null);
  const reportNo = generateReportNo();
  const dateStr = formatDate();
  const timeStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  const rows = [
    { test: 'Glucose Level', result: data.glucose, unit: 'mg/dL', ref: '70 – 99', flag: getFlag(data.glucose, 70, 99, 200) },
    { test: 'Blood Pressure (Diastolic)', result: data.bloodPressure, unit: 'mmHg', ref: '< 80', flag: getFlag(data.bloodPressure, 0, 79, 110) },
    { test: 'Body Mass Index (BMI)', result: data.bmi, unit: 'kg/m²', ref: '18.5 – 24.9', flag: data.bmi < 18.5 ? 'L' : data.bmi > 29.9 ? (data.bmi > 39.9 ? 'HH' : 'H') : 'N' },
    ...(data.insulin ? [{ test: 'Insulin', result: data.insulin, unit: 'µU/mL', ref: '2 – 25', flag: getFlag(data.insulin, 2, 25, 300) }] : []),
    ...(data.skinThickness ? [{ test: 'Skin Thickness (Triceps)', result: data.skinThickness, unit: 'mm', ref: '10 – 40', flag: getFlag(data.skinThickness, 10, 40, null) }] : []),
    ...(data.dpf ? [{ test: 'Diabetes Pedigree Function', result: data.dpf, unit: '—', ref: '0.08 – 2.42', flag: Number(data.dpf) > 0.8 ? 'H' : 'N' }] : []),
    ...(data.cholesterol ? [{ test: 'Total Cholesterol', result: data.cholesterol, unit: 'mg/dL', ref: '< 200', flag: getFlag(data.cholesterol, 0, 199, 240) }] : []),
    ...(data.bloodSugar ? [{ test: 'Blood Sugar Fasting', result: data.bloodSugar, unit: 'mg/dL', ref: '70 – 100', flag: getFlag(data.bloodSugar, 70, 100, 126) }] : []),
  ];

  // PDF download using print-to-pdf in a new window
  const handleDownload = () => {
    const content = reportRef.current.innerHTML;
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>DiabetesAI_Report_${reportNo}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Segoe UI', Arial, sans-serif; background: white; color: #1e293b; }
            .report-content { padding: 32px 40px; max-width: 800px; margin: 0 auto; }
            .header-bar { border-bottom: 3px solid #0d9488; padding-bottom: 16px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-start; }
            .logo-title { font-size: 24px; font-weight: 900; color: #0d9488; letter-spacing: -0.5px; }
            .logo-sub { font-size: 10px; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; }
            .report-title { text-align: right; }
            .report-title h2 { font-size: 13px; font-weight: 800; color: #0d9488; text-transform: uppercase; letter-spacing: 0.04em; }
            .report-title p { font-size: 11px; color: #64748b; margin-top: 3px; }
            .patient-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 16px; margin-bottom: 20px; }
            .patient-row { display: flex; gap: 32px; flex-wrap: wrap; }
            .patient-field { display: flex; gap: 8px; font-size: 12px; }
            .patient-field .lbl { font-weight: 700; color: #64748b; min-width: 60px; }
            .patient-field .val { font-weight: 600; color: #1e293b; }
            .section-title { font-size: 11px; font-weight: 800; color: #0d9488; text-transform: uppercase; letter-spacing: 0.07em; border-left: 3px solid #14b8a6; padding-left: 10px; margin-bottom: 10px; margin-top: 18px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th { background: #f0fdfa; color: #0d9488; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 8px 10px; border-bottom: 2px solid #99f6e4; text-align: left; }
            td { padding: 7px 10px; font-size: 12.5px; border-bottom: 1px solid #f1f5f9; }
            tr:nth-child(even) td { background: #fafafa; }
            .val-normal { color: #059669; font-weight: 700; font-family: monospace; }
            .val-high { color: #dc2626; font-weight: 700; font-family: monospace; }
            .val-low { color: #d97706; font-weight: 700; font-family: monospace; }
            .flag { display: inline-block; padding: 2px 7px; border-radius: 4px; font-size: 10px; font-weight: 800; }
            .flag-n { background: #dcfce7; color: #166534; }
            .flag-h { background: #fee2e2; color: #991b1b; }
            .flag-hh { background: #7f1d1d; color: white; }
            .flag-l { background: #fef9c3; color: #854d0e; }
            .result-box { border-radius: 10px; padding: 16px 20px; margin-bottom: 20px; }
            .result-box.diabetic { border: 2px solid #fca5a5; background: #fff8f8; }
            .result-box.normal { border: 2px solid #86efac; background: #f8fff9; }
            .result-grid { display: flex; gap: 16px; margin-bottom: 14px; }
            .result-item { flex: 1; text-align: center; background: rgba(255,255,255,0.75); border-radius: 8px; padding: 10px; }
            .result-item .rlbl { font-size: 10px; color: #94a3b8; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 5px; }
            .result-item .rval { font-size: 18px; font-weight: 900; }
            .prob-bar-wrap { margin-top: 6px; }
            .prob-bar-labels { display: flex; justify-content: space-between; font-size: 10px; color: #94a3b8; margin-bottom: 3px; }
            .prob-bar-bg { height: 10px; border-radius: 5px; background: #e2e8f0; overflow: hidden; }
            .prob-bar-fill { height: 100%; border-radius: 5px; }
            .interp-box { font-size: 12px; color: #374151; line-height: 1.75; padding: 12px 16px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 16px; }
            
            .footer { border-top: 1.5px solid #e2e8f0; padding-top: 14px; display: flex; justify-content: space-between; align-items: flex-end; }
            .disclaimer { font-size: 10.5px; color: #94a3b8; line-height: 1.6; max-width: 75%; }
            .signature { text-align: right; border-top: 1px solid #374151; padding-top: 6px; font-size: 11px; }
            @media print {
              @page { size: A4; margin: 0; }
              body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
              .report-content { padding: 24px 32px; }
            }
          </style>
        </head>
        <body>
          <div class="report-content">
            <!-- Header -->
            <div class="header-bar">
              <div>
                <div class="logo-title">DiabetesAI</div>
                <div class="logo-sub">AI-Powered Prediction System v1.0</div>
              </div>
              <div class="report-title">
                <h2>Diabetes Risk Assessment Report</h2>
                <p>Report No: <strong>${reportNo}</strong></p>
                <p>Date: ${dateStr} &nbsp;|&nbsp; Time: ${timeStr}</p>
              </div>
            </div>

            <!-- Patient Details -->
            <div class="patient-box">
              <div class="patient-row">
                <div class="patient-field"><span class="lbl">NAME</span><span class="val">: ${data.patientName}</span></div>
                <div class="patient-field"><span class="lbl">AGE</span><span class="val">: ${data.age} Years</span></div>
                <div class="patient-field"><span class="lbl">GENDER</span><span class="val">: ${data.gender}</span></div>
              </div>
              <div style="border-top: 1px dashed #e2e8f0; margin-top: 8px; padding-top: 8px;">
                <div class="patient-row">
                  <div class="patient-field"><span class="lbl">REF BY</span><span class="val">: DiabetesAI Prediction Engine</span></div>
                  <div class="patient-field"><span class="lbl">DATE</span><span class="val">: ${dateStr}</span></div>
                </div>
              </div>
            </div>

            <!-- Medical Table -->
            <div class="section-title">Medical Input Values</div>
            <table>
              <thead>
                <tr>
                  <th style="width:38%">Tests / Parameters</th>
                  <th style="width:15%;text-align:center">Results</th>
                  <th style="width:13%;text-align:center">Unit</th>
                  <th style="width:22%;text-align:center">Reference Range</th>
                  <th style="width:12%;text-align:center">Status</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <td>${r.test}</td>
                    <td style="text-align:center" class="${r.flag === 'N' ? 'val-normal' : r.flag === 'H' || r.flag === 'HH' ? 'val-high' : r.flag === 'L' ? 'val-low' : ''}">${r.result ?? '—'}</td>
                    <td style="text-align:center;color:#64748b;font-size:12px">${r.unit}</td>
                    <td style="text-align:center;font-family:monospace;font-size:12px">${r.ref}</td>
                    <td style="text-align:center">${r.flag ? `<span class="flag flag-${r.flag.toLowerCase()}">${r.flag}</span>` : '—'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>

            <!-- Result -->
            <div class="section-title">Prediction Result</div>
            <div class="result-box ${data.isDiabetic ? 'diabetic' : 'normal'}">
              <div class="result-grid">
                <div class="result-item">
                  <div class="rlbl">Diagnosis</div>
                  <div class="rval" style="color:${data.isDiabetic ? '#dc2626' : '#059669'}">${data.result}</div>
                </div>
                <div class="result-item">
                  <div class="rlbl">Probability</div>
                  <div class="rval" style="color:#0d9488">${data.probability}%</div>
                </div>
                <div class="result-item">
                  <div class="rlbl">Risk Level</div>
                  <div class="rval" style="color:${data.risk === 'High' ? '#dc2626' : data.risk === 'Medium' ? '#d97706' : '#059669'}">${data.risk}</div>
                </div>
              </div>
              <div class="prob-bar-wrap">
                <div class="prob-bar-labels">
                  <span>Risk Probability Indicator</span>
                  <span style="color:#0d9488;font-weight:700">${data.probability}%</span>
                </div>
                <div class="prob-bar-bg">
                  <div class="prob-bar-fill" style="width:${data.probability}%;background:${data.risk === 'High' ? 'linear-gradient(90deg,#f87171,#dc2626)' : data.risk === 'Medium' ? 'linear-gradient(90deg,#fcd34d,#d97706)' : 'linear-gradient(90deg,#6ee7b7,#059669)'}"></div>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:10px;color:#94a3b8;margin-top:3px">
                  <span>0%</span><span style="color:#059669">Low (&lt;30%)</span><span style="color:#d97706">Medium (30–58%)</span><span style="color:#dc2626">High (&gt;58%)</span><span>100%</span>
                </div>
              </div>
            </div>

            <!-- Interpretation -->
            <div class="section-title">Clinical Interpretation</div>
            <div class="interp-box">
              ${data.isDiabetic
        ? "The patient's clinical parameters — including elevated glucose levels, BMI, and other contributing factors — indicate a significant probability of diabetes mellitus. It is strongly recommended to refer this patient to an endocrinologist for confirmatory HbA1c testing and a comprehensive diabetes management plan. Immediate lifestyle modifications including dietary changes and increased physical activity are advised."
        : "Based on the analyzed clinical parameters, the patient demonstrates a low risk profile for diabetes mellitus at this time. Current glucose levels, BMI, and associated markers are within acceptable ranges. It is recommended to maintain a healthy lifestyle, conduct periodic blood glucose monitoring, and schedule a follow-up assessment annually."}
            </div>

            <!-- Footer -->
            <div class="footer">
              <div class="disclaimer">
                <span style="color:#ef4444;font-weight:700">⚠ DISCLAIMER:</span>
                This report is generated by an AI-based prediction system for <strong>educational and research purposes only</strong>.
                It does <strong>not</strong> constitute a formal medical diagnosis. Please consult a qualified and licensed physician for clinical evaluation and treatment.
              </div>
              <div class="signature">
                <div style="font-weight:800">DiabetesAI System</div>
                <div style="color:#94a3b8;font-size:10px">AI-Generated Report</div>
              </div>
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() { window.close(); };
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
    onNotify?.(`Report PDF downloaded for ${data.patientName}`, 'download');
  };

  const handlePrint = () => { window.print(); onNotify?.(`Report printed for ${data.patientName}`, 'report'); };

  return (
    <div className="report-modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="report-body" id="printable-report" ref={reportRef}>

        {/* Action bar */}
        <div className="no-print d-flex align-items-center justify-content-between px-4 py-2" style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <span style={{ fontWeight: 700, color: '#374151', fontSize: 13 }}>Clinical Prediction Report Preview</span>
          <div className="d-flex gap-2">
            {/* <button className="btn-teal-outline d-flex align-items-center gap-2" onClick={handlePrint} style={{ fontSize: 12, padding: '6px 14px' }}>
              <Icons.Print size={13} /> Print
            </button> */}
            <button className="btn-teal d-flex align-items-center gap-2" onClick={handleDownload} style={{ fontSize: 12, padding: '6px 14px' }}>
              <Icons.Download size={13} /> Download PDF
            </button>
            <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: '#dce5ee', border: 'none', fontSize: 18, cursor: 'pointer', color: '#394658ec', lineHeight: 1 }}>×</button>
          </div>
        </div>

        {/* Report content */}
        <div style={{ padding: '30px 36px', fontFamily: 'var(--font-body)' }}>

          {/* Header */}
          <div className="report-header-bar pb-3 mb-3">
            <div className="d-flex align-items-start justify-content-between">
              <div className="d-flex align-items-center gap-3">
                <div style={{ width: 46, height: 46, borderRadius: 10, background: 'linear-gradient(135deg,#0d9488,#14b8a6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                  <Icons.Heart size={20} />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, color: 'var(--teal-700)', letterSpacing: '-0.3px', lineHeight: 1 }}>DiabetesAI</div>
                  <div style={{ fontSize: 10, color: '#64748b', letterSpacing: '0.08em', textTransform: 'uppercase' }}>AI-Powered Prediction System v1.0</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--teal-700)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Diabetes Risk Assessment Report</div>
                <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 3 }}>Report No: <span style={{ fontFamily: 'var(--font-mono)', color: '#374151', fontWeight: 700 }}>{reportNo}</span></div>
                <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 2 }}>Date: {dateStr} &nbsp;|&nbsp; Time: {timeStr}</div>
              </div>
            </div>
          </div>

          {/* Patient Details*/}
          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: '12px 16px', marginBottom: 20 }}>
            <div className="row g-2">
              <div className="col-12">
                <div className="d-flex flex-wrap gap-4">
                  {[
                    ['NAME', data.patientName],
                    ['AGE', `${data.age} Years`],
                    ['GENDER', data.gender],
                  ].map(([k, v]) => (
                    <div key={k} className="d-flex gap-2">
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#1e1d1d', minWidth: 56 }}>{k}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#1e293b' }}>: {v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-12" style={{ borderTop: '1px dashed #e2e8f0', paddingTop: 8, marginTop: 2 }}>
                <div className="d-flex flex-wrap gap-4">
                  {[['REF BY', 'DiabetesAI Prediction Engine'], ['DATE', dateStr]].map(([k, v]) => (
                    <div key={k} className="d-flex gap-2">
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#1e1d1d', minWidth: 56 }}>{k}</span>
                      <span style={{ fontSize: 12, fontWeight: 500, color: '#1e293b' }}>: {v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Medical Table */}
          <div className="report-section-title">Medical Input Values</div>
          <table className="report-table w-100 mb-4" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ width: '38%' }}>Tests / Parameters</th>
                <th style={{ width: '15%', textAlign: 'center' }}>Results</th>
                <th style={{ width: '13%', textAlign: 'center' }}>Unit</th>
                <th style={{ width: '22%', textAlign: 'center' }}>Reference Range</th>
                <th style={{ width: '12%', textAlign: 'center' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  <td style={{ fontSize: 13, color: '#1e293b', fontWeight: 500 }}>{row.test}</td>
                  <ValueCell val={row.result} flag={row.flag} />
                  <td style={{ textAlign: 'center', fontSize: 12, color: '#64748b' }}>{row.unit}</td>
                  <td style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#374151' }}>{row.ref}</td>
                  <td style={{ textAlign: 'center' }}><FlagBadge flag={row.flag} /></td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Result */}
          <div className="report-section-title">Prediction Result</div>
          <div style={{ border: `2px solid ${data.isDiabetic ? '#fca5a5' : '#86efac'}`, color: '#1e293b', borderRadius: 12, padding: '16px 20px', background: data.isDiabetic ? '#fff8f8' : '#f8fff9', marginBottom: 20 }}>
            <div className="row g-3 mb-3" style={{ color: '#1e293b' }}>
              {[
                { label: 'DIAGNOSIS', val: data.result, color: data.isDiabetic ? '#dc2626' : '#059669' },
                { label: 'PROBABILITY', val: `${data.probability}%`, color: 'var(--teal-700)' },
                { label: 'RISK LEVEL', val: data.risk, color: data.risk === 'High' ? '#dc2626' : data.risk === 'Medium' ? '#d97706' : '#059669' },
              ].map(c => (
                <div className="col-4" key={c.label}>
                  <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.75)', borderRadius: 10, padding: '12px 8px' }}>
                    <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{c.label}</div>
                    <div style={{ fontSize: 17, fontWeight: 900, color: c.color, fontFamily: 'var(--font-display)' }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div className="d-flex justify-content-between mb-1" style={{ fontSize: 11.5, color: '#1e293b', fontWeight: 600 }}>
                <span>Risk Probability Indicator</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--teal-600)', fontWeight: 800 }}>{data.probability}%</span>
              </div>
              <div style={{ height: 10, borderRadius: 5, background: '#e2e8f0', overflow: 'hidden' }}>
                <div style={{ height: '100%', borderRadius: 5, width: `${data.probability}%`, background: data.risk === 'High' ? 'linear-gradient(90deg,#f87171,#dc2626)' : data.risk === 'Medium' ? 'linear-gradient(90deg,#fcd34d,#d97706)' : 'linear-gradient(90deg,#6ee7b7,#059669)' }} />
              </div>
              <div className="d-flex justify-content-between mt-1" style={{ fontSize: 10, color: '#94a3b8' }}>
                <span>0%</span>
                <span style={{ color: '#059669' }}>Low (&lt;30%)</span>
                <span style={{ color: '#d97706' }}>Medium (30–58%)</span>
                <span style={{ color: '#dc2626' }}>High (&gt;58%)</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          {/* Interpretation */}
          <div className="report-section-title">Clinical Interpretation</div>
          <div style={{ fontSize: 12.5, color: '#1e293b', lineHeight: 1.75, padding: '12px 16px', background: '#f8fafc', borderRadius: 10, border: '1px solid #e2e8f0', marginBottom: 20 }}>
            {data.isDiabetic
              ? "The patient's clinical parameters — including elevated glucose levels, BMI, and other contributing factors — indicate a significant probability of diabetes mellitus. It is strongly recommended to refer this patient to an endocrinologist for confirmatory HbA1c testing and a comprehensive diabetes management plan. Immediate lifestyle modifications including dietary changes and increased physical activity are advised."
              : "Based on the analyzed clinical parameters, the patient demonstrates a low risk profile for diabetes mellitus at this time. Current glucose levels, BMI, and associated markers are within acceptable ranges. It is recommended to maintain a healthy lifestyle, conduct periodic blood glucose monitoring, and schedule a follow-up assessment annually."}
          </div>



          {/* Footer */}
          <div style={{ borderTop: '1.5px solid #e2e8f0', paddingTop: 14 }}>
            <div className="d-flex justify-content-between align-items-end">
              <div style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.65, maxWidth: '75%' }}>
                <span style={{ color: '#ef4444', fontWeight: 700 }}>⚠ DISCLAIMER:</span>&nbsp;
                This report is generated by an AI-based prediction system for <strong>educational and research purposes only</strong>.
                It does <strong>not</strong> constitute a formal medical diagnosis. Please consult a qualified and licensed physician for clinical evaluation and treatment.
              </div>
              <div style={{ textAlign: 'right', minWidth: 160 }}>
                <div style={{ borderTop: '1px solid #374151', paddingTop: 6, fontSize: 11.5, color: '#374151' }}>
                  <div style={{ fontWeight: 800, fontFamily: 'var(--font-display)' }}>DiabetesAI System</div>
                  <div style={{ color: '#94a3b8', fontSize: 10.5 }}>AI-Generated Report</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}