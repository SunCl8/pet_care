import { processSteps } from "./site-data";

export function Process() {
  return (
    <section id="process" className="container">
      <div className="section-head">
        <h2>流程不赶，状态先行。</h2>
        <p>
          我们会把洗护拆成清晰的几个步骤，让主人知道宠物经历了什么，也方便下次继续护理。
        </p>
      </div>
      <div className="process">
        {processSteps.map((step) => (
          <div className="process-step" key={step.title}>
            <strong>{step.title}</strong>
            <span>{step.description}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
