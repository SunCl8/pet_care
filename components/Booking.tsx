import { contactItems } from "./site-data";

export function Booking() {
  return (
    <section id="contact" className="container">
      <div className="booking">
        <div className="booking-panel">
          <span className="eyebrow">门店预约</span>
          <h2>今天就给小家伙安排一次舒服的洗护。</h2>
          <p>
            营业时间：周一至周日 10:00 - 20:00。首次到店建议预留 15 分钟做基础评估。
          </p>
          <div className="contact-grid">
            {contactItems.map((item) => (
              <div className="contact-item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="map-card">
          <strong>安静独立洗护区</strong>
          <span>分区接待犬猫，减少等待和互相干扰。</span>
        </div>
      </div>
    </section>
  );
}
