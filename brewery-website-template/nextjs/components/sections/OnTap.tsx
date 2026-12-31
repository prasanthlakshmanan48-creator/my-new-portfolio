import type { CSSProperties } from 'react';

/** on-tap: giant outlined word over five project cards in a staircase (animation: scene:pour-steps) */
export default function OnTap() {
  return (
    <section id="on-tap" data-8b-section="on-tap" aria-labelledby="tap-title">
      <h2 className="tap__title" id="tap-title"><span className="m-text-2 tap__small">Featured</span> <span className="m-text-3 tap__big" style={{ '--len': "8" } as CSSProperties}>projects</span></h2>
      <ul className="tap__stairs" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="tap__card tap__card--1">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">Smart Gloves</h3>
          <p className="m-text-5 tap__style">1st Year Project · ESP32</p>
          {" "}
          <img className="tap__photo" src="/images/smart-glove.jpg" width="1024" height="1024" alt="IoT-enabled smart glove with embedded sensors and ESP32 module" loading="lazy" />
          {" "}
          <p className="m-text tap__note">IoT smart glove using ESP32 and embedded sensors for real-time hand movement, wireless acquisition, and neurological rehabilitation.</p>
          <p className="m-text-5 tap__price">
            <span>ESP32</span>
            <span>Healthcare IoT</span>
          </p>
        </li>
        <li className="tap__card tap__card--2">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">Personalized Health</h3>
          <p className="m-text-5 tap__style">2nd Year Project · IoT</p>
          {" "}
          <img className="tap__photo" src="/images/pcb-esp32.jpg" width="1024" height="1024" alt="Biomedical IoT sensor hardware for continuous patient monitoring" loading="lazy" />
          {" "}
          <p className="m-text tap__note">Scalable IoT healthcare monitoring system collecting, processing, and analyzing patient health data for personalized clinical recommendations.</p>
          <p className="m-text-5 tap__price">
            <span>Real-Time</span>
            <span>Patient Data</span>
          </p>
        </li>
        <li className="tap__card tap__card--3">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">Water Safety Kit</h3>
          <p className="m-text-5 tap__style">3rd Year Project · ESP32</p>
          {" "}
          <img className="tap__photo" src="/images/water-kit.jpg" width="1024" height="1024" alt="Portable IoT multiparameter water quality probe and glass beaker" loading="lazy" />
          {" "}
          <p className="m-text tap__note">Portable IoT multiparameter water quality monitor using ESP32 for real-time pH and turbidity analysis across labs and communities.</p>
          <p className="m-text-5 tap__price">
            <span>pH &amp; Turbidity</span>
            <span>ESP32</span>
          </p>
        </li>
        <li className="tap__card tap__card--4">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">FIFA Dashboard</h3>
          <p className="m-text-5 tap__style">Microsoft Excel · 04/2026</p>
          {" "}
          <img className="tap__photo" src="/images/fifa-dashboard.jpg" width="1024" height="1024" alt="Dark-mode FIFA player scouting and KPI analytics dashboard" loading="lazy" />
          {" "}
          <p className="m-text tap__note">Interactive Excel dashboard with Pivot Tables, Pivot Charts, KPI Cards, and Slicers analyzing player value, age trends, and nationality.</p>
          <p className="m-text-5 tap__price">
            <span>Pivot Charts</span>
            <span>KPI Cards</span>
          </p>
        </li>
        <li className="tap__card tap__card--5">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">Bank Loan BI</h3>
          <p className="m-text-5 tap__style">Microsoft Excel · 05/2026</p>
          {" "}
          <img className="tap__photo" src="/images/bank-loan-bi.jpg" width="1024" height="1024" alt="Dark-mode banking and loan approval BI analytics dashboard" loading="lazy" />
          {" "}
          <p className="m-text tap__note">Interactive dashboard analyzing customer demographics, loan approvals, and income distribution using Data Cleaning, Pivot Tables, and Slicers.</p>
          <p className="m-text-5 tap__price">
            <span>Data Cleaning</span>
            <span>Excel BI</span>
          </p>
        </li>
      </ul>
    </section>
  );
}
