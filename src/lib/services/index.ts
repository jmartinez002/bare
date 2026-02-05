import { User, Plan, Group } from '@/lib/types';
import { MOCK_USER, MOCK_PLANS, MOCK_GROUP } from './mockData';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const userService = {
    getCurrentUser: async (): Promise<User> => {
        await delay(300);
        return MOCK_USER;
    },

    updateStreak: async (newStreak: number): Promise<void> => {
        MOCK_USER.streak = newStreak;
    }
};

export const planService = {
    getCurrentPlan: async (userId: string): Promise<Plan> => {
        await delay(500);
        console.log(`Fetching plan for user ${userId}`);
        return MOCK_PLANS[0];
    },

    completeWorkout: async (planId: string, dayIndex: number): Promise<void> => {
        await delay(300);
        const plan = MOCK_PLANS.find(p => p.id === planId) || MOCK_PLANS[0]; // In a real app we'd find by ID
        if (plan && plan.workouts[dayIndex]) {
            plan.workouts[dayIndex].completed = true;
        }
    }
};

export const groupService = {
    getGroup: async (groupId: string): Promise<Group> => {
        await delay(400);
        console.log(`Fetching group ${groupId}`);
        return MOCK_GROUP;
    }
};
