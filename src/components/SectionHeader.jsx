export default function SectionHeader({ title, subtitle, centered = false }) {
  return (
    <div className={`section-header${centered ? " centered" : ""}`} data-aos="fade-up">
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}
