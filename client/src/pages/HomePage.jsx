import { Link } from "react-router-dom";
import Seo from "../components/common/Seo.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import CategoryGrid from "../components/common/CategoryGrid.jsx";
import Steps from "../components/common/Steps.jsx";

export default function HomePage() {
  return (
    <>
      <Seo
        title="Funngro – Youth Projects, Brand Campaigns & Skill Building"
        description="Explore creative activities and project opportunities that help young people build practical skills and real-world experience."
      />

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">LEARN · EARN · GROW</span>
              <h1>Turn your skills into <em>real-world experience.</em></h1>
              <p className="lead">
                Discover creative projects, brand campaigns and flexible opportunities
                that help young people build confidence and learn useful skills.
              </p>
              <div className="hero-actions">
                <Link className="button" to="/teen">Explore teen opportunities →</Link>
                <a className="button button-secondary" href="#how-it-works">See how it works</a>
              </div>
              <div className="quick-facts">
                <div><strong>Real</strong><span>Brand campaigns</span></div>
                <div><strong>Creative</strong><span>Project types</span></div>
                <div><strong>Useful</strong><span>Future skills</span></div>
              </div>
            </div>

            <div className="hero-illustration" aria-label="Illustration of a sample project dashboard">
              <div className="dashboard-card">
                <div className="dashboard-top">Hey, Creator! <span>✦</span></div>
                <div className="dashboard-highlight">
                  <small>Your learning journey</small>
                  <strong>On the move 🚀</strong>
                  <p>Explore a task that matches your skills.</p>
                </div>
                <div className="task-row">Create a short video <b>NEW</b></div>
                <div className="task-row">Share product feedback <b>OPEN</b></div>
                <div className="task-row">Build your portfolio <b>GO</b></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="WHAT YOU CAN EXPLORE" title="Small projects. Big learning."
              description="Build practical experience through different kinds of brand-led activities." />
            <CategoryGrid />
          </div>
        </section>

        <section className="section section-soft" id="how-it-works">
          <div className="container">
            <SectionHeading eyebrow="SIMPLE PROCESS" title="How it works"
              description="Read each campaign brief carefully and follow its eligibility and safety rules." />
            <Steps />
          </div>
        </section>

        <section className="section">
          <div className="container callout">
            <div>
              <h2>Your next skill could open a new door.</h2>
              <p>Start by exploring projects that match what you enjoy doing.</p>
            </div>
            <Link className="button button-light" to="/teen">Visit the Teen page →</Link>
          </div>
        </section>
      </main>
    </>
  );
}
