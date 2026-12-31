import { FormStatus, StatusForm } from '@/components/ui/StatusForm';

/** visit: contact portrait, location, focus summary, phone/email/links, and contact inquiry form */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="vi-title">
      <h2 className="vi__title" id="vi-title" data-8b-motion="rise" data-8b-split="lines"><span className="m-text-3">Get in</span> <span className="m-text-2">touch</span></h2>
      <div className="vi__grid">
        <figure className="vi__photo">
          <img src="/images/prasanth-1.jpg" width="1040" height="1386" alt="Portrait of Prasanth L, Biomedical Engineering undergraduate" loading="lazy" />
        </figure>
        <ul className="vi__facts" data-8b-items=":scope > li">
          <li className="vi__fact" data-8b-motion="hang">
            <p className="m-tag">Location</p>
            <div className="m-surface vi__body">
              <address className="m-text">Coimbatore<br />Tamil Nadu<br />India</address>
              {" "}
              <a className="m-link" href="https://www.linkedin.com/in/prasanth-lakshmanan-4392b432a" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </li>
          <li className="vi__fact" data-8b-motion="hang">
            <p className="m-tag">Focus Areas</p>
            <div className="m-surface vi__body">
              <dl className="m-text vi__hours">
                <div>
                  <dt>Clinical</dt>
                  <dd>ICU / OT / Radiology</dd>
                </div>
                <div>
                  <dt>Embedded</dt>
                  <dd>ESP32 &amp; Arduino</dd>
                </div>
                <div>
                  <dt>Devices</dt>
                  <dd>Calibration &amp; 3D Print</dd>
                </div>
                <div>
                  <dt>Analytics</dt>
                  <dd>Python / SQL / Excel</dd>
                </div>
              </dl>
            </div>
          </li>
          <li className="vi__fact" data-8b-motion="hang">
            <p className="m-tag">Call or write</p>
            <div className="m-surface vi__body">
              <p className="m-text">
                <a href="tel:+919626867756">+91 96268 67756</a>
                <br />
                <a href="mailto:prasanthlakshmanan48@gmail.com">prasanthlakshmanan48<wbr />@gmail.com</a>
              </p>
              {" "}
              <a className="m-link" href="https://github.com/prasanthlakshmanan48-creator" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </li>
        </ul>
        <StatusForm className="vi__form m-surface" action="#" method="post" noValidate data-sent="Thanks! Your note has been recorded — feel free to reach out directly at prasanthlakshmanan48@gmail.com." data-invalid="Please fill in your name, a valid email and a date.">
          <h3 className="m-tag vi__form-tag">Send a message</h3>
          <div className="vi__fields">
            <label className="vi__field">
              <span className="m-text-5">Name</span>
              <input className="m-field" type="text" name="name" autoComplete="name" required />
            </label>
            {" "}
            <label className="vi__field">
              <span className="m-text-5">Email</span>
              <input className="m-field" type="email" name="email" autoComplete="email" required />
            </label>
            {" "}
            <label className="vi__field">
              <span className="m-text-5">Date</span>
              <input className="m-field" type="date" name="date" required />
            </label>
            {" "}
            <label className="vi__field">
              <span className="m-text-5">Inquiry type</span>
              {" "}
              <select className="m-field" name="guests">
                {" "}
                <option>Internship / Role</option>
                {" "}
                <option>Biomedical Project</option>
                {" "}
                <option>Data Analytics / Collaboration</option>
                {" "}
              </select>
              {" "}
            </label>
            {" "}
            <label className="vi__field vi__field--wide">
              <span className="m-text-5">Message</span>
              <textarea className="m-field" name="notes" rows={3} placeholder="Hospital internship, biomedical hardware collaboration, or data analytics inquiry" />
            </label>
          </div>
          <div className="vi__send">
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Send the message</span>
            </button>
            {" "}
            <FormStatus className="m-text vi__status" />
          </div>
        </StatusForm>
      </div>
    </section>
  );
}
