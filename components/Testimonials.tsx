import { testimonials } from "./site-data";

const testimonialLoop = [...testimonials, ...testimonials];

export function Testimonials() {
  return (
    <section id="testimonials" className="testimonial-band" aria-labelledby="testimonial-title">
      <div className="container">
        <div className="section-head testimonial-head">
          <div>
            <span className="eyebrow">真实反馈</span>
            <h2 id="testimonial-title">洗完不只干净，更要让毛孩子舒服、家长放心。</h2>
          </div>
          <p>
            我们把每次洗护后的状态、皮肤提示和造型偏好记录下来，下次到店能延续同一套照护节奏。
          </p>
        </div>

        <div className="testimonial-marquee" aria-label="客户评价轮播">
          <div className="testimonial-track">
            {testimonialLoop.map((item, index) => (
              <article className="testimonial-card" key={`${item.name}-${index}`}>
                <div className="testimonial-meta">
                  <span>{item.tag}</span>
                  <strong aria-label={`${item.rating.length}星好评`}>{item.rating}</strong>
                </div>
                <p>“{item.quote}”</p>
                <div className="testimonial-author">
                  <strong>{item.name}</strong>
                  <span>{item.pet}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
