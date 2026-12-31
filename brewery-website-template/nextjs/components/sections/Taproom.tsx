/** taproom: education & academic background with portrait & lab photos and three fact cards */
export default function Taproom() {
  return (
    <section id="taproom" data-8b-section="taproom" aria-labelledby="tr-title">
      <div className="tr__head">
        <h2 className="m-text-2 tr__title" id="tr-title" data-8b-motion="rise" data-8b-split="lines">Education &amp; background</h2>
        <p className="m-text-6 tr__lede">Pursuing BE in Bio Medical Engineering at Dr. NGP Institute of Technology, Coimbatore (2023–2027), combining clinical engineering with embedded healthcare systems and data analysis.</p>
      </div>
      <div className="tr__photos">
        <figure className="tr__main">
          <img src="/images/prasanth-2.jpg" width="1124" height="1405" alt="Portrait of Prasanth L outdoors by the coast" loading="lazy" />
        </figure>
        <ul className="tr__facts" data-8b-items=":scope > li">
          <li className="tr__fact" data-8b-motion="hang">
            <p className="m-tag">BE Bio Medical · 7.79</p>
            <div className="m-surface tr__body">
              <p className="m-text">Dr. NGP Institute of Technology, Coimbatore, Tamil Nadu (2023 – 2027). Current CGPA: 7.79.</p>
            </div>
          </li>
          <li className="tr__fact" data-8b-motion="hang">
            <p className="m-tag">HSC · 82%</p>
            <div className="m-surface tr__body">
              <p className="m-text">Infant Jesus Matriculation Higher Secondary School, Devakottai, Tamil Nadu (2022 – 2023).</p>
            </div>
          </li>
          <li className="tr__fact" data-8b-motion="hang">
            <p className="m-tag">SSLC &amp; Languages</p>
            <div className="m-surface tr__body">
              <p className="m-text">Infant Jesus Matriculation Higher Secondary School, Devakottai (2020 – 2021). Fluent in Tamil and English.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
