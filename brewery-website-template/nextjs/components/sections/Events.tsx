/** events: career & academic timeline rows (animation: scene:deal) */
export default function Events() {
  return (
    <section id="events" data-8b-section="events" aria-labelledby="ev-title">
      <h2 className="ev__title" id="ev-title"><span className="m-text-2">Career</span> <span className="m-text-3">timeline</span></h2>
      <ol className="ev__list" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">06/2026</span>
            <span className="m-text-5">Coimbatore</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">KMCH Hospital — Hospital Intern</h3>
            <p className="m-text">7-day Biomedical Engineering Department internship observing installation, calibration, preventive maintenance, troubleshooting, and hospital safety protocols.</p>
          </div>
          <p className="m-text-5 ev__price">Clinical</p>
        </li>
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">04–05/26</span>
            <span className="m-text-5">Analytics</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">FIFA Player &amp; Bank Loan Excel Dashboards</h3>
            <p className="m-text">Built interactive Microsoft Excel dashboards using Pivot Tables, Pivot Charts, KPI Cards, Slicers, and Data Cleaning for player and banking insights.</p>
          </div>
          <p className="m-text-5 ev__price">Excel BI</p>
        </li>
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">01/2026</span>
            <span className="m-text-5">Coimbatore</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">K.R. Hospital — Hospital Training</h3>
            <p className="m-text">Practical clinical training across ICU, OT, Radiology, Cardiology, Oncology, Emergency, and Neonatal Care on ventilators, ECGs, CT, X-ray, and defibrillators.</p>
          </div>
          <p className="m-text-5 ev__price">Clinical</p>
        </li>
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">06/2025</span>
            <span className="m-text-5">Coimbatore</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">Medsby Bioengineering &amp; Solutions</h3>
            <p className="m-text">Biomedical Engineering Intern supporting medical device design, 3D printing rapid prototyping, testing, validation, and technical documentation.</p>
          </div>
          <p className="m-text-5 ev__price">R&amp;D Intern</p>
        </li>
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">2023–27</span>
            <span className="m-text-5">Dr. NGP IT</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">BE Bio Medical Engineering (CGPA 7.79)</h3>
            <p className="m-text">Pursuing undergraduate degree in Coimbatore while building 1st–3rd year ESP32 IoT healthcare and multiparameter water safety hardware projects.</p>
          </div>
          <p className="m-text-5 ev__price">Degree</p>
        </li>
      </ol>
    </section>
  );
}
