import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useWorkout } from "../hooks/useWorkout";
import "../workoutPlan.scss";

const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function createEmptyExercise() {
  return {
    name: "",
    weightUnit: "kg",
    sets: [{ setNumber: 1, reps: 10, weight: 0 }],
  };
}

function createDayTemplate(day) {
  return {
    day,
    workoutName: "",
    exercises: [createEmptyExercise()],
  };
}

const WorkoutPlan = () => {
  const navigate = useNavigate();
  const { plans, activePlan, setActivePlan, loading, handleCreatePlan } =
    useWorkout();

  const [planName, setPlanName] = useState("");
  const [days, setDays] = useState([createDayTemplate("Monday")]);
  const [formError, setFormError] = useState("");

  const toggleDay = (dayName) => {
    setFormError("");
    setDays((prev) => {
      const exists = prev.some((d) => d.day === dayName);
      if (exists) {
        return prev.filter((d) => d.day !== dayName);
      }

      const next = [...prev, createDayTemplate(dayName)];
      return next.sort(
        (a, b) => DAYS_OF_WEEK.indexOf(a.day) - DAYS_OF_WEEK.indexOf(b.day),
      );
    });
  };

  const updateDayName = (dayName, workoutName) => {
    setFormError("");
    setDays((prev) =>
      prev.map((d) => (d.day === dayName ? { ...d, workoutName } : d)),
    );
  };

  const addExercise = (dayName) => {
    setFormError("");
    setDays((prev) =>
      prev.map((d) =>
        d.day === dayName
          ? { ...d, exercises: [...d.exercises, createEmptyExercise()] }
          : d,
      ),
    );
  };

  const removeExercise = (dayName, exIndex) => {
    setFormError("");
    setDays((prev) =>
      prev.map((d) =>
        d.day === dayName
          ? {
              ...d,
              exercises: d.exercises.filter((_, idx) => idx !== exIndex),
            }
          : d,
      ),
    );
  };

  const updateExerciseField = (dayName, exIndex, field, value) => {
    setFormError("");
    setDays((prev) =>
      prev.map((d) =>
        d.day === dayName
          ? {
              ...d,
              exercises: d.exercises.map((ex, idx) =>
                idx === exIndex ? { ...ex, [field]: value } : ex,
              ),
            }
          : d,
      ),
    );
  };

  const addSet = (dayName, exIndex) => {
    setFormError("");
    setDays((prev) =>
      prev.map((d) => {
        if (d.day !== dayName) return d;
        return {
          ...d,
          exercises: d.exercises.map((ex, idx) => {
            if (idx !== exIndex || ex.sets.length >= 20) return ex;
            const lastSet = ex.sets[ex.sets.length - 1];
            const nextSet = {
              setNumber: ex.sets.length + 1,
              reps: lastSet ? lastSet.reps : 10,
              weight: lastSet ? lastSet.weight : 0,
            };
            return { ...ex, sets: [...ex.sets, nextSet] };
          }),
        };
      }),
    );
  };

  const removeSet = (dayName, exIndex, setIndex) => {
    setFormError("");
    setDays((prev) =>
      prev.map((d) => {
        if (d.day !== dayName) return d;
        return {
          ...d,
          exercises: d.exercises.map((ex, idx) => {
            if (idx !== exIndex || ex.sets.length <= 1) return ex;
            const remaining = ex.sets
              .filter((_, sIdx) => sIdx !== setIndex)
              .map((s, i) => ({ ...s, setNumber: i + 1 }));
            return { ...ex, sets: remaining };
          }),
        };
      }),
    );
  };

  const updateSetField = (dayName, exIndex, setIndex, field, value) => {
    setFormError("");
    setDays((prev) =>
      prev.map((d) => {
        if (d.day !== dayName) return d;
        return {
          ...d,
          exercises: d.exercises.map((ex, idx) => {
            if (idx !== exIndex) return ex;
            return {
              ...ex,
              sets: ex.sets.map((s, sIdx) =>
                sIdx === setIndex ? { ...s, [field]: value } : s,
              ),
            };
          }),
        };
      }),
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (days.length === 0) {
      setFormError("Select at least one training day for your workout plan.");
      return;
    }

    for (const dayEntry of days) {
      if (dayEntry.workoutName.trim().length < 2) {
        setFormError(
          `Enter a workout name (at least 2 characters) for ${dayEntry.day}.`,
        );
        return;
      }

      for (const ex of dayEntry.exercises) {
        if (!ex.name.trim()) {
          setFormError(`Enter a name for every exercise in ${dayEntry.day}.`);
          return;
        }
        for (const s of ex.sets) {
          const reps = Number(s.reps);
          const weight = Number(s.weight || 0);
          if (!Number.isInteger(reps) || reps < 1 || reps > 500) {
            setFormError(
              `Reps for "${ex.name}" (${dayEntry.day}) must be a whole number between 1 and 500.`,
            );
            return;
          }
          if (Number.isNaN(weight) || weight < 0 || weight > 1000) {
            setFormError(
              `Weight for "${ex.name}" (${dayEntry.day}) must be between 0 and 1000.`,
            );
            return;
          }
        }
      }
    }

    const formattedDays = days.map((d) => ({
      day: d.day,
      workoutName: d.workoutName.trim(),
      exercises: d.exercises.map((ex) => ({
        name: ex.name.trim(),
        weightUnit: ex.weightUnit,
        totalSets: ex.sets.length,
        sets: ex.sets.map((s, idx) => ({
          setNumber: idx + 1,
          reps: Number(s.reps),
          weight: Number(s.weight || 0),
        })),
      })),
    }));

    const createdPlan = await handleCreatePlan({
      planName: planName.trim() || "My Workout Plan",
      days: formattedDays,
    });

    if (!createdPlan) {
      setFormError("Unable to save your workout plan. Please try again.");
      return;
    }

    navigate("/");
  };

  return (
    <main className="workout-plan-page">
      <div className="plan-container">
        <header className="plan-header">
          <div className="header-left">
            <div className="logo-box">
              <img src="/logo.png" width="26" height="26" alt="FitTrack" />
            </div>
            <div>
              <h1>Workout Plans</h1>
              <p>Build a custom weekly split or switch your active plan.</p>
            </div>
          </div>

          <Link to="/" className="back-btn">
            ← Back to Dashboard
          </Link>
        </header>

        {plans.length > 0 && (
          <section className="panel">
            <div className="panel-title-row">
              <h2>Saved Plans</h2>
              <span className="count-badge">{plans.length} saved</span>
            </div>

            <div className="saved-plans-grid">
              {plans.map((plan) => {
                const isActive = activePlan?._id === plan._id;
                return (
                  <div
                    key={plan._id}
                    className={`saved-plan-card${isActive ? " is-active" : ""}`}
                  >
                    <div className="plan-meta">
                      <h3>{plan.planName}</h3>
                      <span>
                        {plan.days?.length || 0} training{" "}
                        {plan.days?.length === 1 ? "day" : "days"}
                      </span>
                    </div>

                    {isActive ? (
                      <span className="active-tag">Active Plan</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActivePlan(plan)}
                        className="select-plan-btn"
                      >
                        Set Active
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="panel">
          <div className="panel-title-row">
            <h2>Create New Workout Plan</h2>
            <span className="count-badge">{days.length} / 7 days</span>
          </div>

          <form className="plan-form" onSubmit={handleSubmit}>
            <div className="field-group">
              <label htmlFor="planName">Plan Name</label>
              <input
                id="planName"
                type="text"
                value={planName}
                onChange={(e) => {
                  setFormError("");
                  setPlanName(e.target.value);
                }}
                placeholder="e.g., Push / Pull / Legs"
                maxLength={100}
              />
            </div>

            <div className="field-group">
              <label>Select Training Days</label>
              <div className="day-pills">
                {DAYS_OF_WEEK.map((dayName) => {
                  const enabled = days.some((d) => d.day === dayName);
                  return (
                    <button
                      key={dayName}
                      type="button"
                      onClick={() => toggleDay(dayName)}
                      className={`day-pill${enabled ? " is-enabled" : ""}`}
                    >
                      {dayName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="days-editor-list">
              {days.map((dayEntry) => (
                <div key={dayEntry.day} className="day-card">
                  <div className="day-card-header">
                    <h3>{dayEntry.day}</h3>
                    <button
                      type="button"
                      onClick={() => toggleDay(dayEntry.day)}
                      className="remove-day-btn"
                    >
                      Remove Day
                    </button>
                  </div>

                  <div className="field-group">
                    <label htmlFor={`workout-${dayEntry.day}`}>
                      Workout Focus Name
                    </label>
                    <input
                      id={`workout-${dayEntry.day}`}
                      type="text"
                      value={dayEntry.workoutName}
                      onChange={(e) =>
                        updateDayName(dayEntry.day, e.target.value)
                      }
                      placeholder="e.g., Push Day, Upper Body, Legs"
                      minLength={2}
                      maxLength={100}
                      required
                    />
                  </div>

                  <div className="exercises-list">
                    {dayEntry.exercises.map((ex, exIndex) => (
                      <div
                        key={`${dayEntry.day}-ex-${exIndex}`}
                        className="exercise-box"
                      >
                        <div className="exercise-row">
                          <div className="field-group">
                            <label>Exercise Name</label>
                            <input
                              type="text"
                              value={ex.name}
                              onChange={(e) =>
                                updateExerciseField(
                                  dayEntry.day,
                                  exIndex,
                                  "name",
                                  e.target.value,
                                )
                              }
                              placeholder="e.g., Bench Press"
                              maxLength={100}
                              required
                            />
                          </div>

                          <div className="field-group">
                            <label>Unit</label>
                            <select
                              value={ex.weightUnit}
                              onChange={(e) =>
                                updateExerciseField(
                                  dayEntry.day,
                                  exIndex,
                                  "weightUnit",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="kg">kg</option>
                              <option value="lb">lb</option>
                            </select>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeExercise(dayEntry.day, exIndex)}
                            className="remove-ex-btn"
                          >
                            Remove
                          </button>
                        </div>

                        <div className="sets-section">
                          <div className="sets-header">
                            <span>Sets ({ex.sets.length})</span>
                            <button
                              type="button"
                              onClick={() => addSet(dayEntry.day, exIndex)}
                              className="add-set-btn"
                            >
                              + Add Set
                            </button>
                          </div>

                          {ex.sets.map((s, setIndex) => (
                            <div
                              key={`${dayEntry.day}-ex-${exIndex}-set-${setIndex}`}
                              className="set-row"
                            >
                              <span className="set-label">
                                Set {setIndex + 1}
                              </span>
                              <input
                                type="number"
                                min={1}
                                max={500}
                                value={s.reps}
                                onChange={(e) =>
                                  updateSetField(
                                    dayEntry.day,
                                    exIndex,
                                    setIndex,
                                    "reps",
                                    e.target.value,
                                  )
                                }
                                placeholder="Reps"
                                aria-label={`Set ${setIndex + 1} reps`}
                                required
                              />
                              <input
                                type="number"
                                min={0}
                                max={1000}
                                step="any"
                                value={s.weight}
                                onChange={(e) =>
                                  updateSetField(
                                    dayEntry.day,
                                    exIndex,
                                    setIndex,
                                    "weight",
                                    e.target.value,
                                  )
                                }
                                placeholder={`Weight (${ex.weightUnit})`}
                                aria-label={`Set ${setIndex + 1} weight`}
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  removeSet(dayEntry.day, exIndex, setIndex)
                                }
                                disabled={ex.sets.length <= 1}
                                className="remove-set-btn"
                                aria-label={`Remove set ${setIndex + 1}`}
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => addExercise(dayEntry.day)}
                    className="add-ex-btn"
                  >
                    + Add Exercise to {dayEntry.day}
                  </button>
                </div>
              ))}
            </div>

            {formError && (
              <p className="plan-error" role="alert">
                {formError}
              </p>
            )}

            <div className="submit-row">
              <button
                type="submit"
                className="save-plan-btn"
                disabled={loading}
              >
                {loading ? "Saving Plan..." : "Save Workout Plan"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};

export default WorkoutPlan;
