import "./Card.css";

export default function Card({ as: Tag = "div", interactive, surface, className = "", children, ...rest }) {
  const cls = ["card", interactive && "card--interactive", surface && "card--surface", className].filter(Boolean).join(" ");
  return <Tag className={cls} {...rest}>{children}</Tag>;
}
