export default function SectionHeader({ title, subtitle, as: Tag = "h2" }) {
  return (
    <div className="section__header">
      <Tag>{title}</Tag>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
