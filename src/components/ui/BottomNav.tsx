'use client';

import { Home, Calendar, Compass, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function BottomNav() {
    const pathname = usePathname();

    const items = [
        { label: 'Home', icon: Home, href: '/' },
        { label: 'Plans', icon: Calendar, href: '/plans' },
        { label: 'Discover', icon: Compass, href: '/discover' },
        { label: 'More', icon: Menu, href: '/more' },
    ];

    return (
        <nav style={{
            position: 'fixed',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: '430px',
            borderTop: '1px solid hsl(var(--border))',
            backgroundColor: 'hsl(var(--background))',
            paddingBottom: 'env(safe-area-inset-bottom)',
            zIndex: 50,
            height: 'calc(60px + env(safe-area-inset-bottom))',
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                height: '60px',
                width: '100%'
            }}>
                {items.map((item) => {
                    const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                    return (
                        <Link key={item.href} href={item.href} style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flex: 1,
                            height: '100%',
                            color: active ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                            textDecoration: 'none',
                            gap: '4px'
                        }}>
                            <item.icon size={24} strokeWidth={active ? 2.5 : 2} />
                            <span style={{ fontSize: '10px', fontWeight: active ? 600 : 400 }}>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
