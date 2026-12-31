/** brew-day: five numbered experience & clinical training steps on a wheel (animation: scene:wheel) */
export default function BrewDay() {
  return (
    <section id="brew-day" data-8b-section="brew-day" aria-labelledby="bd-title">
      <div className="bd__stage">
        <h2 className="bd__title" id="bd-title">
          <span className="sr-only">Experience &amp; clinical training</span>
          {" "}
          <svg className="bd__arc" viewBox="0 0 1000 200" aria-hidden="true">
            <path id="bd-arc-path" d="M 30 196 Q 500 -40 970 196" fill="none" />
            <text className="m-text-2">
              <textPath href="#bd-arc-path" startOffset="50%" textAnchor="middle">Experience &amp; training</textPath>
            </text>
          </svg>
        </h2>
        <div className="bd__rim" aria-hidden="true" />
        <ol className="bd__wheel" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">01</p>
            <h3 className="m-tag bd__tag">Medsby Bioengineering</h3>
            <p className="m-text bd__text">Biomedical Engineering Intern (06/2025, Coimbatore). Assisted device design with multidisciplinary teams, 3D-printed rapid prototyping, testing, validation, and documentation.</p>
            {" "}
            <img className="bd__photo" src="/images/smart-glove.jpg" width="1024" height="1024" alt="3D-printed biomedical prototype and wearable sensor" loading="lazy" />
          </li>
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">02</p>
            <h3 className="m-tag bd__tag">K.R. Hospital</h3>
            <p className="m-text bd__text">Hospital Training (01/2026, Coimbatore). Worked in ICU, OT, Radiology, Cardiology, Oncology, Emergency, and Neonatal Care on ventilators, ECGs, CT, X-ray, and defibrillators.</p>
            {" "}
            <img className="bd__photo" src="/images/hospital-lab.jpg" width="1280" height="960" alt="Hospital ICU patient monitor and clinical ventilator equipment" loading="lazy" />
          </li>
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">03</p>
            <h3 className="m-tag bd__tag">KMCH Hospital</h3>
            <p className="m-text bd__text">Hospital Intern (06/2026, Coimbatore). Completed 7-day Biomedical Engineering internship observing equipment installation, calibration, preventive maintenance, and safety protocols.</p>
            {" "}
            <img className="bd__photo" src="/images/kmch-clinical.jpg" width="1024" height="1024" alt="Hospital clinical infusion pump and vital signs telemetry equipment" loading="lazy" />
          </li>
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">04</p>
            <h3 className="m-tag bd__tag">Calibration &amp; Safety</h3>
            <p className="m-text bd__text">Preventive maintenance, troubleshooting, and clinical engineering workflows across patient monitors, infusion pumps, and critical-care diagnostic systems.</p>
            {" "}
            <img className="bd__photo" src="/images/biomed-calibration.jpg" width="1024" height="1024" alt="Digital oscilloscope displaying ECG waveform during biomedical calibration" loading="lazy" />
          </li>
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">05</p>
            <h3 className="m-tag bd__tag">Healthcare IoT</h3>
            <p className="m-text bd__text">Integrating ESP32 and Arduino sensor hardware with Python, SQL, MATLAB, and Excel analytics for remote monitoring and clinical decision-making.</p>
            {" "}
            <img className="bd__photo" src="/images/pcb-esp32.jpg" width="1024" height="1024" alt="ESP32 microcontroller and biomedical sensor hardware for Healthcare IoT" loading="lazy" />
          </li>
        </ol>
      </div>
    </section>
  );
}
