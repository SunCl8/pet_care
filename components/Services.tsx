import { services } from "./site-data";

export function Services() {
  return (
    <section id="services" className="container">
      <div className="section-head">
        <h2>从日常清洁到精修造型，一站式照顾好毛发状态。</h2>
        <p>
          服务前先看皮肤和毛量，再确认洗护强度。胆小、敏感、年纪大的宠物也会调整节奏。
        </p>
      </div>
      <div className="services">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <span className="icon">{service.icon}</span>
            <div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
