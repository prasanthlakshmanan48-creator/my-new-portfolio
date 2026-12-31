'use client';

import { useEffect, useRef, useState } from 'react';

export type CertificateItem = {
  id: string;
  tag: string;
  title: string;
  issuer: string;
  file?: string;
  downloadName?: string;
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nptel',
    tag: 'NPTEL Coursework',
    title: 'Nanobiophotonics: Touching Our Daily Life',
    issuer: 'NPTEL · IIT Kharagpur · Jul–Oct 2025 · Score: 66% (Elite)',
    file: '/certificates/nptel-nanobiophotonics.jpg',
    downloadName: 'Prasanth-L-NPTEL-Nanobiophotonics.jpg'
  },
  {
    id: 'matlab',
    tag: 'MathWorks',
    title: 'MATLAB Onramp Certification',
    issuer: 'MathWorks · Computational analysis & technical visualization'
  },
  {
    id: 'biopython',
    tag: 'IIT Bombay',
    title: 'Biopython Training',
    issuer: 'Spoken Tutorial Project, IIT Bombay · Dec 30, 2024 · Score: 96.00%',
    file: '/certificates/iitb-biopython.jpg',
    downloadName: 'Prasanth-L-IIT-Bombay-Biopython.jpg'
  },
  {
    id: 'kr-hospital',
    tag: 'K.R. Hospital',
    title: 'Biomedical Department Internship',
    issuer: 'KR Health Care (P) Ltd, Coimbatore · 06–28 Jan 2026',
    file: '/certificates/kr-hospital-training.jpg',
    downloadName: 'Prasanth-L-KR-Hospital-Training.jpg'
  },
  {
    id: 'medsby',
    tag: 'Medsby Bioengineering',
    title: 'Internship & Industrial Training Programme',
    issuer: 'Medsby Healthcare & Engineering Solutions · 02–18 Jun 2025',
    file: '/certificates/medsby-internship.jpg',
    downloadName: 'Prasanth-L-Medsby-Internship.jpg'
  },
  {
    id: 'be10x',
    tag: 'be10x Workshop',
    title: 'AI Tools and ChatGPT Workshop',
    issuer: 'be10x Verified · February 8th, 2026',
    file: '/certificates/be10x-ai-tools.jpg',
    downloadName: 'Prasanth-L-be10x-AI-Tools.jpg'
  }
];

const BY_ID = new Map(CERTIFICATES.map(cert => [cert.id, cert]));

/** Interactive certificate preview & download modal triggered by clicking cards in #overheard .oh__track. */
export default function CertificateModal() {
  const [active, setActive] = useState<CertificateItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const track = document.querySelector('#overheard .oh__track');
    if (!track) return;

    const openFromTarget = (target: EventTarget | null) => {
      const card = (target as Element | null)?.closest?.('[data-cert-id]') as HTMLElement | null;
      if (!card) return;
      const cert = BY_ID.get(card.getAttribute('data-cert-id') || '');
      if (!cert) return;
      returnFocusRef.current = card;
      setActive(cert);
    };

    const onClick = (event: Event) => openFromTarget(event.target);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = (event.target as Element | null)?.closest?.('[data-cert-id]');
      if (!card) return;
      event.preventDefault();
      openFromTarget(card);
    };

    track.addEventListener('click', onClick);
    track.addEventListener('keydown', onKeyDown as EventListener);
    return () => {
      track.removeEventListener('click', onClick);
      track.removeEventListener('keydown', onKeyDown as EventListener);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    window.motionKit?.wheel?.stop();
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
    };
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      window.motionKit?.wheel?.start();
      returnFocusRef.current?.focus();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className="cert-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={event => {
        if (event.target === event.currentTarget) setActive(null);
      }}
    >
      <div className="cert-modal__dialog m-surface">
        <div className="cert-modal__head">
          <div>
            <p className="m-text-5 cert-modal__issuer">{active.tag}</p>
            <h3 className="m-text-4 cert-modal__title" id="cert-modal-title">{active.title}</h3>
            <p className="m-text cert-modal__meta">{active.issuer}</p>
          </div>
          <button
            ref={closeRef}
            className="m-iconbtn cert-modal__close"
            type="button"
            aria-label="Close certificate preview"
            onClick={() => setActive(null)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
        </div>
        {active.file ? (
          <>
            <figure className="cert-modal__frame">
              <img src={active.file} alt={`${active.title} certificate awarded to Prasanth L`} />
            </figure>
            <div className="cert-modal__actions">
              <a className="m-btn" href={active.file} download={active.downloadName}>
                <span className="m-btn__label">Download certificate</span>
              </a>
              <a className="m-link" href={active.file} target="_blank" rel="noreferrer">
                Open full size
              </a>
            </div>
          </>
        ) : (
          <p className="m-text cert-modal__empty">
            Certificate file has not been uploaded yet — listed on Prasanth L&apos;s resume.
          </p>
        )}
      </div>
    </div>
  );
}
