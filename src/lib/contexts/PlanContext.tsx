'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// Define the state for a single plan for a user
export interface UserPlanState {
    status: 'active' | 'completed' | 'saved' | null;
    startDate?: string;
    completedExercises: Record<string, boolean>; // "dayIndex-exerciseIndex" -> boolean
}

interface PlanContextType {
    userPlans: Record<string, UserPlanState>;
    startPlan: (planId: string) => void;
    savePlan: (planId: string) => void;
    deletePlan: (planId: string) => void; // Remove from 'my plans' or 'saved'
    updateProgress: (planId: string, dayIdx: number, exIdx: number) => void;
    getPlanState: (planId: string) => UserPlanState;
    completePlan: (planId: string) => void;
}

const PlanContext = createContext<PlanContextType | undefined>(undefined);

export function PlanProvider({ children }: { children: React.ReactNode }) {
    const [userPlans, setUserPlans] = useState<Record<string, UserPlanState>>({});
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem('bare_user_plans');
        if (stored) {
            try {
                setUserPlans(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse user plans", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage whenever userPlans changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('bare_user_plans', JSON.stringify(userPlans));
        }
    }, [userPlans, isLoaded]);

    const getPlanState = (planId: string): UserPlanState => {
        return userPlans[planId] || { status: null, completedExercises: {} };
    };

    const startPlan = (planId: string) => {
        setUserPlans(prev => ({
            ...prev,
            [planId]: {
                ...prev[planId],
                status: 'active',
                startDate: new Date().toISOString(),
                completedExercises: prev[planId]?.completedExercises || {}
            }
        }));
    };

    const savePlan = (planId: string) => {
        setUserPlans(prev => ({
            ...prev,
            [planId]: {
                ...prev[planId],
                status: 'saved',
                // Preserve start date/progress if it was previously active? 
                // For now, let's keep it simple. If it was active, it stays active but marked saved? 
                // Actually, usually 'save' means 'bookmark'. 
                // If it's already active, we shouldn't downgrade it to saved usually, 
                // but let's assume this moves it to the 'Saved' tab.
                completedExercises: prev[planId]?.completedExercises || {}
            }
        }));
    };

    const deletePlan = (planId: string) => {
        setUserPlans(prev => {
            const newState = { ...prev };
            delete newState[planId];
            return newState;
        });
    };

    const updateProgress = (planId: string, dayIdx: number, exIdx: number) => {
        setUserPlans(prev => {
            const currentPlan = prev[planId] || { status: 'active', completedExercises: {} };
            const key = `${dayIdx}-${exIdx}`;
            const isCompleted = !!currentPlan.completedExercises[key];

            return {
                ...prev,
                [planId]: {
                    ...currentPlan,
                    status: currentPlan.status || 'active', // Ensure it's active if we are doing progress
                    completedExercises: {
                        ...currentPlan.completedExercises,
                        [key]: !isCompleted // Toggle
                    }
                }
            };
        });
    };

    const completePlan = (planId: string) => {
        setUserPlans(prev => ({
            ...prev,
            [planId]: {
                ...prev[planId],
                status: 'completed',
                completedExercises: prev[planId]?.completedExercises || {}
            }
        }));
    };

    return (
        <PlanContext.Provider value={{ userPlans, startPlan, savePlan, deletePlan, updateProgress, getPlanState, completePlan }}>
            {children}
        </PlanContext.Provider>
    );
}

export function usePlans() {
    const context = useContext(PlanContext);
    if (context === undefined) {
        throw new Error('usePlans must be used within a PlanProvider');
    }
    return context;
}
