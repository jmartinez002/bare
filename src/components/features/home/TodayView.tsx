'use client';

import { useState } from 'react';
import { Workout, Plan, User } from '@/lib/types';
import { WorkoutCard } from '@/components/features/WorkoutCard';
import { Quote, X, ArrowRight, Flame, Trophy, Dumbbell, Activity, Sun, Leaf, Weight } from 'lucide-react';

interface TodayViewProps {
    user: User | null;
    plan: Plan | null;
    todayWorkout: Workout | null;
    onCompleteWorkout: () => void;
}

export function TodayView({ user, plan, todayWorkout, onCompleteWorkout }: TodayViewProps) {
    const [showChallenge, setShowChallenge] = useState(true);
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Next Challenge Card (Dismissible) - Moved to Top */}
            {showChallenge && (
                <section>
                    <div style={{
                        position: 'relative',
                        backgroundColor: 'none',
                        padding: '0.5rem',
                        borderRadius: 'var(--radius)',
                        border: 'none'
                    }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 700, lineHeight: '1.2' }}>{user?.name?.split(' ')[0] || 'You'}, here's your next challenge</h3>
                                    <ArrowRight size={16} className="text-blue-400" fill="currentColor" />
                                </div>
                                <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', lineHeight: '1.3' }}>
                                    Complete one Plan day for 21 days in a row to earn a special Badge!
                                </p>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.25rem' }}>
                                    <button style={{ fontSize: '0.75rem', fontWeight: 600, background: 'none', border: 'none', color: 'white', padding: 0, cursor: 'pointer' }}>
                                        Choose A Plan
                                    </button>
                                    <button
                                        onClick={() => setShowChallenge(false)}
                                        style={{ fontSize: '0.75rem', fontWeight: 400, background: 'none', border: 'none', color: 'hsl(var(--muted-foreground))', padding: 0, cursor: 'pointer' }}
                                    >
                                        Dismiss
                                    </button>
                                </div>
                            </div>

                            {/* Badge Image Helper - Keeps it horizontally aligned to the right */}
                            <div style={{ width: '60px', height: '60px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, backgroundColor: '#333' }}>
                                {/* Placeholder for the 21 days badge */}
                                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#CD7F32' }}>
                                    <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>21</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Hero Card - Daily Focus */}
            <section style={{
                position: 'relative',
                height: '300px',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '1.5rem',
                color: 'white',
                boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
            }}>
                {/* Background Image Layer - Placeholder color for now if image missing */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: '#1a1a1a', // Fallback
                    backgroundImage: `url('/hero-bg.png')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    zIndex: 0
                }} />

                {/* Gradient Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.9))',
                    zIndex: 1
                }} />

                <div style={{ position: 'relative', zIndex: 2 }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        backdropFilter: 'blur(4px)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        marginBottom: '1rem'
                    }}>
                        <Quote size={12} />
                        <span>Daily Verse</span>
                    </div>
                    {/* Christian / Discipline Quote (ESV) */}
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, lineHeight: '1.3', marginBottom: '0.5rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                        "But I discipline my body and keep it under control, lest after preaching to others I myself should be disqualified."
                    </h2>
                    <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>1 Corinthians 9:27</p>
                </div>
            </section>

            {/* Made For You - Plans */}
            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Made for you</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {/* Plan Card 1 */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1.25rem',
                        backgroundColor: '#2A2A2A', // Charcoal Grey
                        borderRadius: 'var(--radius)',
                        border: 'none',
                        cursor: 'pointer'
                    }}>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#A1A1AA', marginBottom: '0.25rem' }}>30 Days</p>
                            <h4 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Strength Starter</h4>
                        </div>
                        {/* Placeholder for Plan Image */}
                        <div style={{ width: '60px', height: '60px', borderRadius: '8px', backgroundColor: 'hsl(var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Dumbbell size={24} className="text-foreground" />
                        </div>
                    </div>

                    {/* Plan Card 2 */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1.25rem',
                        backgroundColor: '#2A2A2A', // Charcoal Grey
                        borderRadius: 'var(--radius)',
                        border: 'none', // Removed border
                        cursor: 'pointer'
                    }}>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#A1A1AA', marginBottom: '0.25rem' }}>45 Days</p>
                            <h4 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Endurance Master</h4>
                        </div>
                        {/* Placeholder for Plan Image */}
                        <div style={{ width: '60px', height: '60px', borderRadius: '8px', backgroundColor: 'hsl(var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Activity size={24} className="text-foreground" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Badges - Sideways Scrollable */}
            <section>
                {/* Single Card Container */}
                <div style={{
                    backgroundColor: '#2A2A2A', // Charcoal Grey
                    borderRadius: 'var(--radius)',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Badges</h3>
                    </div>

                    {/* Horizontal Scroll Container */}
                    <div style={{
                        display: 'flex',
                        gap: '2rem',
                        overflowX: 'auto',
                        padding: '0.5rem', // Added padding to all sides to prevent shadow clipping
                        scrollbarWidth: 'none', /* Firefox */
                        msOverflowStyle: 'none'  /* IE 10+ */
                    }}>
                        {/* Badge 1 */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '80px', gap: '0.5rem' }}>
                            <div style={{ width: '96px', height: '96px', borderRadius: '50%', backgroundColor: '#FFD700', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                <Sun size={40} className="text-white" fill="currentColor" />
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, textAlign: 'center', color: 'white' }}>Early Riser</span>
                        </div>

                        {/* Badge 2 */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '80px', gap: '0.5rem' }}>
                            <div style={{ width: '96px', height: '96px', borderRadius: '50%', backgroundColor: '#C0C0C0', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                <Flame size={40} className="text-white" fill="currentColor" />
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, textAlign: 'center', color: 'white' }}>Streak King</span>
                        </div>

                        {/* Badge 3 */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '80px', gap: '0.5rem' }}>
                            <div style={{ width: '96px', height: '96px', borderRadius: '50%', backgroundColor: '#CD7F32', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                <Weight size={40} className="text-white" fill="currentColor" />
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, textAlign: 'center', color: 'white' }}>Heavy Lifter</span>
                        </div>

                        {/* Badge 4 */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '80px', gap: '0.5rem' }}>
                            <div style={{ width: '96px', height: '96px', borderRadius: '50%', backgroundColor: '#E5E4E2', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                <Leaf size={40} className="text-white" fill="currentColor" />
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, textAlign: 'center', color: 'white' }}>Zen Master</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                        <button style={{
                            padding: '0.5rem 0.5rem', // Reduced padding
                            borderRadius: '100px',
                            backgroundColor: '#454545ff',
                            fontSize: '0.5rem', // Smaller text
                            color: 'white',
                            fontWeight: 500,
                            cursor: 'pointer',
                            border: 'none',
                            textDecoration: 'none' // Optional: make it look like a link or keep plain
                        }}>
                            View All
                        </button>
                    </div>
                </div>
            </section>

        </div>
    );
}
