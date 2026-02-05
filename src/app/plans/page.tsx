'use client';

import { useState, useEffect, Suspense } from 'react';
import { Plan } from '@/lib/types';
import { MOCK_PLANS } from '@/lib/services/mockData';
import { usePlans } from '@/lib/contexts/PlanContext';
import { PlanCard } from '@/components/features/plans/PlanCard';
import { Search } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

type Tab = 'my_plans' | 'find_plans' | 'saved' | 'completed';

function PlansContent() {
    const [activeTab, setActiveTab] = useState<Tab>('my_plans');
    const router = useRouter();
    const searchParams = useSearchParams();

    // Filter plans based on valid statuses from Context 
    const { userPlans, getPlanState } = usePlans();

    // Derived state for plans
    const myPlans = MOCK_PLANS.filter(p => getPlanState(p.id).status === 'active');
    const completedPlans = MOCK_PLANS.filter(p => getPlanState(p.id).status === 'completed');
    const savedPlans = MOCK_PLANS.filter(p => getPlanState(p.id).status === 'saved');

    // Effect to handle navigation from Discover page OR default logic
    useEffect(() => {
        const tabParam = searchParams.get('tab');
        if (tabParam && ['my_plans', 'find_plans', 'saved', 'completed'].includes(tabParam)) {
            setActiveTab(tabParam as Tab);
        } else {
            // Default logic: If no tab param, check active plans
            // We need to wait for context to load technically, but for now we can rely on initial render or next render
            if (myPlans.length > 0) {
                setActiveTab('my_plans');
            } else {
                setActiveTab('find_plans');
            }
        }
    }, [searchParams, myPlans.length]); // Depend on myPlans.length directly or userPlans? myPlans is derived so it works.

    const handlePlanClick = (planId: string) => {
        router.push(`/plans/${planId}`);
    };

    // Mock Data for Find Plans
    const FEATURED_PLANS = [
        {
            id: 'fp1',
            title: "BUILD\nYOUR\nFOUNDATION",
            subtitle: "A comprehensive 4-week program designed to master<br/>the basics of strength and mobility for sustainable growth.",
            image: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
            accentColor: "#333"
        },
        {
            id: 'fp2',
            title: "SHRED\n&\nTONE",
            subtitle: "High-intensity intervals combined with targeted<br/>resistance training to burn fat and define muscle.",
            image: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
            accentColor: "#5e4b8b"
        },
        {
            id: 'fp3',
            title: "MIND\nOVER\nMATTER",
            subtitle: "Discipline your mind and body with this rigorous<br/>30-day challenge focusing on mental toughness and endurance.",
            image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            accentColor: "#c73e52"
        }
    ];

    const TOPICS = [
        { label: 'Hypertrophy', color: '#e62222' },
        { label: 'Endurance', color: '#1a8ca4' },
        { label: 'Mobility', color: '#7a823e' },
        { label: 'Fat Loss', color: '#e9005c' },
        { label: 'Power', color: '#ba5c00' },
        { label: 'Recovery', color: '#3d6d85' },
    ];

    const FILTERS = ['New', 'Strength', 'Cardio', 'Flexibility', 'HIIT', 'Yoga'];

    const PLAN_SECTIONS = [
        {
            title: "New to Fitness",
            plans: [
                {
                    id: 'nf1',
                    title: 'From Couch to 5K',
                    duration: '8 Weeks',
                    image: '/plans/run.png'
                },
                {
                    id: 'nf2',
                    title: 'Foundations of Strength',
                    duration: '4 Weeks',
                    image: '/plans/shred.png'
                },
                {
                    id: 'nf3',
                    title: 'Daily Mobility Routine',
                    duration: '2 Weeks',
                    image: '/plans/creative.png'
                }
            ]
        },
        {
            title: "Experienced",
            plans: [
                {
                    id: 'ex1',
                    title: 'Advanced Hypertrophy',
                    duration: '12 Weeks',
                    image: '/plans/shred.png'
                },
                {
                    id: 'ex2',
                    title: 'Marathon Prep',
                    duration: '16 Weeks',
                    image: '/plans/run.png'
                },
                {
                    id: 'ex3',
                    title: 'Powerlifting Peaking',
                    duration: '6 Weeks',
                    image: '/plans/shred.png'
                }
            ]
        },
        {
            title: "Home Workouts",
            plans: [
                {
                    id: 'hw1',
                    title: 'No Gear, No Problem',
                    duration: '4 Weeks',
                    image: '/plans/creative.png'
                },
                {
                    id: 'hw2',
                    title: 'Dumbbell Only Shred',
                    duration: '6 Weeks',
                    image: '/plans/shred.png'
                },
                {
                    id: 'hw3',
                    title: 'Living Room Yoga',
                    duration: 'Ongoing',
                    image: '/plans/creative.png'
                }
            ]
        },
        {
            title: "Quick Sessions",
            plans: [
                {
                    id: 'qs1',
                    title: '15 Min Morning Abs',
                    duration: '4 Weeks',
                    image: '/plans/shred.png'
                },
                {
                    id: 'qs2',
                    title: 'Lunch Break HIIT',
                    duration: '4 Weeks',
                    image: '/plans/run.png'
                }
            ]
        }
    ];

    return (
        <div className="mobile-container">
            <main style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: 'calc(60px + 1rem + env(safe-area-inset-bottom))' }}>

                {/* Header */}
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Plans</h1>
                    <button style={{ background: 'none', border: 'none', color: 'white' }}>
                        <Search size={24} />
                    </button>
                </header>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: '0.5rem', paddingBottom: '0.25rem' }}>
                    {[
                        { id: 'my_plans', label: 'My Plans' },
                        { id: 'find_plans', label: 'Find Plans' },
                        { id: 'saved', label: 'Saved' },
                        { id: 'completed', label: 'Completed' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as Tab)}
                            style={{
                                flex: 1, // Distribute space evenly
                                padding: '0.5rem 0', // Compact padding
                                borderRadius: '999px',
                                backgroundColor: activeTab === tab.id ? 'white' : '#2A2A2A',
                                color: activeTab === tab.id ? 'black' : '#A1A1AA',
                                border: 'none',
                                fontSize: '0.75rem', // Smaller text
                                fontWeight: 600,
                                whiteSpace: 'nowrap',
                                cursor: 'pointer',
                                textAlign: 'center'
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {activeTab === 'my_plans' && (
                        <>
                            {myPlans.map(plan => (
                                <PlanCard key={plan.id} plan={plan} onClick={() => router.push(`/plans/${plan.id}/preview`)} />
                            ))}
                            {myPlans.length === 0 && <p style={{ color: '#A1A1AA', fontSize: '0.875rem' }}>No active plans.</p>}
                        </>
                    )}

                    {activeTab === 'completed' && (
                        <>
                            {completedPlans.map(plan => (
                                <PlanCard key={plan.id} plan={plan} onClick={() => handlePlanClick(plan.id)} />
                            ))}
                        </>
                    )}

                    {activeTab === 'saved' && (
                        <>
                            {savedPlans.map(plan => (
                                <PlanCard key={plan.id} plan={plan} onClick={() => handlePlanClick(plan.id)} />
                            ))}
                        </>
                    )}

                    {activeTab === 'find_plans' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                            {/* Featured Plans Carousel */}
                            <div style={{
                                display: 'flex',
                                gap: '1rem',
                                overflowX: 'auto',
                                scrollbarWidth: 'none',
                                msOverflowStyle: 'none',
                                paddingRight: '1.5rem' // Padding for last item
                            }} className="no-scrollbar">
                                {FEATURED_PLANS.map((plan, index) => (
                                    <div key={index}
                                        onClick={() => handlePlanClick(plan.id)}
                                        style={{
                                            backgroundColor: 'white',
                                            borderRadius: 'var(--radius)',
                                            overflow: 'hidden',
                                            color: 'black',
                                            cursor: 'pointer',
                                            minWidth: '300px', // Ensure visibility in carousel
                                            flexShrink: 0
                                        }}>
                                        <div style={{
                                            height: '180px',
                                            background: plan.image,
                                            position: 'relative',
                                            padding: '1.5rem',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'center'
                                        }}>
                                            <h2 style={{
                                                color: plan.accentColor,
                                                fontFamily: 'Helvetica Neue',
                                                fontSize: '1.5rem',
                                                lineHeight: '1.2',
                                                maxWidth: '80%'
                                            }}>
                                                {plan.title.split('\n').map((line, i) => (
                                                    <span key={i} style={{ display: 'block' }}>{line}</span>
                                                ))}
                                            </h2>
                                        </div>
                                        <div style={{ padding: '1rem' }}>
                                            <p style={{ fontSize: '0.875rem', fontWeight: 500, minHeight: '3em' }}>
                                                {plan.subtitle.split('<br/>').map((line, i) => (
                                                    <span key={i}>
                                                        {line}
                                                        {i < plan.subtitle.split('<br/>').length - 1 && <br />}
                                                    </span>
                                                ))}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Topics Scroll */}
                            <div style={{
                                display: 'grid',
                                gridTemplateRows: 'repeat(2, 1fr)',
                                gridAutoFlow: 'column',
                                gap: '0.5rem',
                                overflowX: 'auto',
                                paddingBottom: '0.25rem', // Tighter padding
                                scrollbarWidth: 'none',
                                msOverflowStyle: 'none',
                            }} className="no-scrollbar">
                                {TOPICS.map(topic => (
                                    <div key={topic.label} style={{
                                        minWidth: '140px',
                                        height: '40px', // Slightly more compact
                                        backgroundColor: topic.color,
                                        borderRadius: 'var(--radius)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'flex-start',
                                        paddingLeft: '1rem',
                                        fontSize: '0.775rem',
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        cursor: 'pointer',
                                        fontFamily: 'Helvetica Neue, sans-serif'
                                    }}>
                                        {topic.label}
                                    </div>
                                ))}
                            </div>

                            {/* Filter Pills */}
                            <div style={{
                                display: 'flex',
                                gap: '0.5rem',
                                overflowX: 'auto',
                                scrollbarWidth: 'none'
                            }} className="no-scrollbar">
                                {FILTERS.map(filter => (
                                    <button key={filter} style={{
                                        padding: '0.5rem 1.25rem',
                                        borderRadius: '999px',
                                        backgroundColor: '#1C1C1E', // Dark grey
                                        border: '1px solid #2C2C2E',
                                        color: 'white',
                                        fontSize: '0.875rem',
                                        whiteSpace: 'nowrap',
                                        cursor: 'pointer'
                                    }}>
                                        {filter}
                                    </button>
                                ))}
                            </div>

                            {/* Plan Sections */}
                            {PLAN_SECTIONS.map((section) => (
                                <section key={section.title}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{section.title}</h2>
                                        <button style={{ background: 'none', border: 'none', color: '#A1A1AA', fontSize: '0.875rem' }}>See All</button>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        {section.plans.map(plan => (
                                            <div key={plan.id}
                                                onClick={() => handlePlanClick(plan.id)}
                                                style={{ display: 'flex', gap: '1rem', alignItems: 'center', cursor: 'pointer' }}>
                                                {/* Thumbnail */}
                                                <div style={{
                                                    width: '64px',
                                                    height: '64px',
                                                    borderRadius: '8px',
                                                    backgroundColor: '#2C2C2E', // Placeholder
                                                    backgroundImage: `url(${plan.image})`,
                                                    backgroundSize: 'cover',
                                                    flexShrink: 0
                                                }} />

                                                {/* Info */}
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontSize: '0.75rem', color: '#A1A1AA', marginBottom: '0.25rem' }}>{plan.duration}</div>
                                                    <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>{plan.title}</h3>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                        <span style={{ color: '#E62222', fontSize: '0.75rem' }}>★★★★★</span>
                                                    </div>
                                                </div>

                                                {/* Action */}
                                                <button style={{
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: '999px',
                                                    backgroundColor: '#2C2C2E',
                                                    color: 'white',
                                                    border: 'none',
                                                    fontSize: '0.875rem',
                                                    fontWeight: 600,
                                                    cursor: 'pointer'
                                                }}>
                                                    Start
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            ))}

                        </div>
                    )}
                </div>

            </main>
        </div>
    );
}

export default function PlansPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PlansContent />
        </Suspense>
    );
}
