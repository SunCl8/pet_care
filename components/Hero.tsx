import { stats } from "./site-data";

export function Hero() {
  return (
    <section className="container hero">
      <div>
        <span className="eyebrow">犬猫洗护 · 造型修剪 · 敏感肌护理</span>
        <h1>
          爪爪焕新 <span>Pet Spa</span>
        </h1>
        <p className="hero-copy">
          给毛孩子一次舒舒服服的“从头到脚焕新”。我们用低噪环境、分段洗护和可追踪反馈，让每次到店都更安心。
        </p>
        <div className="hero-actions">
          <a className="pill-button" href="#contact">
            立即预约
          </a>
          <a className="outline-button" href="#pricing">
            查看价格
          </a>
        </div>
        <div className="stats" aria-label="门店优势">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <aside className="hero-photo" aria-label="宠物洗护照片">
        <div className="floating-card">
          <strong>今日可预约 10:00 - 20:00</strong>
          <span>小型犬、猫咪建议提前 2 小时预约；大型犬建议提前一天确认时段。</span>
        </div>
      </aside>
    </section>
  );
}
