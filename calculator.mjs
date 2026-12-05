export function breakEven(price, variable, fixed) {
  const values = [price, variable, fixed];
  if (values.some(value => !Number.isFinite(value) || value < 0 || value > 10_000_000)) {
    throw new RangeError("Enter amounts from 0 to 10,000,000.");
  }
  const [priceCents, variableCents, fixedCents] = values.map(value => Math.round(value * 100));
  const contribution = priceCents - variableCents;
  return contribution <= 0 ? null : Math.ceil(fixedCents / contribution);
}

if (typeof document !== "undefined") {
  const form = document.querySelector("form");
  const result = document.getElementById("result");
  const number = new Intl.NumberFormat("en");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const orders = breakEven(...["price", "variable", "fixed"].map(key => Number(data.get(key))));
    result.textContent = orders === null
      ? "The selling price must exceed the variable cost to generate a positive contribution per order."
      : `${number.format(orders)} orders per month cover the entered fixed costs.`;
  });
}
