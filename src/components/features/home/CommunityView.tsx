'use client';

import { User } from '@/lib/types';
import { UserPlus, Users } from 'lucide-react';

interface CommunityViewProps {
    user: User | null;
}

export function CommunityView({ user }: CommunityViewProps) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Top Actions */}
            <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '1rem',
                    backgroundColor: 'hsl(var(--secondary))',
                    borderRadius: 'var(--radius)',
                    border: 'none',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'hsl(var(--foreground))'
                }}>
                    <Users size={16} />
                    My Friends
                </button>
                <button style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '1rem',
                    backgroundColor: 'hsl(var(--primary))',
                    borderRadius: 'var(--radius)',
                    border: 'none',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'hsl(var(--primary-foreground))'
                }}>
                    <UserPlus size={16} />
                    Add Friends
                </button>
            </div>

            {/* Suggested Friends */}
            <section>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>People You May Know</h3>
                <div style={{
                    display: 'flex',
                    gap: '1rem',
                    overflowX: 'auto',
                    paddingBottom: '1rem',
                    scrollSnapType: 'x mandatory'
                }}>
                    {[1, 2, 3].map((i) => (
                        <div key={i} style={{
                            minWidth: '140px',
                            scrollSnapAlign: 'start',
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: 'var(--radius)',
                            padding: '1.5rem 1rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.5rem',
                            position: 'relative'
                        }}>
                            <button style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', background: 'none', border: 'none', opacity: 0.5 }}>✕</button>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'hsl(var(--secondary))' }} />
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>User {i}</p>
                                <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>Contact</p>
                            </div>
                            <button style={{
                                marginTop: '0.5rem',
                                width: '100%',
                                padding: '0.5rem',
                                backgroundColor: 'hsl(var(--secondary))',
                                border: 'none',
                                borderRadius: '4px',
                                fontSize: '0.75rem',
                                fontWeight: 600
                            }}>Add Friend</button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Activity Feed */}
            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Activity</h3>
                    <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>Today</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[1, 2].map((i) => (
                        <div key={i} style={{
                            backgroundColor: 'hsl(var(--card))',
                            borderRadius: 'var(--radius)',
                            padding: '1.5rem',
                            border: '1px solid hsl(var(--border))'
                        }}>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'hsl(var(--foreground))', color: 'hsl(var(--background))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                                    {i === 1 ? 'N' : 'K'}
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem' }}>
                                        <span style={{ fontWeight: 600 }}>{i === 1 ? 'Nathaniel M' : 'Kyrah W'}</span> completed <span style={{ fontWeight: 600 }}>Full Body A</span>
                                    </p>
                                    <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>2h ago</p>
                                </div>
                            </div>

                            {i === 1 && (
                                <div style={{
                                    paddingLeft: '1rem',
                                    borderLeft: '2px solid hsl(var(--secondary))',
                                    marginBottom: '1rem'
                                }}>
                                    <p style={{ fontStyle: 'italic', fontSize: '0.875rem' }}>"Greet one another with a holy kiss." - Corinthians 13:12</p>
                                </div>
                            )}

                            <div style={{ display: 'flex', gap: '1.5rem', color: 'hsl(var(--muted-foreground))' }}>
                                <span style={{ fontSize: '0.875rem' }}>❤️ Like</span>
                                <span style={{ fontSize: '0.875rem' }}>💬 Comment</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
}
