import { createContext, useState, useEffect } from "react";
import { getWorkoutPlans } from "./services/workout.api";
import { useAuth } from "../auth/hooks/useAuth";

export const WorkoutContext = createContext();

export const WorkoutProvider =
    ({ children }) => {
        const { user, loading: authLoading } = useAuth();
        const [plans, setPlans] = useState([]);
        const [activePlan, setActivePlan] = useState(null);
        const [loading, setLoading] = useState(true);

        useEffect(() => {
            // 1. Wait until AuthProvider finishes checking the cookie (/api/auth/get-me)
            if(authLoading) return;

            // 2. If nobody is logged in, reset workout state and stop loading
            if(!user){
                setPlans([]);
                setActivePlan(null);
                setLoading(false);
                return;
            }

            // 3. User is logged in -> fetch their workout plans
            const fetchPlans = async () => {
                setLoading(true);
                try {
                    const data = await getWorkoutPlans();
                    setPlans(data.plans || []);

                    setActivePlan(data.plans?.[0] || null);
                } catch (err) {
                    console.log(err);
                } finally {
                    setLoading(false);
                }
            }

            fetchPlans();
        }, [user, authLoading])

        return (
            <WorkoutContext.Provider value={{ plans, setPlans, activePlan, setActivePlan, loading, setLoading }}>{children}</WorkoutContext.Provider>
        )
    }