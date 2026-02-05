import { PROMPT_TEMPLATES } from './prompts';

// Stubbed AI response generator
export const aiClient = {
    generatePlan: async (goal: string, equipment: string[], days: number) => {
        console.log('AI Generating Plan with prompt:', PROMPT_TEMPLATES.GENERATE_PLAN);
        // In a real app, this would call OpenAI
        return {
            message: "Plan generated successfully (Stub)"
        };
    },

    getCheckInMessage: async (completed: boolean, streak: number) => {
        console.log('AI Checking in:', PROMPT_TEMPLATES.CHECK_IN);
        return completed ? "Good work. Keep the momentum." : "Tomorrow is a new opportunity. Show up.";
    }
};
