export interface User {
    id: string;
    name: string;
    streak: number;
    experienceLevel: 'beginner' | 'intermediate' | 'advanced';
    equipment: string[];
    currentPlanId?: string;
    groupId?: string;
    joinedDate: string;
}

export interface Plan {
    id: string;
    userId: string;
    title: string;
    author?: string;
    description?: string; // Short discription
    detailedDescription?: string; // Long description for info page
    duration?: string;
    startDate: string;
    workouts: Workout[];
    nutritionRules: string[];
    status?: 'active' | 'completed' | 'saved';
    image?: string;
    participants?: number;
}

export interface Workout {
    dayIndex: number; // 0-6
    isRestDay: boolean;
    title: string;
    exercises: Exercise[];
    completed: boolean;
}

export interface Exercise {
    name: string;
    sets: number;
    reps: string;
    notes?: string;
    completed?: boolean;
    description?: string;
    content?: string;
}

export interface Group {
    id: string;
    name: string;
    memberIds: string[];
    messageOfTheDay?: string;
    progress: GroupMemberProgress[];
}

export interface GroupMemberProgress {
    userId: string;
    todayCompleted: boolean;
    streak: number;
}
