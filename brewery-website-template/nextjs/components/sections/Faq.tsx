/** faq: quick profile Q&A (native <details>), sticky heading on desktop */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <h2 className="m-text-2 faq__title" id="faq-title" data-8b-motion="rise" data-8b-split="lines">Quick profile</h2>
      <div className="faq__list" data-8b-items=":scope > details">
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">What hospital equipment have you trained on?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">During training at K.R. Hospital and KMCH Hospital in Coimbatore, I worked across ICU, Operation Theatre, Radiology, Cardiology, Oncology, Emergency, and Neonatal Care with ventilators, ECG machines, patient monitors, infusion pumps, CT scanners, X-ray systems, and defibrillators.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">What programming &amp; analytics tools do you use?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">Python (Basic), C (Basic), SQL (Basic), MATLAB, Microsoft Excel (Pivot Tables, Pivot Charts, KPI Cards, Slicers, and Data Cleaning), Arduino IDE, and Git &amp; GitHub.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">What IoT &amp; embedded systems have you built?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">Three multi-year projects built around ESP32 and embedded sensors: Smart Gloves for Healthcare (1st year), Smart System for Personalized Healthcare (2nd year), and an IoT-Based Multiparameter Water Safety Kit (3rd year).</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">What medical device R&amp;D experience do you have?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">As a Biomedical Engineering Intern at Medsby Bioengineering &amp; Solutions (06/2025), I assisted multidisciplinary teams with biomedical device design, 3D-printed rapid prototyping, prototype testing and validation, and technical documentation.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">Where are you studying &amp; what is your CGPA?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">I am pursuing a BE in Bio Medical Engineering (2023 – 2027) at Dr. NGP Institute of Technology in Coimbatore, Tamil Nadu, with a CGPA of 7.79, following HSC (82%) and SSLC at Infant Jesus Matriculation Higher Secondary School, Devakottai.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">What languages do you speak &amp; where are you based?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">I am based in Coimbatore, Tamil Nadu, and speak Tamil and English fluently. You can reach me directly via email, phone, LinkedIn, or GitHub below.</p>
        </details>
      </div>
    </section>
  );
}
