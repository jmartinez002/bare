import Link from 'next/link';
import { Search, SquareCheck, PlaySquare, Home, Globe, Users } from 'lucide-react';

const CATEGORIES = [
    { label: 'Plans', icon: SquareCheck },
    { label: 'Partners', icon: Globe },
];

const TOPICS = [
    { label: 'Endurance', color: '#1a8ca4' }, // Teal
    { label: 'Fat Loss', color: '#e9005c' }, // Pink
    { label: 'Core', color: '#887440' }, // Brownish/Gold
    { label: 'Conditioning', color: '#7e7866' }, // Greyish
    { label: 'Mobility', color: '#7a823e' }, // Olive
    { label: 'Power', color: '#ba5c00' }, // Orange
    { label: 'Hypertrophy', color: '#e62222' }, // Red
    { label: 'Recovery', color: '#3d6d85' }, // Blue-ish
];

export default function DiscoverPage() {
    return (
        <div className="mobile-container" style={{ paddingBottom: '100px' }}>
            <main style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <header>
                    <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Discover</h1>

                    {/* Search Bar */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'hsl(var(--card))',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius)',
                        border: '1px solid hsl(var(--border))'
                    }}>
                        <Search size={20} style={{ color: 'hsl(var(--muted-foreground))', marginRight: '0.75rem' }} />
                        <input
                            type="text"
                            placeholder="Search"
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: 'hsl(var(--foreground))',
                                fontSize: '1rem',
                                width: '100%',
                                outline: 'none'
                            }}
                        />
                    </div>
                </header>

                {/* Categories */}
                <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    {CATEGORIES.map((cat) => (
                        <Link href={cat.label === 'Plans' ? '/plans?tab=find_plans' : '#'} key={cat.label} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            padding: '1rem',
                            borderRadius: 'var(--radius)',
                            color: 'hsl(var(--foreground))',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            cursor: 'pointer',
                            textDecoration: 'none'
                        }}>
                            <cat.icon size={20} />
                            {cat.label}
                        </Link>
                    ))}
                </section>


                {/* Community Challenge (Preserved) */}
                <section>
                    <h2 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'hsl(var(--muted-foreground))', marginBottom: '1rem' }}>Community Challenge</h2>
                    <div style={{
                        padding: '1.5rem',
                        backgroundColor: 'hsl(var(--foreground))',
                        color: 'hsl(var(--background))',
                        borderRadius: 'var(--radius)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <Users size={20} />
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>305 Active</span>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>The 30-Day Walk</h3>
                        <p style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '1rem' }}>10k steps every day for a month. No excuses.</p>
                        <button style={{
                            width: '100%',
                            padding: '0.75rem',
                            backgroundColor: 'hsl(var(--background))',
                            color: 'hsl(var(--foreground))',
                            border: 'none',
                            borderRadius: 'var(--radius)',
                            fontWeight: 600
                        }}>
                            Join Challenge
                        </button>
                    </div>
                </section>

                {/* Topics Grid */}
                <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    {TOPICS.map((topic) => (
                        <div key={topic.label} style={{
                            backgroundColor: topic.color,
                            height: '100px',
                            borderRadius: 'var(--radius)',
                            padding: '1rem',
                            display: 'flex',
                            alignItems: 'flex-end',
                            position: 'relative',
                            overflow: 'hidden',
                            cursor: 'pointer'
                        }}>
                            <span style={{
                                color: 'white',
                                fontWeight: 700,
                                fontSize: '1rem',
                                zIndex: 1
                            }}>
                                {topic.label}
                            </span>

                        </div>
                    ))}

                </section>


            </main>
        </div>
    );
}
