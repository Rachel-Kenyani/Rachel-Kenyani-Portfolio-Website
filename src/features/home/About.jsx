import { Reveal } from "../../components/soft.jsx";

const NUMBERS = [
  { value: "3+", label: "years designing and building products" },
  { value: "10+", label: "projects delivered" },
  { value: "4", label: "industries, from EdTech to sustainability" },
];

const INDUSTRIES = ["EdTech", "SaaS", "Sustainability", "Nonprofit"];

export default function About() {
  return (
    <section
      id="about"
      data-scene="pink"
      className="about"
      aria-labelledby="about-title"
    >
      <div className="about__portrait">
        <span
          className="about__mat"
          style={{ backgroundImage: 'url("/media/mood/kiondo-basket.webp")' }}
          aria-hidden="true"
        />
        <img
          src="/media/rachel.webp"
          alt="Rachel Kenyani"
          width="850"
          height="850"
        />
      </div>
      <Reveal className="about__text">
        <h2 id="about-title">About me</h2>
        <p className="about__lead">
          I'm a designer with a developer's mind. I design around people, then
          build what I design, so what I hand over actually works.
        </p>
        <p>
          I found my way into tech through a software development bootcamp. I
          went in to learn to code, and my creative side kept pulling me towards
          how things looked and felt to use. Instead of choosing one, I kept
          both, and I have grown them side by side ever since.
        </p>
        <p>
          Working across both changes how I design. I know what a screen costs
          to build before I hand it over, I prototype in real code when a static
          mockup can't answer the question, and I can sit with engineers and
          talk through the trade-offs in their terms.
        </p>
        <p>
          Before all of this I was a seamstress, drafting patterns and sewing
          garments to exact measurements. I still think like one: building
          strong structure, paying attention to where parts meet, and designing
          pieces meant to be reused.
        </p>
        <dl className="numbers numbers--tape">
          {NUMBERS.map((item) => (
            <div key={item.label}>
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <Reveal className="industries">
        <h3 className="industries__label">Industries I have worked for</h3>
        <ul className="industries__list">
          {INDUSTRIES.map((industry) => (
            <li key={industry}>{industry}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
