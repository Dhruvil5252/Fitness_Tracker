import { useContext } from "react";
import { WorkoutContext } from "../workout.context"
import { createWorkoutPlan, getWorkoutPlans } from "../services/workout.api";

export const useWorkout = () => {
    const context = useContext(WorkoutContext);
    if (!context) {
        throw new Error("useWorkout must be used inside a WorkoutProvider");
    }
    const { plans, setPlans, activePlan, setActivePlan, loading, setLoading } = context;

    const handleCreatePlan = async ({ planName, days }) => {
        setLoading(true);
        try {
            const data = await createWorkoutPlan({ planName, days });

            // Add new plan to list and set as active
            setPlans((prev) => [data.plan, ...prev]);
            setActivePlan(data.plan);
            return data.plan;
        } catch (err) {
            console.log(err);
            return null;
        } finally {
            setLoading(false);
        }
    }

    const handleFetchPlans = async () => {
        setLoading(true);
        try {
            const data = await getWorkoutPlans();
            const fetchPlans = data.plans || [];
            setPlans(fetchPlans);
            return fetchPlans;
        } catch (err) {
            console.log(err);
            return [];
        } finally {
            setLoading(false);
        }
    };
    return {
        plans,
        activePlan,
        setActivePlan,
        loading,
        handleCreatePlan,
        handleFetchPlans,
    };
};