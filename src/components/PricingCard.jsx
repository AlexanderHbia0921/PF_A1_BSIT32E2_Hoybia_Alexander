export default function PricingCard( {
  name,
  price,
  period,
  features,
  buttonText,
  buttonVariant = "outline",
  highlight = false,
}) {
  return (
    <article className={`card ${highlight ? "cardHighlight" : ""}`}>
      <div className={`cardHeader ${highlight ? "cardHeaderHighlight" : ""}`}>
        <h4>{name}</h4>
      </div>

      <div className="cardBody">
        <div className="priceRow">
          <span className="price">${price}</span>
          <small className="period">{period}</small>
        </div>

        <ul className="features">
          {features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <button
          className={`btn ${buttonVariant === "primary" ? "btnPrimary" : "btnOutline"}`}
        >
          {buttonText}
        </button>
      </div>
    </article>
  );
}