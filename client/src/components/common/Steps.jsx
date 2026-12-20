import { processSteps } from "../../utils/content.js";

export default function Steps() {
  return (
    <div className="steps-grid">
      {processSteps.map((step, index) => (
        <article className="step-card" key={step.title}>
          <span className="step-number">0{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </article>
      ))}
    </div>
  );
}
