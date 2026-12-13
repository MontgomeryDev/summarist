"use client";

export default function PlanCard({
  plan,
  selected,
  onSelect,
}) {
  return (
    <label
      className={`plan-card ${
        selected ? "plan-card--selected" : ""
      }`}
    >
      <input
        type="radio"
        name="subscription-plan"
        value={plan.id}
        checked={selected}
        onChange={() => onSelect(plan.id)}
        className="plan-card__radio"
      />

      <div className="plan-card__details">
        <div className="plan-card__name">
          {plan.name}
        </div>

        <div className="plan-card__price">
          {plan.price}
          <span> / {plan.interval}</span>
        </div>

        <div className="plan-card__description">
          {plan.description}
        </div>
      </div>

      {plan.id === "yearly" && (
        <span className="plan-card__badge">
          Save 50%
        </span>
      )}
    </label>
  );
}