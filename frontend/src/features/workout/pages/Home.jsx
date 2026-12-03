import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";
import { useWorkout } from "../hooks/useWorkout";
import "../homePage.scss";

const DAYS_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const ORDERED_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const Home = () => {
  const navigate = useNavigate();
  const { user, handleLogout } = useAuth();
  const { plans, activePlan, setActivePlan, loading } = useWorkout();

  const todayName = DAYS_OF_WEEK[new Date().getDay()];
  const [selectedDay, setSelectedDay] = useState(todayName);

  const onLogout = async () => {
    await handleLogout();
    navigate("/login");
  };

  const todayPlan = activePlan?.days?.find((d) => d.day === todayName) || null;
  const selectedDayPlan =
    activePlan?.days?.find((d) => d.day === selectedDay) || null;

  const totalWeeklyExercises =
    activePlan?.days?.reduce((sum, d) => sum + (d.exercises?.length || 0), 0) ||
    0;

  return (
    <main className="home-page">
      <div className="home-container">
        <header className="home-header">
          <div className="brand-group">
            <div className="logo-box">
              <img src="/logo.png" width="26" height="26" alt="FitTrack" />
            </div>
            <div className="greeting">
              <h1>Welcome back, {user?.username || "Athlete"}</h1>
              <p>Today is {todayName} — stay consistent with your split.</p>
            </div>
          </div>

          <div className="header-actions">
            {plans.length > 1 && (
              <select
                className="plan-select"
                value={activePlan?._id || ""}
                onChange={(e) => {
                  const chosen = plans.find((p) => p._id === e.target.value);
                  if (chosen) setActivePlan(chosen);
                }}
                aria-label="Select active workout plan"
              >
                {plans.map((plan) => (
                  <option key={plan._id} value={plan._id}>
                    {plan.planName}
                  </option>
                ))}
              </select>
            )}

            <Link to="/workout" className="nav-btn primary">
              {activePlan ? "Manage Plans" : "+ Create Plan"}
            </Link>

            <button
              type="button"
              onClick={onLogout}
              className="nav-btn secondary"
            >
              Log out
            </button>
          </div>
        </header>

        {loading ? (
          <div className="loading-card">Loading your workout dashboard...</div>
        ) : !activePlan ? (
          <section className="empty-state">
            <h2>No workout plan yet</h2>
            <p>
              Build your weekly training split with exercises, sets, reps, and
              weights so your daily schedule appears right here.
            </p>
            <Link to="/workout" className="button primary-button create-btn">
              Create your first plan
            </Link>
          </section>
        ) : (
          <>
            <section className="stats-grid">
              <div className="stat-card">
                <span className="stat-label">Active Plan</span>
                <span className="stat-value">{activePlan.planName}</span>
                <span className="stat-sub">
                  {plans.length} saved {plans.length === 1 ? "plan" : "plans"}
                </span>
              </div>

              <div className="stat-card">
                <span className="stat-label">Today&apos;s Focus</span>
                <span className="stat-value">
                  {todayPlan ? todayPlan.workoutName : "Rest Day"}
                </span>
                <span className="stat-sub">
                  {todayPlan
                    ? `${todayPlan.exercises.length} exercises scheduled`
                    : "Recovery & mobility"}
                </span>
              </div>

              <div className="stat-card">
                <span className="stat-label">Weekly Split</span>
                <span className="stat-value">
                  {activePlan.days.length} / 7 days
                </span>
                <span className="stat-sub">
                  {totalWeeklyExercises} total exercises
                </span>
              </div>
            </section>

            <section className="dashboard-grid">
              <div className="panel">
                <div className="panel-header">
                  <h2>Weekly Schedule</h2>
                  <span className="badge">{activePlan.days.length} days</span>
                </div>

                <div className="week-list">
                  {ORDERED_DAYS.map((dayName) => {
                    const dayEntry = activePlan.days.find(
                      (d) => d.day === dayName,
                    );
                    const isSelected = selectedDay === dayName;
                    const isToday = todayName === dayName;

                    return (
                      <button
                        key={dayName}
                        type="button"
                        onClick={() => setSelectedDay(dayName)}
                        className={`day-item${isSelected ? " is-selected" : ""}`}
                      >
                        <div className="day-info">
                          <span className="day-name">
                            {dayName}
                            {isToday && <span className="today-tag">Today</span>}
                          </span>
                          <span className="workout-title">
                            {dayEntry ? dayEntry.workoutName : "Rest Day"}
                          </span>
                        </div>

                        <span className="exercise-count">
                          {dayEntry
                            ? `${dayEntry.exercises.length} ex`
                            : "Rest"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="panel">
                <div className="panel-header">
                  <h2>
                    {selectedDay} —{" "}
                    {selectedDayPlan ? selectedDayPlan.workoutName : "Rest Day"}
                  </h2>
                  {selectedDayPlan && (
                    <span className="badge">
                      {selectedDayPlan.exercises.length}{" "}
                      {selectedDayPlan.exercises.length === 1
                        ? "exercise"
                        : "exercises"}
                    </span>
                  )}
                </div>

                {!selectedDayPlan ? (
                  <div className="rest-day-box">
                    <h3>No workout scheduled for {selectedDay}</h3>
                    <p>Take time to recover or add this day in Manage Plans.</p>
                  </div>
                ) : selectedDayPlan.exercises.length === 0 ? (
                  <div className="rest-day-box">
                    <h3>No exercises added yet</h3>
                    <p>
                      This training day has no exercises configured in the plan.
                    </p>
                  </div>
                ) : (
                  <div className="exercise-list">
                    {selectedDayPlan.exercises.map((exercise, index) => (
                      <div
                        key={`${exercise.name}-${index}`}
                        className="exercise-card"
                      >
                        <div className="exercise-top">
                          <h3>{exercise.name}</h3>
                          <span>{exercise.totalSets} sets</span>
                        </div>

                        {exercise.sets?.length > 0 && (
                          <div className="sets-row">
                            {exercise.sets.map((set) => (
                              <span key={set.setNumber} className="set-pill">
                                Set {set.setNumber}: {set.reps} reps
                                {set.weight > 0
                                  ? ` × ${set.weight} ${exercise.weightUnit}`
                                  : " (BW)"}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
};

export default Home;
