import { Plan } from '@/lib/types';

interface PlanCardProps {
    plan: Plan;
    onClick: () => void;
}

export function PlanCard({ plan, onClick }: PlanCardProps) {
    return (
        <div
            onClick={onClick}
            style={{ display: 'flex', gap: '1rem', alignItems: 'center', cursor: 'pointer', padding: '0.5rem 0' }}
        >
            {/* Image Thumbnail */}
            <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '8px',
                backgroundColor: '#3b82f6', // Fallback blue color like in the mock
                backgroundImage: plan.image ? `url(${plan.image})` : undefined,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}>
                {!plan.image && <span style={{ fontSize: '0.6rem', color: 'white', textAlign: 'center', padding: '2px' }}>{plan.title}</span>}
            </div>

            {/* Content */}
            <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'hsl(var(--foreground))', marginBottom: '0.25rem' }}>{plan.title}</h3>

                {plan.status === 'active' && (
                    <div style={{ marginBottom: '0.5rem' }}>
                        {/* Progress Bar Stub */}
                        <div style={{ width: '40px', height: '4px', backgroundColor: '#333', borderRadius: '2px' }}>
                            <div style={{ width: '50%', height: '100%', backgroundColor: '#ef4444', borderRadius: '2px' }} />
                        </div>
                    </div>
                )}

                <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
                    {plan.participants ? `${plan.participants} Participants` : 'Start your journey'}
                </p>
            </div>
        </div>
    );
}
