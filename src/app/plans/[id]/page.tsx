'use client';

import { useParams, useRouter } from 'next/navigation';
import { MOCK_PLANS } from '@/lib/services/mockData';
import { usePlans } from '@/lib/contexts/PlanContext';
import { ChevronLeft, Share, X, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function PlanInfoPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const plan = MOCK_PLANS.find(p => p.id === id);
    const { startPlan, savePlan } = usePlans();

    if (!plan) return <div style={{ padding: '2rem', color: 'white' }}>Plan not found</div>;

    const handleStart = () => {
        startPlan(id);
        router.push(`/plans/${id}/preview`);
    };

    const handlePreview = () => {
        router.push(`/plans/${id}/preview`);
    };

    const handleSave = () => {
        savePlan(id);
        // Visual feedback could be added here
        router.push('/plans?tab=saved');
    };

    return (
        <div style={{
            backgroundColor: '#000',
            minHeight: '100vh',
            color: 'white',
            display: 'flex',
            flexDirection: 'column'
        }}>

            {/* Header */}
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                position: 'sticky',
                top: 0,
                zIndex: 10,
                backgroundColor: '#000'
            }}>
                <button onClick={() => router.back()} style={{ background: 'none', border: 'none', padding: 0 }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: '#1C1C1E',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <ChevronLeft size={20} color="white" />
                    </div>
                </button>
                <span style={{ fontSize: '1rem', fontWeight: 600 }}>Plan Info</span>
                <button style={{ background: 'none', border: 'none', padding: 0 }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: '#1C1C1E',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Share size={18} color="white" />
                    </div>
                </button>
            </header>

            <main style={{ padding: '0 1rem 2rem 1rem', flex: 1 }}>

                {/* Hero Image */}
                <div style={{
                    width: '100%',
                    aspectRatio: '16/9',
                    borderRadius: 'var(--radius)',
                    overflow: 'hidden',
                    marginBottom: '1.5rem',
                    backgroundColor: '#2C2C2E',
                    position: 'relative'
                }}>
                    {/* Fallback or real image */}
                    <div style={{
                        width: '100%',
                        height: '100%',
                        backgroundImage: `url(${plan.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }} />
                </div>

                {/* Title & Metadata */}
                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    marginBottom: '0.5rem',
                    lineHeight: '1.3'
                }}>
                    {plan.title.replace(/\n/g, ' ')}
                </h1>

                <p style={{
                    fontSize: '0.875rem',
                    color: '#A1A1AA',
                    marginBottom: '1.5rem'
                }}>
                    {plan.duration}
                </p>

                {/* Action Buttons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <button
                        onClick={handleStart}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '999px',
                            backgroundColor: 'white',
                            color: 'black',
                            border: 'none',
                            fontSize: '1rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                        }}
                    >
                        Start Plan
                    </button>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <button
                            onClick={handleSave}
                            style={{
                                flex: 1,
                                padding: '1rem',
                                borderRadius: '999px',
                                backgroundColor: '#2C2C2E',
                                color: 'white',
                                border: 'none',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                cursor: 'pointer'
                            }}
                        >
                            Save For Later
                        </button>
                        <button
                            onClick={handlePreview}
                            style={{
                                flex: 1,
                                padding: '1rem',
                                borderRadius: '999px',
                                backgroundColor: '#2C2C2E',
                                color: 'white',
                                border: 'none',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                cursor: 'pointer'
                            }}
                        >
                            Sample
                        </button>
                    </div>
                </div>

                {/* Description */}
                <div style={{
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    color: '#E5E5E5',
                    marginBottom: '2rem'
                }}>
                    {plan.detailedDescription || plan.description}
                </div>

                {/* More from Author */}
                {plan.author && (
                    <div style={{
                        backgroundColor: '#1C1C1E',
                        borderRadius: 'var(--radius)',
                        padding: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: 'white', // Logo placeholder
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'black',
                                fontSize: '0.75rem',
                                fontWeight: 700
                            }}>
                                {plan.author.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: '#A1A1AA' }}>More from</div>
                                <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{plan.author}</div>
                            </div>
                        </div>
                        <ChevronRight size={20} color="#A1A1AA" />
                    </div>
                )}

                {plan.author === "The Faithlife Believers' Network" && (
                    <p style={{
                        marginTop: '1rem',
                        fontSize: '0.8rem',
                        color: '#A1A1AA',
                        lineHeight: '1.5'
                    }}>
                        We would like to thank {plan.author} for providing this plan. For more information, please visit: <span style={{ textDecoration: 'underline' }}>https://faithlife.com.ng</span>
                    </p>
                )}

            </main>
        </div>
    );
}
