import OpeningSection from '@/components/ui/OpeningSection';

/** opening: two-screen hero: headline, portrait on an amber disc with three orbiting photos, then a manifesto sentence on the amber surface (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__track" aria-hidden="true">
        <div className="op__backdrop">
          <div className="op__orbit">
            <div className="op__sat">
              <img src="/images/smart-glove.jpg" alt="" fetchPriority="low" width="1024" height="1024" />
            </div>
            <div className="op__sat">
              <img src="/images/pcb-esp32.jpg" alt="" fetchPriority="low" width="1024" height="1024" />
            </div>
            <div className="op__sat">
              <img src="/images/water-kit.jpg" alt="" fetchPriority="low" width="1024" height="1024" />
            </div>
          </div>
          <div className="op__disc">
            <div className="op__disc-fill" />
          </div>
        </div>
      </div>
      <div className="op__screen op__screen--1">
        <h1 className="op__title" id="opening-title">
          <span className="op__line">
            <span className="m-text-3">Prasanth L.</span>
          </span>
          {" "}
          <span className="op__line">
            <span className="m-text-2">Biomedical</span>
          </span>
          {" "}
          <span className="op__line">
            <span className="m-text-2">Engineer.</span>
          </span>
        </h1>
        <div className="op__stage">
          <figure className="op__pint">
            <img src="/images/prasanth-2.jpg" alt="Portrait of Prasanth L, Biomedical Engineering undergraduate" width="1124" height="1405" fetchPriority="high" />
          </figure>
        </div>
        <div className="op__base">
          <p className="op__label op__label--l m-text-5">Coimbatore · Tamil Nadu</p>
          <div className="op__actions">
            <a className="m-btn" href="#on-tap">
              <span className="m-btn__label">Explore projects</span>
            </a>
            {" "}
            <a className="m-link" href="#visit">Contact &amp; resume</a>
          </div>
          <p className="op__label op__label--r m-text-5">BE Bio Medical · 2023–2027</p>
        </div>
      </div>
      <div className="op__screen op__screen--2">
        <p className="op__manifesto m-text-6">Biomedical Engineering undergraduate building IoT healthcare systems, calibrating clinical hospital equipment, and turning sensor and clinical data into practical healthcare solutions.</p>
        <p className="op__sign m-text-5">Prasanth L · Dr. NGP Institute of Technology · CGPA 7.79</p>
      </div>
    </OpeningSection>
  );
}
