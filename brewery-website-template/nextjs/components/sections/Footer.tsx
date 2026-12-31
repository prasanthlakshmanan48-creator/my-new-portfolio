import type { CSSProperties } from 'react';
import { FormStatus, StatusForm } from '@/components/ui/StatusForm';

/** footer: width-filling outlined wordmark, links, direct connect form, LinkedIn & GitHub icons, and copyright */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="m-text-3 ft__word" style={{ '--len': "10" } as CSSProperties}>Prasanth L</p>
      <div className="ft__grid">
        <nav className="ft__cell ft__links" aria-label="Footer">
          <ul>
            <li>
              <a className="m-link" href="#on-tap">Projects</a>
            </li>
            <li>
              <a className="m-link" href="#flights">Skills</a>
            </li>
            <li>
              <a className="m-link" href="#brew-day">Experience</a>
            </li>
            <li>
              <a className="m-link" href="#taproom">Education</a>
            </li>
            <li>
              <a className="m-link" href="#events">Timeline</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Profile</a>
            </li>
            <li>
              <a className="m-link" href="#visit">Contact</a>
            </li>
          </ul>
        </nav>
        <StatusForm className="ft__cell ft__club" action="#" method="post" noValidate data-sent="Thanks! Reach me directly anytime at prasanthlakshmanan48@gmail.com." data-invalid="That email doesn't look right.">
          <h2 className="m-text-4">Stay Connected</h2>
          <p className="m-text ft__note">Open to biomedical engineering internships, clinical training, and healthcare IoT collaborations.</p>
          <div className="ft__field">
            <label className="sr-only" htmlFor="club-email">Email</label>
            {" "}
            <input className="m-field" type="email" id="club-email" name="email" autoComplete="email" placeholder="Your email" required />
            {" "}
            <button className="m-iconbtn" type="submit" aria-label="Leave your email">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </button>
          </div>
          <FormStatus className="m-text-5 ft__status" />
        </StatusForm>
        <div className="ft__cell ft__social">
          <a className="m-iconbtn" href="https://www.linkedin.com/in/prasanth-lakshmanan-4392b432a" target="_blank" rel="noreferrer" aria-label="Prasanth L on LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.5 8.5v9M6.5 6.2v.3M11 17.5v-5.2c0-1.8 1.2-3 2.8-3s2.7 1.2 2.7 3v5.2M11 9.5v8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </a>
          {" "}
          <a className="m-iconbtn" href="https://github.com/prasanthlakshmanan48-creator" target="_blank" rel="noreferrer" aria-label="Prasanth L on GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8a9.2 9.2 0 0 0-2.9 17.9c.5.1.6-.2.6-.5v-1.8c-2.6.6-3.1-1.1-3.1-1.1-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.8.8.1-.6.3-1.1.6-1.3-2.1-.2-4.3-1-4.3-4.6 0-1 .4-1.9 1-2.5-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.6 1 1.5 1 2.5 0 3.6-2.2 4.4-4.3 4.6.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.2 9.2 0 0 0 12 2.8z" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
      <div className="ft__base">
        <p className="m-text-5">© 2026 Prasanth L · Coimbatore, Tamil Nadu · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p className="m-text-5">BE Bio Medical Engineering · Dr. NGP Institute of Technology</p>
      </div>
    </footer>
  );
}
