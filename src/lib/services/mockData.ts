import { User, Plan, Group } from '@/lib/types';

export const MOCK_USER: User = {
    id: 'u1',
    name: 'Alex',
    streak: 5,
    experienceLevel: 'beginner',
    equipment: ['bodyweight', 'dumbbells'],
    currentPlanId: 'p1',
    groupId: 'g1',
    joinedDate: '2023-01-01',
};

export const MOCK_GROUP: Group = {
    id: 'g1',
    name: 'Morning Crew',
    memberIds: ['u1', 'u2', 'u3'],
    messageOfTheDay: 'Consistency is the key. You got this.',
    progress: [
        { userId: 'u1', todayCompleted: false, streak: 5 },
        { userId: 'u2', todayCompleted: true, streak: 12 },
        { userId: 'u3', todayCompleted: false, streak: 2 },
    ]
};

// Helper to generate N days of Workout + Devotional content
const generateWorkoutDays = (days: number) => {
    return Array.from({ length: days }).map((_, i) => {
        const dayNum = i + 1;
        return {
            dayIndex: i,
            isRestDay: false,
            title: `Day ${dayNum}`,
            completed: false, // Reset progress to 0
            exercises: [
                {
                    name: 'Devotional',
                    sets: 1,
                    reps: 'Read',
                    notes: 'Daily reflection',
                    completed: false,
                    content: `1 Timothy 4:8 (NIV)\n\n"For physical training is of some value, but godliness has value for all things, holding promise for both the present life and the life to come."\n\nReflection: Just as we discipline our bodies with physical exercise, we must also train our spirits for godliness. Let your workout today be an act of worship, honoring the temple God has given you.`
                },
                {
                    name: 'Pushups',
                    sets: 3,
                    reps: '15',
                    completed: false,
                    description: 'Perform 3 sets of 15 reps.\n\nStart in a high plank position with your hands slightly wider than shoulder-width apart. Lower your body until your chest nearly touches the floor. Push yourself back up to the starting position.'
                },
                {
                    name: 'Squats',
                    sets: 3,
                    reps: '15',
                    completed: false,
                    description: 'Perform 3 sets of 15 reps.\n\nStand with feet hip-width apart. Lower your hips back and down as if sitting in a chair. Keep your chest up and back straight. Return to standing.'
                },
                { name: 'Lunges', sets: 3, reps: '12/leg', completed: false, description: 'Perform 3 sets of 12 reps per leg.\n\nStep forward with one leg and lower your hips until both knees are bent at a 90-degree angle. Push back to the starting position.' },
                { name: 'Pullups', sets: 3, reps: '10', completed: false, description: 'Perform 3 sets of 10 reps.\n\nGrab the bar with palms facing away. Pull your body up until your chin is above the bar. Lower yourself back down with control.' },
                { name: 'Plank', sets: 3, reps: '60s', completed: false, description: 'Perform 3 sets of 60 seconds.\n\nHold a push-up position on your forearms. Keep your body in a straight line from head to heels.' },
                { name: 'Burpees', sets: 3, reps: '10', completed: false, description: 'Perform 3 sets of 10 reps.\n\nDrop into a squat, kick your feet back into a plank, perform a push-up, jump your feet back to your hands, and jump up explosively.' }
            ]
        };
    });
};

// Helper to create a plan
// Helper to create a plan
const createMockPlan = (id: string, title: string, author: string, duration: string, image: string, description: string, detailedDescription?: string): Plan => {
    // Parse duration to days
    let daysCount = 30; // default
    if (duration.toLowerCase().includes('week')) {
        const weeks = parseInt(duration) || 4;
        daysCount = weeks * 7;
    } else if (duration.toLowerCase().includes('day')) {
        daysCount = parseInt(duration) || 30;
    }

    return {
        id,
        userId: 'mock-user',
        title: title.replace(/\\n/g, ' '), // Normalize title for data
        author,
        duration,
        description,
        detailedDescription: detailedDescription || description,
        startDate: '', // Not started
        status: undefined, // Available to find
        image,
        participants: Math.floor(Math.random() * 500) + 50,
        nutritionRules: [],
        workouts: generateWorkoutDays(daysCount)
    };
};

export const MOCK_PLANS: Plan[] = [
    // Existing Plans (User State)
    {
        id: 'p1',
        userId: 'u1',
        title: 'Living Inside Out: Developing a Practical Awareness of Who You Are in Christ',
        author: 'The Faithlife Believers\' Network',
        duration: '10 Days',
        description: 'Developing a Practical Awareness of Who You Are in Christ',
        detailedDescription: "Living Inside Out: Developing a Practical Awareness of Who You Are in Christ is a 10-day faith devotional designed to help believers move from merely knowing biblical truths to living them out daily with confidence and Joy. This devotional guides readers through practical, Spirit-led ways to understand their identity in Christ and allow that identity to shape their thoughts, habits, decisions, and relationships.",
        startDate: new Date().toISOString(),
        status: 'active',
        image: '/plans/shred.png',
        participants: 204,
        nutritionRules: ['Drink 3L water'],
        workouts: generateWorkoutDays(10)
    },
    {
        id: 'p2',
        userId: 'u1',
        title: 'Total Body Power',
        author: 'BARE Fitness',
        duration: '4 Weeks',
        description: 'Build strength and power.',
        detailedDescription: "A comprehensive program to build total body strength and power using compound movements.",
        startDate: '2023-01-01',
        status: 'completed',
        image: '/plans/creative.png',
        participants: 120,
        nutritionRules: [],
        workouts: generateWorkoutDays(28)
    },
    {
        id: 'p3',
        userId: 'u1',
        title: 'HIIT Burner',
        author: 'Coach Sarah',
        duration: '14 Days',
        description: 'High intensity cardio.',
        detailedDescription: "Short, intense workouts to burn fat and improve cardiovascular health.",
        startDate: '',
        status: 'saved',
        image: '/plans/run.png',
        participants: 15,
        nutritionRules: [],
        workouts: generateWorkoutDays(14)
    },

    // Featured Plans
    createMockPlan('fp1', 'Build Your Foundation', 'BARE Fitness', '4 Weeks', '/plans/shred.png', 'Master the basics of strength.', 'A comprehensive 4-week program designed to master the basics of strength and mobility for sustainable growth.'),
    createMockPlan('fp2', 'Shred & Tone', 'Coach Mike', '6 Weeks', '/plans/run.png', 'Burn fat and define muscle.', 'High-intensity intervals combined with targeted resistance training to burn fat and define muscle.'),
    createMockPlan('fp3', 'Mind Over Matter', 'Dr. Emily', '30 Days', '/plans/creative.png', 'Mental toughness and endurance.', 'Discipline your mind and body with this rigorous 30-day challenge focusing on mental toughness and endurance.'),

    // New to Fitness
    createMockPlan('nf1', 'From Couch to 5K', 'RunDaily', '8 Weeks', '/plans/run.png', 'Start running today.', 'A gentle introduction to running that takes you from the couch to completing your first 5K race.'),
    createMockPlan('nf2', 'Foundations of Strength', 'BARE Fitness', '4 Weeks', '/plans/shred.png', 'Beginner strength training.', 'Learn the fundamental movements of strength training with this easy-to-follow beginner program.'),
    createMockPlan('nf3', 'Daily Mobility Routine', 'FlexFlow', '2 Weeks', '/plans/creative.png', 'Improve flexibility.', 'Simple daily routines to improve your range of motion and reduce stiffness.'),

    // Experienced
    createMockPlan('ex1', 'Advanced Hypertrophy', 'MuscleMech', '12 Weeks', '/plans/shred.png', 'Maximize muscle growth.', 'A high-volume hypertrophy program designed for experienced lifters looking to maximize muscle gain.'),
    createMockPlan('ex2', 'Marathon Prep', 'RunDaily', '16 Weeks', '/plans/run.png', 'Train for a marathon.', 'A rigorous 16-week training block to get you ready for race day.'),
    createMockPlan('ex3', 'Powerlifting Peaking', 'IronStrong', '6 Weeks', '/plans/shred.png', 'Peak for a meet.', 'A peaking program to maximize your 1RM on the big three lifts.'),

    // Home Workouts
    createMockPlan('hw1', 'No Gear, No Problem', 'BARE Fitness', '4 Weeks', '/plans/creative.png', 'Bodyweight only workouts.', 'Get fit anywhere with these effective bodyweight-only workouts.'),
    createMockPlan('hw2', 'Dumbbell Only Shred', 'Coach Sarah', '6 Weeks', '/plans/shred.png', 'Full body DB workouts.', 'Transform your body using only a pair of dumbbells.'),
    createMockPlan('hw3', 'Living Room Yoga', 'YogiKate', 'Ongoing', '/plans/creative.png', 'Relax and stretch.', 'Peaceful yoga flows you can do right in your living room.'),

    // Quick Sessions
    createMockPlan('qs1', '15 Min Morning Abs', 'CoreKing', '4 Weeks', '/plans/shred.png', 'Quick ab blasts.', 'Start your day with a fire in your core with these quick 15-minute routines.'),
    createMockPlan('qs2', 'Lunch Break HIIT', 'HIITNation', '4 Weeks', '/plans/run.png', 'Fast and intense.', 'Squeeze in a sweat session during your lunch break with these efficient HIIT workouts.')
];
