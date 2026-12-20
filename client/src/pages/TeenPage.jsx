import Seo from "../components/common/Seo.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import CategoryGrid from "../components/common/CategoryGrid.jsx";
import Steps from "../components/common/Steps.jsx";
import InterestForm from "../components/forms/InterestForm.jsx";

export default function TeenPage() {
  return (
    <>
      <Seo
        title="Funngro for Teens – Explore Projects & Build Skills"
        description="Discover project categories, learn how brand campaigns work and build creativity, communication and problem-solving skills."
        path="/teen"
      />

      <main>
        <section className="hero teen-hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">MADE FOR CURIOUS MINDS</span>
              <h1>Learn by doing. <em>Grow with every project.</em></h1>
              <p className="lead">
                Explore activities that can help you practise creativity, communication,
                teamwork and problem-solving while discovering how brands work.
              </p>
              <div className="hero-actions">
                <a className="button" href="#project-types">Explore project types ↓</a>
                <a className="button button-secondary" href="https://www.funngro.com/teen"
                  target="_blank" rel="noreferrer">Official Teen page</a>
              </div>
            </div>

            <div className="hero-illustration">
              <div className="dashboard-card">
                <span className="safe-tag">YOUR PROJECT PATH</span>
                <h2>Make ideas happen ✨</h2>
                <p className="muted">Pick a task. Learn a skill. Build experience.</p>
                {["Creativity", "Communication", "Confidence", "Problem solving"].map((skill) => (
                  <div className="task-row" key={skill}>{skill}<b>↗</b></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="project-types">
          <div className="container">
            <SectionHeading eyebrow="FIND YOUR STARTING POINT" title="Explore different project types"
              description="Campaign availability and requirements can change. Choose tasks that fit your age, skills and interests." />
            <CategoryGrid />
          </div>
        </section>

        <section className="section section-soft">
          <div className="container">
            <SectionHeading eyebrow="YOUR GROWTH JOURNEY" title="From first task to stronger skills" />
            <Steps />
          </div>
        </section>

        <section className="section">
          <div className="container teen-grid">
            <aside className="safety-note">
              <h3>🔒 Stay safe online</h3>
              <p>
                Never share passwords, OTPs or sensitive personal information.
                Ask a parent or guardian to review opportunities and payment requirements,
                especially if you are under 18. Follow the platform's official terms and age rules.
              </p>
            </aside>
            <InterestForm />
          </div>
        </section>

        <section className="section">
          <div className="container callout">
            <div>
              <h2>Ready to explore the real platform?</h2>
              <p>Check current opportunities, eligibility and terms on Funngro's official website.</p>
            </div>
            <a className="button button-light" href="https://www.funngro.com/teen"
              target="_blank" rel="noreferrer">Open Funngro Teen →</a>
          </div>
        </section>
      </main>
    </>
  );
}
