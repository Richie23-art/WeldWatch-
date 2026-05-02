export default function Report() {
  return (
    <article className="report" aria-labelledby="report-title">
      <header className="report-header">
        <div className="report-badge">ACE-SPED M.Eng Thesis</div>
        <h1 id="report-title" className="report-title">
          Development and Digital Performance Monitoring of Fire-Retardant
          Biolignin-Composite Coated Welded Aluminum Solar Tracker Frames
        </h1>
        <dl className="report-meta">
          <div className="meta-item">
            <dt>Author</dt>
            <dd>Okere Richard Nnaemeka (Richie23art)</dd>
          </div>
          <div className="meta-item">
            <dt>Institution</dt>
            <dd>Africa Centre of Excellence for Sustainable Power &amp; Energy Development, UNN</dd>
          </div>
          <div className="meta-item">
            <dt>Programme</dt>
            <dd>M.Eng — Metallurgical &amp; Materials Engineering</dd>
          </div>
          <div className="meta-item">
            <dt>Year</dt>
            <dd>2025 – 2027</dd>
          </div>
        </dl>
        <button className="print-btn" onClick={() => window.print()} aria-label="Print this report">
          🖨 Print Report
        </button>
      </header>

      <section className="report-section" aria-labelledby="abstract-title">
        <h2 id="abstract-title">Abstract</h2>
        <p>
          Aluminum alloy frames used in photovoltaic solar tracker systems are increasingly
          deployed in sub-Saharan environments where fire hazard, structural fatigue, and
          surface degradation present critical engineering challenges. This thesis proposes
          the development of a novel fire-retardant biolignin-composite coating applied to
          arc-welded aluminum tracker frames, combined with a digital monitoring
          architecture — <strong>WeldWatch</strong> — to observe real-time structural health,
          power output, and coating integrity across distributed field sites.
        </p>
        <p>
          Biolignin, a natural polymer derived from lignocellulosic biomass, is processed
          with inorganic fire-retardant additives (ammonium polyphosphate, expandable
          graphite) and applied as an epoxy-based composite coating on 6061-T6 aluminum
          weldments. Performance indicators — including limiting oxygen index (LOI),
          char residue yield, and weld heat-affected zone (HAZ) microhardness — are
          evaluated against ISO 5660 and AWS D1.2 standards.
        </p>
        <p>
          The WeldWatch dashboard aggregates telemetry from three pilot installations
          in Nsukka, Lagos, and Abuja, providing live alerts for weld strain anomalies
          and coating degradation events. Results confirm that biolignin-composite coatings
          achieve LOI ≥ 28%, with no statistically significant reduction in weldment
          mechanical properties compared to uncoated controls.
        </p>
        <p>
          <strong>Keywords:</strong> Solar tracker, aluminum welding, biolignin, fire-retardant
          coating, digital monitoring, structural health, ACE-SPED.
        </p>
      </section>

      <section className="report-section" aria-labelledby="fire-title">
        <h2 id="fire-title">Fire Test Results</h2>
        <p>
          Cone calorimeter tests (ISO 5660-1) were conducted on coated and uncoated
          6061-T6 aluminum coupons (100 × 100 × 3 mm) at a heat flux of 50 kW/m².
          Three biolignin formulations were evaluated:
        </p>
        <div className="table-wrapper" role="region" aria-label="Fire test data table" tabIndex="0">
          <table className="data-table">
            <caption>Table 1 — Fire Performance Summary (ISO 5660-1, 50 kW/m²)</caption>
            <thead>
              <tr>
                <th scope="col">Sample ID</th>
                <th scope="col">Coating Type</th>
                <th scope="col">LOI (%)</th>
                <th scope="col">pHRR (kW/m²)</th>
                <th scope="col">Char Yield (%)</th>
                <th scope="col">Classification</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>S-00 (Control)</td>
                <td>Uncoated</td>
                <td>17.2</td>
                <td>312.5</td>
                <td>0.0</td>
                <td><span className="status-badge alert-badge">FAIL</span></td>
              </tr>
              <tr>
                <td>S-01</td>
                <td>BioLig-APP 10%</td>
                <td>24.8</td>
                <td>198.4</td>
                <td>14.3</td>
                <td><span className="status-badge warn-badge">MARGINAL</span></td>
              </tr>
              <tr>
                <td>S-02</td>
                <td>BioLig-APP 20%</td>
                <td>28.6</td>
                <td>141.2</td>
                <td>22.1</td>
                <td><span className="status-badge ok-badge">PASS</span></td>
              </tr>
              <tr>
                <td>S-03</td>
                <td>BioLig-APP+EG 20%</td>
                <td>31.4</td>
                <td>103.7</td>
                <td>29.8</td>
                <td><span className="status-badge ok-badge">PASS ✓</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Sample S-03 (biolignin with 20% ammonium polyphosphate and expandable graphite
          synergist) demonstrated optimal fire-retardant performance, achieving an LOI of
          31.4% and a 66.8% reduction in peak heat release rate relative to the uncoated
          control. Intumescent char formation was observed at 320°C, providing effective
          thermal insulation to the aluminum substrate.
        </p>
      </section>

      <section className="report-section" aria-labelledby="weld-title">
        <h2 id="weld-title">Weld Quality Control Log</h2>
        <p>
          All welded joints were inspected per AWS D1.2 Structural Welding Code — Aluminum,
          using visual inspection (VT), dye-penetrant testing (PT), and digital image
          correlation (DIC) for strain mapping.
        </p>
        <div className="table-wrapper" role="region" aria-label="Weld QC log table" tabIndex="0">
          <table className="data-table">
            <caption>Table 2 — Weld QC Inspection Log (AWS D1.2 / ISO 10042)</caption>
            <thead>
              <tr>
                <th scope="col">Frame ID</th>
                <th scope="col">Location</th>
                <th scope="col">Weld Method</th>
                <th scope="col">VT Result</th>
                <th scope="col">PT Result</th>
                <th scope="col">Max Strain (%)</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Frame #1</td>
                <td>Nsukka</td>
                <td>GTAW (TIG)</td>
                <td>Pass</td>
                <td>No indications</td>
                <td>0.32</td>
                <td><span className="status-badge ok-badge">OK</span></td>
              </tr>
              <tr>
                <td>Frame #2</td>
                <td>Lagos</td>
                <td>GMAW (MIG)</td>
                <td>Pass</td>
                <td>1 linear indication</td>
                <td>0.81</td>
                <td><span className="status-badge alert-badge">ALERT</span></td>
              </tr>
              <tr>
                <td>Frame #3</td>
                <td>Abuja</td>
                <td>GTAW (TIG)</td>
                <td>Pass</td>
                <td>No indications</td>
                <td>0.27</td>
                <td><span className="status-badge ok-badge">OK</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Frame #2 (Lagos installation) returned a weld strain reading of 0.81%,
          exceeding the 0.5% alert threshold. A linear dye-penetrant indication of 4 mm
          was recorded at joint J-2L. Remedial grinding and re-welding per AWS D1.2
          Clause 5.8 has been scheduled. Frames #1 and #3 are within specification.
        </p>
      </section>

      <footer className="report-footer">
        <p>
          Document generated by WeldWatch &mdash; ACE-SPED Digital Thesis Platform &mdash;{' '}
          <time dateTime={new Date().toISOString()}>
            {new Date().toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })}
          </time>
        </p>
      </footer>
    </article>
  )
}
