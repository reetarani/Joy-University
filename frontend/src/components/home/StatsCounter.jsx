import useCountUp from "../../hooks/useCountUp.js";
import { siteContent } from "../../data/siteContent.js";
import "./StatsCounter.css";

function Stat({ value = 0, suffix = "", text, label }) {
  const [ref, count] = useCountUp(value);
  return (
    <div className="stats__item" ref={ref}>
      {text ? (
        <p className="stats__value stats__value--text">{text}</p>
      ) : (
        <p className="stats__value">
          {/* Animated number is hidden from screen readers; they get the final value once */}
          <span aria-hidden="true">{count}{suffix}</span>
          <span className="visually-hidden">{value}{suffix}</span>
        </p>
      )}
      <p className="stats__label">{label}</p>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section className="stats">
      <div className="container stats__grid">
        {siteContent.stats.map((s) => <Stat key={s.label} {...s} />)}
      </div>
    </section>
  );
}