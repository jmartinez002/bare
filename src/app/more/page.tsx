import { User, Settings, Shield, LogOut } from 'lucide-react';

export default function MorePage() {
    return (
        <div className="mobile-container">
            <main style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '100px' }}>
                <header style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                        width: '64px', height: '64px',
                        borderRadius: '50%',
                        backgroundColor: 'hsl(var(--secondary))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <User size={32} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Alex</h1>
                        <p style={{ color: 'hsl(var(--muted-foreground))' }}>Member since 2023</p>
                    </div>
                </header>

                <section style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {[
                        { label: 'Account Settings', icon: Settings },
                        { label: 'Privacy & Data', icon: Shield },
                        { label: 'Log Out', icon: LogOut, destructive: true },
                    ].map((item) => (
                        <button key={item.label} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem',
                            width: '100%',
                            backgroundColor: 'transparent',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: 'var(--radius)',
                            color: item.destructive ? 'hsl(var(--destructive))' : 'inherit',
                            cursor: 'pointer'
                        }}>
                            <item.icon size={20} />
                            <span style={{ fontSize: '1rem' }}>{item.label}</span>
                        </button>
                    ))}
                </section>

                <footer style={{ marginTop: 'auto', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
                        BARE v0.1.0 (MVP)
                    </p>
                </footer>
            </main>
        </div>
    );
}
