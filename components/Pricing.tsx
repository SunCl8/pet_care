import { pricingRows } from "./site-data";

export function Pricing() {
  return (
    <section id="pricing" className="pricing-band">
      <div className="container pricing-layout">
        <div className="price-note">
          <span className="eyebrow">价格参考</span>
          <h2>清晰报价，先评估再开始。</h2>
          <p>
            价格会根据体重、毛量、打结程度和造型复杂度调整。首次到店可免费做基础评估。
          </p>
        </div>
        <div className="price-list">
          {pricingRows.map((row) => (
            <div className="price-row" key={row.title}>
              <div>
                <strong>{row.title}</strong>
                <small>{row.detail}</small>
              </div>
              <span>{row.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
