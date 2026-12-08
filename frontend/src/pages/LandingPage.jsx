import { Link } from "react-router";
import "./landingPage.scss";

const FEATURES = [
  {
    title: "Workout Planning",
    description: "Create and track personalized workout routines.",
    featured: true,
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6.5 6.5v11" />
        <path d="M17.5 6.5v11" />
        <path d="M3.5 9v6" />
        <path d="M20.5 9v6" />
        <path d="M6.5 12h11" />
      </svg>
    ),
  },
  {
    title: "Diet & Nutrition",
    description: "Get smart diet plans based on your fitness goal.",
    featured: false,
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
        <path d="M10 2c1 .5 2 2 2 5" />
      </svg>
    ),
  },
  {
    title: "Progress Tracking",
    description: "Monitor your strength, weight, and fitness progress.",
    featured: false,
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 3v18h18" />
        <rect x="7" y="13" width="3" height="5" rx="1" />
        <rect x="12" y="9" width="3" height="9" rx="1" />
        <rect x="17" y="5" width="3" height="13" rx="1" />
      </svg>
    ),
  },
  {
    title: "AI Optimization",
    description: "Get AI insights to improve your workout and diet plan.",
    featured: false,
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
        <path d="M5 3v4" />
        <path d="M19 17v4" />
        <path d="M3 5h4" />
        <path d="M17 19h4" />
      </svg>
    ),
  },
];

const LandingPage = () => {
  return (
    <div className="landing-page" id="top">
      <header className="landing-nav">
        <div className="nav-inner">
          <a href="#top" className="brand">
            <img src="/logo.png" width="30" height="30" alt="FitTrack" />
            <span>FitTrack</span>
          </a>

          <nav className="nav-links" aria-label="Landing navigation">
            <a href="#top" className="is-active">
              Home
            </a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it Works</a>
            <a href="#about">About</a>
          </nav>

          <div className="nav-actions">
            <Link to="/login" className="nav-login">
              Log in
            </Link>
            <Link to="/register" className="nav-cta">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <section className="landing-hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-badge">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
              <span>Your Fitness Companion</span>
            </div>

            <h1>
              Plan. Track. Improve.
              <br />
              Achieve <span>Your Goal.</span>
            </h1>

            <p>
              A smart fitness platform to plan workouts, track your progress,
              get personalized diet plans, and reach your fitness goals faster.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="hero-btn primary">
                Get Started Free
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>

              <a href="#how-it-works" className="hero-btn ghost">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="10 8 16 12 10 16 10 8" />
                </svg>
                See How It Works
              </a>
            </div>
          </div>

          <div className="feature-strip" id="features">
            {FEATURES.map((item) => (
              <div
                key={item.title}
                className={`feature-card${item.featured ? " is-featured" : ""}`}
              >
                <div className="feature-icon">{item.icon}</div>
                <div className="feature-text">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <a
          href="#how-it-works"
          className="scroll-cue"
          aria-label="Scroll to How it Works"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </a>
      </section>

      <section className="landing-section" id="how-it-works">
        <div className="section-head">
          <span className="section-tag">How it Works</span>
          <h2>From goal setup to daily execution in three steps.</h2>
          <p>
            Configure your baseline profile once, structure your weekly split,
            and open straight into today&apos;s scheduled session.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-num">STEP 01</span>
            <h3>Set Your Baseline Profile</h3>
            <p>
              Enter your age, weight, height, activity level, and primary goal
              — Bulking, Weight Loss, Muscle Gain, or Maintenance.
            </p>
          </div>

          <div className="step-card">
            <span className="step-num">STEP 02</span>
            <h3>Build Your Weekly Split</h3>
            <p>
              Organize Monday–Sunday training days with custom workout names,
              exercises, target sets, reps, and weights in kg or lb.
            </p>
          </div>

          <div className="step-card">
            <span className="step-num">STEP 03</span>
            <h3>Train With Daily Clarity</h3>
            <p>
              Log in directly to your Home dashboard to see today&apos;s focus,
              switch between saved plans, and stay consistent every week.
            </p>
          </div>
        </div>
      </section>

      <section className="landing-cta-section" id="about">
        <div className="cta-box">
          <div>
            <h2>Built to keep your training focused.</h2>
            <p>
              Join FitTrack to structure your weekly routine and stay on track
              from day one.
            </p>
          </div>
          <Link to="/register" className="cta-btn">
            Create Your Account →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
