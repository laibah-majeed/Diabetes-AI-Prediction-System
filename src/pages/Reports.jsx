import { getLS } from '../utils/helpers';
import { Icons } from '../components/Icons';
import jsPDF from 'jspdf';

export default function Reports() {
  const history = getLS('predictionHistory', []);

  const total = history.length;
  const high = history.filter(h => h.risk === 'High').length;
  const medium = history.filter(h => h.risk === 'Medium').length;
  const low = history.filter(h => h.risk === 'Low').length;
  const diabetic = history.filter(h => h.isDiabetic).length;

  // ✅ PDF DOWNLOAD
  const downloadSummary = () => {
    const doc = new jsPDF();

    const date = new Date().toLocaleString();
    let y = 15;

    const centerText = (text) => {
      const pageWidth = doc.internal.pageSize.getWidth();
      const textWidth = doc.getTextWidth(text);
      doc.text(text, (pageWidth - textWidth) / 2, y);
      y += 8;
    };

    const line = (text) => {
      doc.text(String(text), 12, y);
      y += 6;
    };

    const section = (title) => {
      y += 4;
      doc.setFont(undefined, 'bold');
      doc.text(title, 12, y);
      doc.setFont(undefined, 'normal');
      y += 7;
      doc.line(12, y, 200, y);
      y += 6;
    };

    // ================= HEADER =================
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    centerText('DIABETESAI - POPULATION REPORT');

    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    centerText(`Generated: ${date}`);

    y += 6;

    // ================= SUMMARY =================
    section('SUMMARY STATISTICS');
    line(`Total Predictions      : ${total}`);
    line(`Diabetic Cases         : ${diabetic}`);
    line(`Non-Diabetic Cases     : ${total - diabetic}`);
    line(`High Risk Patients     : ${high}`);
    line(`Medium Risk Patients   : ${medium}`);
    line(`Low Risk Patients      : ${low}`);

    // ================= RISK =================
    section('RISK DISTRIBUTION');
    line(`High Risk   : ${high} (${Math.round((high / total) * 100) || 0}%)`);
    line(`Medium Risk : ${medium} (${Math.round((medium / total) * 100) || 0}%)`);
    line(`Low Risk    : ${low} (${Math.round((low / total) * 100) || 0}%)`);

    // ================= PATIENT TABLE =================
    section('PATIENT RECORDS');

    doc.setFontSize(9);

    // table header style
    doc.setFont(undefined, 'bold');
    line('No | Name | Result | Prob | Risk | DateTime');
    doc.setFont(undefined, 'normal');

    line('------------------------------------------------------------');

    history.forEach((p, i) => {
      const row = `${i + 1} | ${p.patientName} | ${p.result} | ${p.probability}% | ${p.risk} | ${p.datetime}`;
      line(row);

      // page break handling
      if (y > 270) {
        doc.addPage();
        y = 15;
      }
    });

    // ================= FOOTER =================
    y += 8;
    section('NOTE');
    line('DiabetesAI System v1.0');
    line('For educational and research purposes only.');
    line('Not a medical diagnosis.');

    doc.save('DiabetesAI_Population_Report.pdf');
  };

  return (
    <div style={{ padding: '22px 26px' }}>

      {/* TOP GRID */}
      <div className="row g-3 mb-3">

        {/* SUMMARY */}
        <div className="col-md-6">
          <div className="da-card" style={{ padding: 22 }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>
              Summary Statistics
            </h3>

            {[
              { l: 'Total Predictions', v: total, c: '#0d9488' },
              { l: 'Diabetic Cases', v: diabetic, c: '#ef4444' },
              { l: 'Non-Diabetic Cases', v: total - diabetic, c: '#059669' },
              { l: 'High Risk Patients', v: high, c: '#ef4444' },
              { l: 'Medium Risk Patients', v: medium, c: '#d97706' },
              { l: 'Low Risk Patients', v: low, c: '#059669' },
            ].map((s) => (
              <div
                key={s.l}
                style={{
                  fontSize: 14,
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  borderBottom: '1px solid #eee'
                }}
              >
                <span>{s.l}</span>
                <strong style={{ color: s.c }}>{s.v}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* RISK */}
        <div className="col-md-6">
          <div className="da-card" style={{ padding: 22 }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>
              Risk Distribution
            </h3>

            {total === 0 ? (
              <p style={{ color: '#888' }}>No data available</p>
            ) : (
              [
                { l: 'High Risk', v: high, c: '#ef4444' },
                { l: 'Medium Risk', v: medium, c: '#f59e0b' },
                { l: 'Low Risk', v: low, c: '#10b981' }
              ].map((r) => (
                <div key={r.l} style={{ fontSize: 14, marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{r.l}</span>
                    <strong>{Math.round((r.v / total) * 100) || 0}%</strong>
                  </div>

                  <div style={{ height: 10, background: '#eee', borderRadius: 6 }}>
                    <div
                      style={{
                        width: `${(r.v / total) * 100 || 0}%`,
                        height: '100%',
                        background: r.c,
                        borderRadius: 6
                      }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* DOWNLOAD SECTION */}
      <div
        style={{
          background: 'linear-gradient(135deg,#0a4a44,#0d9488)',
          borderRadius: 16,
          padding: '20px 26px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 14
        }}
      >
        <div>
          <h3 style={{ color: 'white', marginBottom: 8 }}>
            Download Population Report
          </h3>
          <p style={{ color: '#d1fae5', margin: 0, fontSize: 13 }}>
            Export full analytics report as PDF
          </p>
        </div>

        <button
          onClick={downloadSummary}
          style={{
            background: 'white',
            color: '#0d9488',
            border: 'none',
            padding: '10px 16px',
            borderRadius: 10,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer'
          }}
        >
          <Icons.Download size={16} />
          Download PDF
        </button>
      </div>
    </div>
  );
}