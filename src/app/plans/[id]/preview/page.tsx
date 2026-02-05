'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { MOCK_PLANS } from '@/lib/services/mockData';
import { usePlans } from '@/lib/contexts/PlanContext';
import { ChevronLeft, MoreHorizontal, Check, ChevronRight, Circle, Share, Settings, Info, Trash2, X as CloseIcon, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import styles from '../PlanDetail.module.css';

export default function PlanDetailPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const plan = MOCK_PLANS.find(p => p.id === id) || MOCK_PLANS[0];

    const [selectedDayIndex, setSelectedDayIndex] = useState(0);
    const { getPlanState, updateProgress, deletePlan, completePlan } = usePlans();
    const planState = getPlanState(id);
    // Track completion: "dayIndex-exerciseIndex" -> boolean
    const completedExercises = planState.completedExercises || {};

    const [showMenu, setShowMenu] = useState(false);
    const [showDetailMenu, setShowDetailMenu] = useState(false);
    const [showStopModal, setShowStopModal] = useState(false);
    const [showCompletionModal, setShowCompletionModal] = useState(false);

    // Exercise Detail Mode State
    const [activeExerciseIndex, setActiveExerciseIndex] = useState<number | null>(null);
    const [elapsedTime, setElapsedTime] = useState(0);

    // Timer Effect
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (activeExerciseIndex !== null) {
            interval = setInterval(() => {
                setElapsedTime(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [activeExerciseIndex]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return (
            <div style={{ lineHeight: 0.8 }}>
                {mins.toString().padStart(2, '0')}
                <br />
                {secs.toString().padStart(2, '0')}
            </div>
        );
    };

    if (!plan) return <div style={{ padding: '2rem' }}>Plan not found</div>;

    const days = plan.workouts.length > 0 ? plan.workouts : [];
    const currentDay = days[selectedDayIndex];

    const toggleExercise = (e: React.MouseEvent | null, dayIdx: number, exIdx: number) => {
        if (e) e.stopPropagation(); // Prevent row click if called from UI event

        // Optimistic update for check logic
        const key = `${dayIdx}-${exIdx}`;
        const isNowCompleted = !completedExercises[key];
        updateProgress(id, dayIdx, exIdx);

        if (isNowCompleted) {
            // Check if day is complete (will be complete after this update)
            const isDayComplete = currentDay.exercises.every((_, idx) =>
                idx === exIdx || completedExercises[`${dayIdx}-${idx}`]
            );

            if (isDayComplete) {
                // Trigger confetti
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                });

                // Check active plan completion
                const otherDaysComplete = days.every((d, dIdx) =>
                    dIdx === dayIdx || // current day is now complete
                    d.exercises.every((_, eIdx) => completedExercises[`${dIdx}-${eIdx}`])
                );

                if (otherDaysComplete) {
                    setTimeout(() => setShowCompletionModal(true), 1000);
                }
            }
        }
    };

    const getDisplayDate = (dayIdx: number) => {
        const startDateString = planState.startDate;
        const date = startDateString ? new Date(startDateString) : new Date(); // Use start date if active, else today

        // If it's a saved plan/no start date, we might want to just show relative days or hypothetical dates.
        // For now, defaulting to Today + idx is fine for preview.

        date.setDate(date.getDate() + dayIdx);
        return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
    };

    const calculateStatus = () => {
        if (!planState.startDate) return { text: 'On Track!', type: 'onTrack' };

        const start = new Date(planState.startDate);
        const now = new Date();

        // Calculate days passed since start (0-indexed, so day 1 is 0 days passed)
        // We want strict day diff: floor(now - start)
        const diffTime = Math.abs(now.getTime() - start.getTime());
        const daysPassed = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        // If we are on day X (daysPassed), we expect days 0 to X-1 to be complete?
        // Let's say we are on Day 3 (2 days passed). We expect Day 1 and Day 2 to be done.
        // So expectedCompleted = daysPassed.

        let expectedCompleted = daysPassed + 1; // Expecting to be working on today's workout, so previous ones done + this one maybe?
        // Actually accountability usually means "Are you keeping up?".
        // If I started 5 days ago, I should have finished 5 workouts (or be doing the 5th).
        // Let's assume 1 workout per day.

        // Count actually completed days
        let completedCount = 0;
        days.forEach((day, idx) => {
            const isDayComplete = day.exercises.length > 0 && day.exercises.every((_, exIdx) => completedExercises[`${idx}-${exIdx}`]);
            if (isDayComplete) completedCount++;
        });

        const diff = completedCount - expectedCompleted;

        // If I started today (0 days passed), expected = 1. If I did 0, diff = -1. "1 Missed"? No, today isn't over.
        // Let's relax it: expected = daysPassed. (So on Day 1, expected 0 done. On Day 2, expected 1 done).

        const strictExpected = daysPassed;

        // Re-calcing diff
        const statusDiff = completedCount - strictExpected;

        if (statusDiff < 0) {
            return { text: `${Math.abs(statusDiff)} Missed Days`, type: 'missed' };
        } else if (statusDiff > 0) {
            return { text: `${statusDiff} Days Ahead!`, type: 'ahead' };
        } else {
            return { text: 'On Track!', type: 'onTrack' };
        }
    };

    const status = calculateStatus();

    // --- Exercise Detail View ---
    if (activeExerciseIndex !== null && currentDay) {
        const exercise = currentDay.exercises[activeExerciseIndex];
        const isLastExercise = activeExerciseIndex === currentDay.exercises.length - 1;

        const handlePrev = () => {
            setActiveExerciseIndex(prev => (prev !== null && prev > 0 ? prev - 1 : null));
        };

        const handleNext = () => {
            // Update progress first
            updateProgress(id, selectedDayIndex, activeExerciseIndex);

            // Check if day is complete (will be complete after this update)
            const isDayComplete = currentDay.exercises.every((_, idx) =>
                idx === activeExerciseIndex || completedExercises[`${selectedDayIndex}-${idx}`]
            );

            if (isDayComplete) {
                // Trigger confetti
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                });

                // Check if Plan is complete
                const otherDaysComplete = days.every((d, dIdx) =>
                    dIdx === selectedDayIndex || // current day is now complete
                    d.exercises.every((_, eIdx) => completedExercises[`${dIdx}-${eIdx}`])
                );

                if (otherDaysComplete) {
                    setTimeout(() => setShowCompletionModal(true), 1000); // Small delay for confetti
                }
            }

            if (!isLastExercise) {
                setActiveExerciseIndex(prev => (prev !== null ? prev + 1 : null));
            } else {
                setActiveExerciseIndex(null); // Finish day
            }
        };

        return (
            <div className={styles.detailOverlay}>
                {/* Detail Header */}
                <div className={styles.detailHeader}>
                    <button onClick={() => setActiveExerciseIndex(null)} className={styles.detailHeaderButton}>
                        <ChevronLeft size={24} color="white" />
                    </button>
                    <span className={styles.detailHeaderTitle}>{exercise.name}</span>
                    <button onClick={() => setShowDetailMenu(!showDetailMenu)} style={{ background: 'none', border: 'none', padding: 0 }}>
                        <MoreHorizontal size={24} color="white" />
                    </button>
                    {showDetailMenu && (
                        <>
                            <div
                                style={{ position: 'fixed', inset: 0, zIndex: 160 }}
                                onClick={() => setShowDetailMenu(false)}
                            />
                            <div style={{
                                position: 'absolute',
                                top: '60px',
                                right: '0',
                                width: '220px', // Restored width
                                backgroundColor: 'rgba(0,0,0,0.5)', // Restored background
                                backdropFilter: 'blur(4px)',
                                borderRadius: '12px', // Restored radius
                                padding: '0.5rem', // Restored padding
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.5rem', // Adjusted gap
                                zIndex: 170,
                                boxShadow: '0 4px 20px rgba(0,0,0,0.5)', // Restored shadow
                                border: '1px solid rgba(255,255,255,0.1)' // Restored border
                            }}>
                                <button className={styles.menuItem} style={{
                                    background: 'none', border: 'none', color: 'white',
                                    fontSize: '1rem', fontWeight: 600,
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    fontFamily: 'inherit', cursor: 'pointer'
                                }}>
                                    <Share size={20} color="white" />
                                    <span>Share</span>
                                </button>
                                <button className={styles.menuItem} onClick={() => router.push(`/plans/${id}`)} style={{
                                    background: 'none', border: 'none', color: 'white',
                                    fontSize: '1rem', fontWeight: 600,
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    fontFamily: 'inherit', cursor: 'pointer'
                                }}>
                                    <Info size={20} color="white" />
                                    <span>Plan Info</span>
                                </button>
                                <button className={styles.menuItem} onClick={() => { setShowDetailMenu(false); setShowStopModal(true); }} style={{
                                    background: 'none', border: 'none', color: '#FF453A',
                                    fontSize: '1rem', fontWeight: 600,
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    fontFamily: 'inherit', cursor: 'pointer'
                                }}>
                                    <span>Stop Plan</span>
                                </button>
                            </div>
                        </>
                    )}
                </div>

                {/* Content */}
                <div className={styles.detailContent}>
                    <h2 className={styles.detailContentTitle}>
                        {currentDay.title}: {exercise.name}
                    </h2>

                    <div className={styles.detailDescription}>
                        {exercise.content || exercise.description || 'No description available.'}
                    </div>

                    {/* Timer Display */}
                    <div className={styles.timer}>
                        {formatTime(elapsedTime)}
                    </div>
                </div>

                {/* Detail Footer */}
                <div className={styles.detailFooter}>
                    {/* Previous Button - Only show if not first exercise */}
                    {activeExerciseIndex > 0 && (
                        <button
                            onClick={handlePrev}
                            className={styles.navButtonPrev}
                        >
                            <ChevronLeft size={24} color="white" />
                        </button>
                    )}

                    <div className={styles.footerInfo}>
                        <span className={styles.footerPlanTitle}>{plan.title}</span>
                        <span className={styles.footerDayTitle}>
                            {currentDay.title} • {activeExerciseIndex + 1} of {currentDay.exercises.length}
                        </span>
                    </div>

                    <button
                        onClick={handleNext}
                        className={styles.navButtonNext}
                    >
                        <ChevronRight size={24} color="black" />
                    </button>
                </div>
            </div>
        );
    }

    // --- Main Plan Detail View ---
    return (
        <div className={styles.container}>

            {/* Header / Nav */}
            <div className={styles.mainHeader}>
                <button onClick={() => router.back()} className={styles.backButton}>
                    <ChevronLeft size={24} />
                </button>
                <span className={styles.headerTitle}>{plan.title}</span>
                <button onClick={() => setShowMenu(!showMenu)} style={{ background: 'none', border: 'none', padding: 0 }}>
                    <MoreHorizontal size={24} color="white" />
                </button>
            </div>

            {/* Scrollable Content */}
            <div className={styles.scrollableContent}>

                {/* Hero / Banner */}
                <div className={styles.hero}>
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>
                            {plan.title.replace(' ', '\n')}
                        </h1>
                        <p className={styles.heroSubtitle}>(Workout Plan)</p>
                    </div>
                </div>

                {/* Horizontal Calendar */}
                <div className={styles.calendar}>
                    {days.map((day, idx) => {
                        const isSelected = idx === selectedDayIndex;
                        const isDayComplete = day.exercises.length > 0 && day.exercises.every((_, exIdx) => completedExercises[`${idx}-${exIdx}`]);

                        return (
                            <div
                                key={idx}
                                onClick={() => setSelectedDayIndex(idx)}
                                className={`${styles.dayCard} ${isSelected ? styles.dayCardSelected : ''}`}
                            >
                                <span className={styles.dayNumber} style={{ color: isSelected ? 'black' : 'white' }}>{idx + 1}</span>
                                <span className={styles.dayDate}>{getDisplayDate(idx)}</span>

                                {isDayComplete && (
                                    <div className={styles.dayCheckmark}>
                                        <Check size={12} color={isSelected ? "black" : "white"} strokeWidth={3} />
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>

                {/* Day Header info */}
                <div className={styles.dayHeader}>
                    <div className={styles.dayHeaderRow}>
                        <h2 className={styles.dayTitle}>
                            {getDisplayDate(selectedDayIndex)}
                        </h2>
                        { /* Updated Status Logic */}
                        <div className={`${styles.statusBadge} ${status.type === 'missed' ? styles.statusMissed :
                                status.type === 'ahead' ? styles.statusAhead :
                                    styles.statusOnTrack
                            }`}>
                            {status.text}
                        </div>
                    </div>
                </div>

                {/* Task List */}
                <div className={styles.taskList}>
                    {currentDay?.exercises.map((ex, i) => {
                        const isCompleted = completedExercises[`${selectedDayIndex}-${i}`];
                        return (
                            <div
                                key={i}
                                onClick={() => setActiveExerciseIndex(i)} // Navigate to detail
                                className={styles.taskItem}
                            >
                                <div className={styles.taskLeft}>
                                    {/* Checkbox */}
                                    <div
                                        onClick={(e) => toggleExercise(e, selectedDayIndex, i)}
                                        className={styles.checkboxWrapper}
                                    >
                                        {isCompleted ? (
                                            <Check size={24} color="white" strokeWidth={3} /> // Bigger CHECK
                                        ) : (
                                            <Circle size={24} color="#666" /> // Bigger CIRCLE
                                        )}
                                    </div>

                                    <div className={styles.taskTextWrapper}>
                                        <span className={styles.taskText}>
                                            {ex.name === 'Devotional' ? 'Devotional' : `${ex.sets} x ${ex.reps} ${ex.name}`}
                                        </span>
                                    </div>
                                </div>
                                <ChevronRight size={24} color="#666" className={styles.taskArrow} />
                            </div>
                        );
                    })}
                </div>

            </div>

            {/* Bottom Floating Action Button */}
            <div className={styles.floatingButtonContainer}>
                <button onClick={() => setActiveExerciseIndex(0)} className={styles.startButton}>
                    Start Session
                </button>
            </div>

            {/* Menu Dropdown */}
            {/* Menu Dropdown */}
            {showMenu && (
                <>
                    <div
                        style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                        onClick={() => setShowMenu(false)}
                    />
                    <div style={{
                        position: 'absolute',
                        top: '60px',
                        right: '0',
                        width: '220px', // Restored width
                        backgroundColor: 'rgba(0,0,0,0.5)', // Restored background
                        backdropFilter: 'blur(4px)',
                        borderRadius: '12px', // Restored radius
                        padding: '0.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        zIndex: 50,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.5)', // Restored shadow
                        border: '1px solid rgba(255,255,255,0.1)' // Restored border
                    }}>
                        <button className={styles.menuItem} style={{
                            background: 'none', border: 'none', color: 'white',
                            fontSize: '1rem', fontWeight: 600,
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            fontFamily: 'inherit', cursor: 'pointer'
                        }}>
                            <Share size={20} color="white" />
                            <span>Share</span>
                        </button>
                        <button className={styles.menuItem} onClick={() => router.push(`/plans/${id}`)} style={{
                            background: 'none', border: 'none', color: 'white',
                            fontSize: '1rem', fontWeight: 600,
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            fontFamily: 'inherit', cursor: 'pointer'
                        }}>
                            <Info size={20} color="white" />
                            <span>Plan Info</span>
                        </button>
                        <button className={styles.menuItem} onClick={() => { setShowMenu(false); setShowStopModal(true); }} style={{
                            background: 'none', border: 'none', color: '#FF453A',
                            fontSize: '1rem', fontWeight: 600,
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            fontFamily: 'inherit', cursor: 'pointer'
                        }}>
                            <span>Stop Plan</span>
                        </button>
                    </div>
                </>
            )}

            {/* Stop Plan Modal */}
            {showStopModal && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.85)',
                    zIndex: 100,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.5rem',
                    backdropFilter: 'blur(5px)'
                }}>
                    <div style={{
                        width: '100%',
                        maxWidth: '340px',
                        backgroundColor: '#1C1C1E', // Dark grey card
                        borderRadius: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '1.5rem',
                        position: 'relative'
                    }}>
                        {/* Close button */}
                        <button
                            onClick={() => setShowStopModal(false)}
                            style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                width: '30px',
                                height: '30px',
                                borderRadius: '50%',
                                backgroundColor: '#2C2C2E',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: 'none',
                                color: '#A1A1AA'
                            }}
                        >
                            <CloseIcon size={18} />
                        </button>

                        {/* Drag indicator */}
                        <div style={{ width: '40px', height: '4px', backgroundColor: '#3A3A3C', borderRadius: '2px', position: 'absolute', top: '12px', left: '50%', transform: 'translateX(-50%)' }} />

                        {/* Thumbnail */}
                        <div style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '16px',
                            backgroundColor: 'white',
                            marginBottom: '0.75rem',
                            backgroundImage: `url(${plan.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            boxShadow: '0 8px 16px rgba(0,0,0,0.3)'
                        }} />

                        <p style={{ color: '#A1A1AA', fontSize: '0.75rem', marginBottom: '1rem' }}>
                            by {plan.author || 'BARE Fitness'}
                        </p>

                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: 'white' }}>
                            Stop this Plan?
                        </h2>

                        <p style={{
                            fontSize: '0.875rem',
                            color: '#A1A1AA',
                            textAlign: 'center',
                            lineHeight: '1.4',
                            marginBottom: '1.5rem'
                        }}>
                            You'll lose your current progress, but you can restart the Plan anytime.
                        </p>

                        {/* Rating */}
                        <div style={{
                            width: '100%',
                            backgroundColor: '#2C2C2E',
                            borderRadius: '12px',
                            padding: '1rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            marginBottom: '1.5rem'
                        }}>
                            <span style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem' }}>Rate this Plan</span>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Star key={i} size={24} color="#666" strokeWidth={1.5} />
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <button
                            onClick={() => {
                                deletePlan(id);
                                router.push('/plans?tab=my_plans');
                            }}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '999px',
                                backgroundColor: 'white',
                                color: 'black',
                                border: 'none',
                                fontSize: '1rem',
                                fontWeight: 700,
                                marginBottom: '1rem',
                                cursor: 'pointer'
                            }}
                        >
                            Stop Plan
                        </button>

                        <button
                            onClick={() => setShowStopModal(false)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'white',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                cursor: 'pointer'
                            }}
                        >
                            Cancel
                        </button>

                    </div>
                </div>
            )}

            {/* Completion Modal */}
            {showCompletionModal && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.95)', // Darker background
                    zIndex: 200, // Higher than stop modal
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '1.5rem',
                    paddingTop: 'calc(60px + env(safe-area-inset-top))'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <button
                            onClick={() => setShowCompletionModal(false)}
                            style={{ background: 'none', border: 'none', color: 'white', fontSize: '1rem' }}
                        >
                            Close
                        </button>
                        <button style={{
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            backgroundColor: 'white', color: 'black',
                            border: 'none', borderRadius: '999px',
                            padding: '0.5rem 1rem', fontSize: '0.875rem', fontWeight: 600
                        }}>
                            <Share size={16} />
                            Share
                        </button>
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Congratulations!</h1>
                        <p style={{ color: '#A1A1AA', fontSize: '1rem', marginBottom: '2rem' }}>Plan Complete</p>

                        <div style={{
                            width: '100%',
                            aspectRatio: '16/9',
                            borderRadius: '16px',
                            backgroundColor: '#333',
                            marginBottom: '2rem',
                            backgroundImage: `url(${plan.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
                        }} />

                        {/* Rating Card */}
                        <div style={{
                            width: '100%',
                            backgroundColor: '#1C1C1E',
                            borderRadius: '20px',
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            marginBottom: 'auto'
                        }}>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Rate this Plan</span>
                            <span style={{ fontSize: '0.75rem', color: '#666', marginBottom: '1rem' }}>by {plan.author || 'BARE Fitness'}</span>
                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Star key={i} size={32} color="#666" strokeWidth={1.5} />
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                completePlan(id); // Mark as completed
                                setShowCompletionModal(false);
                                router.push('/plans?tab=completed'); // Navigate to completed tab
                            }}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '999px',
                                backgroundColor: 'white',
                                color: 'black',
                                border: 'none',
                                fontSize: '1rem',
                                fontWeight: 700,
                                marginTop: '2rem',
                                cursor: 'pointer',
                                marginBottom: '2rem'
                            }}
                        >
                            Continue
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
