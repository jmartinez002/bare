'use client';

import { Workout } from '@/lib/types';
import { CheckCircle, Circle } from 'lucide-react';

interface WorkoutCardProps {
    workout: Workout;
    onComplete: () => void;
}

export function WorkoutCard({ workout, onComplete }: WorkoutCardProps) {
    return (
        <div style={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: 'var(--radius)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{workout.title}</h3>
                <span style={{
                    fontSize: '0.875rem',
                    color: 'hsl(var(--muted-foreground))',
                    backgroundColor: 'hsl(var(--secondary))',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '9999px'
                }}>
                    {workout.exercises.length} Exercises
                </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {workout.exercises.map((exercise, idx) => (
                    <div key={idx} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.9rem',
                        borderBottom: idx < workout.exercises.length - 1 ? '1px solid hsl(var(--border))' : 'none',
                        paddingBottom: idx < workout.exercises.length - 1 ? '0.5rem' : '0'
                    }}>
                        <span>{exercise.name}</span>
                        <span style={{ color: 'hsl(var(--muted-foreground))' }}>{exercise.sets} x {exercise.reps}</span>
                    </div>
                ))}
            </div>

            <button
                onClick={onComplete}
                disabled={workout.completed}
                style={{
                    marginTop: '0.5rem',
                    backgroundColor: workout.completed ? 'hsl(var(--muted))' : 'hsl(var(--primary))',
                    color: workout.completed ? 'hsl(var(--muted-foreground))' : 'hsl(var(--primary-foreground))',
                    border: 'none',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: workout.completed ? 'default' : 'pointer',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}
            >
                {workout.completed ? <CheckCircle size={18} /> : <Circle size={18} />}
                {workout.completed ? 'Completed' : 'Mark Complete'}
            </button>
        </div>
    );
}
