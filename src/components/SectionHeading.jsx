export default function SectionHeading({ eyebrow, title, text, dark = false }) {
  return (
    <div className={`section-heading ${dark ? "heading-light" : ""}`}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
