import type { CSSProperties } from 'react';
import CertificateModal from '@/components/ui/CertificateModal';

/** overheard: certificates & training marquee (animation: scene:wave) */
export default function Overheard() {
  return (
    <section id="overheard" data-8b-section="overheard" aria-labelledby="oh-title">
      <h2 className="m-text-3 oh__title" id="oh-title" style={{ '--len': "11" } as CSSProperties} data-8b-split="chars">Credentials</h2>
      <p className="m-text-6 oh__lede">Verified certifications, national coursework, and clinical hospital training. Tap any certificate to view and download.</p>
      <div className="oh__row">
        <ul className="oh__track" data-8b-items=":scope > li">
          <li className="oh__quote" data-cert-id="nptel" role="button" tabIndex={0} aria-label="View and download NPTEL Nanobiophotonics certificate">
            <p className="m-tag">NPTEL Coursework</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">Nanobiophotonics: Touching Our Daily Life — Elite certification (Jul–Oct 2025, IIT Kharagpur).</p>
              <p className="m-text-5 oh__hint">View &amp; download certificate</p>
            </blockquote>
          </li>
          <li className="oh__quote" data-cert-id="matlab" role="button" tabIndex={0} aria-label="View MATLAB Onramp certification details">
            <p className="m-tag">MathWorks</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">MATLAB Onramp Certification — computational modeling, signal analysis, and technical data workflows.</p>
              <p className="m-text-5 oh__hint oh__hint--muted">Listed on resume</p>
            </blockquote>
          </li>
          <li className="oh__quote" data-cert-id="biopython" role="button" tabIndex={0} aria-label="View and download IIT Bombay Biopython Training certificate">
            <p className="m-tag">IIT Bombay</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">Biopython Training — Spoken Tutorial Project, IIT Bombay (Score: 96.00%, Dec 2024).</p>
              <p className="m-text-5 oh__hint">View &amp; download certificate</p>
            </blockquote>
          </li>
          <li className="oh__quote" data-cert-id="kr-hospital" role="button" tabIndex={0} aria-label="View and download K.R. Hospital Training certificate">
            <p className="m-tag">K.R. Hospital</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">Hospital Training Certificate — Biomedical Department internship across clinical units (Jan 2026).</p>
              <p className="m-text-5 oh__hint">View &amp; download certificate</p>
            </blockquote>
          </li>
          <li className="oh__quote" data-cert-id="medsby" role="button" tabIndex={0} aria-label="View and download Medsby Bioengineering internship certificate">
            <p className="m-tag">Medsby Bioengineering</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">Internship &amp; Industrial Training — Medsby Healthcare &amp; Engineering Solutions (Jun 2025).</p>
              <p className="m-text-5 oh__hint">View &amp; download certificate</p>
            </blockquote>
          </li>
          <li className="oh__quote" data-cert-id="be10x" role="button" tabIndex={0} aria-label="View and download be10x AI Tools Workshop certificate">
            <p className="m-tag">be10x Workshop</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">AI Tools &amp; ChatGPT Workshop — verified completion certificate (Feb 2026).</p>
              <p className="m-text-5 oh__hint">View &amp; download certificate</p>
            </blockquote>
          </li>
        </ul>
      </div>
      <CertificateModal />
    </section>
  );
}
