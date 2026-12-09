import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";
import "./landingPage.scss";

const HERO_PILLARS = [
  {
    title: "Workout Plans",
    subtitle: "Personalized training",
    icon: (
      <svg
        width="18"
        height="18"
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
    title: "Diet Planning",
    subtitle: "Goal-based nutrition",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </svg>
    ),
  },
  {
    title: "Progress Tracking",
    subtitle: "Track your real progress",
    icon: (
      <svg
        width="18"
        height="18"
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
    title: "AI Guidance",
    subtitle: "Analyze, improve, grow",
    icon: (
      <svg
        width="18"
        height="18"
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

const DETAILED_FEATURES = [
  {
    tag: "01 / WORKOUTS",
    title: "Custom Weekly Splits & Live Sessions",
    description:
      "Build Push/Pull/Legs or full-body splits across Monday–Sunday with per-set reps, weights (kg/lb), and session tracking.",
  },
  {
    tag: "02 / NUTRITION",
    title: "Macro & Calorie Targets",
    description:
      "Align daily protein, carbs, and fats with your Bulking, Weight Loss, Muscle Gain, or Maintenance goal.",
  },
  {
    tag: "03 / PROGRESS",
    title: "Weight & Body Metric Trends",
    description:
      "Monitor weekly workout consistency, streaks, and body composition changes over 7D, 30D, 90D, and 1Y windows.",
  },
  {
    tag: "04 / AI COACH",
    title: "Actionable Plan Analysis",
    description:
      "Review your split volume and calorie balance with intelligent suggestions you can apply directly.",
  },
];

const PRICING_TIERS = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    description: "Everything you need to structure your training week.",
    features: [
      "Unlimited weekly workout plans",
      "Custom sets, reps, and kg/lb weights",
      "Daily focus dashboard & profile metrics",
    ],
    cta: "Get Started Free",
    featured: false,
  },
  {
    name: "Pro Athlete",
    price: "$9",
    period: "/month",
    description: "Full nutrition planning, body analytics, and AI coaching.",
    features: [
      "Everything in Starter",
      "Goal-based diet & macro planning",
      "AI plan analysis & smart adjustments",
    ],
    cta: "Start Pro Trial",
    featured: true,
  },
];

const LandingPage = () => {
  const [scrolled, setScrolled] = useState(false);

  useScrollReveal();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="landing-page" id="top">
      <header className={`landing-nav${scrolled ? " is-scrolled" : ""}`}>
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
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
          </nav>

          <div className="nav-actions">
            <Link to="/login" className="nav-login">
              Log In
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
            <div className="hero-badge">AI Powered Fitness Platform</div>

            <h1>
              Plan. Train. Eat.
              <br />
              Track. <span>Grow.</span>
            </h1>

            <p>
              A personalized fitness companion to plan workouts, manage your
              diet, track your progress, and reach your fitness goals — with the
              power of AI.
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

              <a href="#features" className="hero-btn ghost">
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
                See Features
              </a>
            </div>
          </div>

          <div className="hero-pillars">
            {HERO_PILLARS.map((item) => (
              <div key={item.title} className="pillar-card">
                <div className="pillar-icon">{item.icon}</div>
                <div className="pillar-text">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-section" id="features">
        <div className="section-head" data-reveal>
          <span className="section-tag">Features</span>
          <h2>One focused workspace for training, diet, and progress.</h2>
          <p>
            Every module connects to your personal fitness profile so your
            workouts, nutrition, and progress stay aligned.
          </p>
        </div>

        <div className="details-grid">
          {DETAILED_FEATURES.map((item, idx) => (
            <article
              key={item.title}
              className="detail-card"
              data-reveal
              style={{ "--reveal-delay": `${idx * 90}ms` }}
            >
              <span className="detail-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section" id="pricing">
        <div className="section-head" data-reveal>
          <span className="section-tag">Pricing</span>
          <h2>Start free. Upgrade when you want AI coaching.</h2>
          <p>
            Build your weekly training splits for free, with no credit card
            required.
          </p>
        </div>

        <div className="pricing-grid">
          {PRICING_TIERS.map((tier, idx) => (
            <div
              key={tier.name}
              className={`pricing-card${tier.featured ? " is-featured" : ""}`}
              data-reveal
              style={{ "--reveal-delay": `${idx * 110}ms` }}
            >
              <div className="pricing-top">
                <h3>{tier.name}</h3>
                <div className="price-row">
                  <span className="price">{tier.price}</span>
                  <span className="period">{tier.period}</span>
                </div>
                <p>{tier.description}</p>
              </div>

              <ul className="pricing-list">
                {tier.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>

              <Link
                to="/register"
                className={`pricing-btn${tier.featured ? " primary" : ""}`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-cta-section" id="about">
        <div className="cta-box" data-reveal>
          <div>
            <span className="section-tag">About FitTrack</span>
            <h2>Built to turn consistency into measurable results.</h2>
            <p>
              Set your goal in under a minute, organize your training split, and
              let FitTrack keep every session structured.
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
