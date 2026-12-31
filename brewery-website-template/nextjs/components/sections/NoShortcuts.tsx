import type { CSSProperties } from 'react';

/** no-shortcuts: column of four hanging tag-cards (engineering pillars) among floating round photos (animation: scene:tags-swing) */
export default function NoShortcuts() {
  return (
    <section id="no-shortcuts" data-8b-section="no-shortcuts" aria-labelledby="ns-title">
      <div className="ns__floats" aria-hidden="true">
        <figure className="ns__float ns__float--1" data-far="">
          <img src="/images/pcb-esp32.jpg" width="1024" height="1024" alt="" loading="lazy" />
        </figure>
        <figure className="ns__float ns__float--2">
          <img src="/images/smart-glove.jpg" width="1024" height="1024" alt="" loading="lazy" />
        </figure>
        <figure className="ns__float ns__float--3">
          <img src="/images/water-kit.jpg" width="1024" height="1024" alt="" loading="lazy" />
        </figure>
        <figure className="ns__float ns__float--4" data-far="">
          <img src="/images/hospital-lab.jpg" width="1280" height="960" alt="" loading="lazy" />
        </figure>
      </div>
      <h2 className="ns__title m-text-2" id="ns-title">Four pillars of my engineering work</h2>
      <ul className="ns__list" data-8b-items=":scope > li" data-8b-fixed="4">
        <li className="ns__card" style={{ '--no-shortcuts-li-ns-card-rotate-from': "-22deg", '--no-shortcuts-li-ns-card-rotate-to': "-2deg", '--no-shortcuts-li-ns-card-rotate-from-m': "-13deg" } as CSSProperties}>
          <p className="m-tag">Medical Devices</p>
          <div className="m-surface ns__body">
            <p className="m-text">Assisted multidisciplinary teams at Medsby Bioengineering &amp; Solutions with biomedical device design, 3D-printed rapid prototyping, testing, and documentation.</p>
          </div>
        </li>
        <li className="ns__card" style={{ '--no-shortcuts-li-ns-card-rotate-from': "23deg", '--no-shortcuts-li-ns-card-rotate-to': "3deg", '--no-shortcuts-li-ns-card-rotate-from-m': "14deg" } as CSSProperties}>
          <p className="m-tag">Clinical Training</p>
          <div className="m-surface ns__body">
            <p className="m-text">Hands-on hospital training across ICU, OT, Radiology, Cardiology, Oncology, Emergency, and Neonatal Care at K.R. Hospital and KMCH Hospital.</p>
          </div>
        </li>
        <li className="ns__card" style={{ '--no-shortcuts-li-ns-card-rotate-from': "-23.5deg", '--no-shortcuts-li-ns-card-rotate-to': "-3.5deg", '--no-shortcuts-li-ns-card-rotate-from-m': "-14.5deg" } as CSSProperties}>
          <p className="m-tag">IoT &amp; Embedded</p>
          <div className="m-surface ns__body">
            <p className="m-text">Sensor interfacing and wireless data acquisition built with ESP32 and Arduino IDE for smart rehabilitation gloves, health monitoring, and water safety.</p>
          </div>
        </li>
        <li className="ns__card" style={{ '--no-shortcuts-li-ns-card-rotate-from': "22deg", '--no-shortcuts-li-ns-card-rotate-to': "2deg", '--no-shortcuts-li-ns-card-rotate-from-m': "13deg" } as CSSProperties}>
          <p className="m-tag">Data &amp; Analytics</p>
          <div className="m-surface ns__body">
            <p className="m-text">Data cleaning, analysis, and visualization using Python, SQL, MATLAB, and Microsoft Excel dashboards with Pivot Tables, KPI Cards, and Slicers.</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
