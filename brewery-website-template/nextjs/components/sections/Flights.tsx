'use client';

import { Fragment, useState, type CSSProperties } from 'react';

const SKILLS = [
  { name: 'ESP32 & Arduino', meta: 'IoT · Sensors', color: 'var(--color-5)' },
  { name: 'Biomedical Instruments', meta: 'Calibration · Safety', color: 'var(--color-4)' },
  { name: 'Python & SQL', meta: 'Basic · Data', color: 'var(--color-6)' },
  { name: 'MATLAB & Excel', meta: 'Analysis · BI', color: 'var(--color-7)' },
  { name: '3D Printing', meta: 'Prototyping · CAD', color: 'var(--color-1)' },
  { name: 'C & Git / GitHub', meta: 'Embedded · VCS', color: 'var(--color-2)' }
];

type Pick = { name: string; color: string } | null;

const LABEL_EMPTY = 'Slot {n}, empty';
const LABEL_FILLED = 'Slot {n}: {beer}. Remove it';
const EMPTY = 'No skills paired yet.';
const COUNT = '{n} of 4 selected';
const FULL = 'All four slots are full. Tap a slot to swap a skill out.';
const SAVED = 'Selected stack: {list}.';

/** flights: interactive skill-stack builder: choose four technical skills into round slots */
export default function Flights() {
  const [picks, setPicks] = useState<Pick[]>([null, null, null, null]);
  const [status, setStatus] = useState('');
  const chosen = picks.filter((pick): pick is NonNullable<Pick> => Boolean(pick));

  const choose = (skill: (typeof SKILLS)[number], chip: HTMLElement) => {
    const free = picks.indexOf(null);
    if (free < 0) { setStatus(FULL); return; }
    const color = getComputedStyle(chip).getPropertyValue('--fl-c').trim();
    setPicks(picks.map((pick, i) => (i === free ? { name: skill.name, color } : pick)));
    setStatus('');
  };
  const clear = (index: number) => {
    if (!picks[index]) return;
    setPicks(picks.map((pick, i) => (i === index ? null : pick)));
    setStatus('');
  };

  return (
    <section id="flights" data-8b-section="flights" aria-labelledby="fl-title">
      <div className="fl__intro">
        <h2 className="fl__title" id="fl-title" data-8b-motion="rise" data-8b-split="lines"><span className="m-text-2">Technical </span><span className="m-text-2">skills </span><span className="m-text-3">&amp; </span><span className="m-text-3">core </span><span className="m-text-2">toolkit</span></h2>
        <p className="m-text fl__lede">Hands-on across biomedical instrumentation, medical device maintenance, ESP32/Arduino IoT systems, 3D printing, and data visualization. Tap four skills to preview a project stack.</p>
        <ul className="fl__chips" data-8b-items=":scope > li">
          {SKILLS.map(skill => (
            <li key={skill.name}>
              <button className="fl__chip" type="button" style={{ '--fl-c': skill.color } as CSSProperties} onClick={event => choose(skill, event.currentTarget)}>
                <span className="fl__swatch" aria-hidden="true" />
                <span className="m-text-4 fl__name">{skill.name}</span>
                <span className="m-text-5 fl__meta">{skill.meta}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="fl__panel">
        <p className="m-text-4 fl__panel-title">Skill stack</p>
        <div className="fl__slots" data-label-empty={LABEL_EMPTY} data-label-filled={LABEL_FILLED}>
          {picks.map((pick, i) => (
            <Fragment key={i}>
              {i > 0 ? " " : null}
              <button
                className="fl__slot"
                type="button"
                data-filled={pick ? '' : undefined}
                style={pick ? ({ '--fl-c': pick.color } as CSSProperties) : undefined}
                aria-label={(pick ? LABEL_FILLED.replace('{beer}', pick.name) : LABEL_EMPTY).replace('{n}', String(i + 1))}
                onClick={() => clear(i)}
              >
                <span className="m-text-5" aria-hidden="true">{i + 1}</span>
              </button>
            </Fragment>
          ))}
        </div>
        <p className="m-text fl__summary" data-empty={EMPTY}>{chosen.length ? chosen.map(pick => pick.name).join(' · ') : EMPTY}</p>
        <p className="m-text-5 fl__count" data-template={COUNT}>{COUNT.replace('{n}', String(chosen.length))}</p>
        {" "}
        <button className="m-btn fl__save" type="button" disabled={chosen.length < picks.length} onClick={() => setStatus(SAVED.replace('{list}', chosen.map(pick => pick.name).join(', ')))}>
          <span className="m-btn__label">Confirm stack</span>
        </button>
        {" "}
        <p className="m-text fl__status" role="status" aria-live="polite" data-full={FULL} data-saved={SAVED}>{status}</p>
      </div>
    </section>
  );
}
