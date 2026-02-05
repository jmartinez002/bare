'use client';

import { useState, useEffect } from 'react';
import { User, Plan, Workout } from '@/lib/types';
import { userService, planService } from '@/lib/services';
import { TodayView } from '@/components/features/home/TodayView';
import { CommunityView } from '@/components/features/home/CommunityView';
import { Flame } from 'lucide-react';

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [todayWorkout, setTodayWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);

  // Tab State
  const [activeTab, setActiveTab] = useState<'today' | 'community'>('today');

  useEffect(() => {
    async function loadData() {
      const u = await userService.getCurrentUser();
      setUser(u);

      const p = await planService.getCurrentPlan(u.id);
      setPlan(p);

      const dayIndex = 0;
      const workout = p.workouts.find(w => w.dayIndex === dayIndex);
      setTodayWorkout(workout || null);

      setLoading(false);
    }
    loadData();
  }, []);

  const handleComplete = async () => {
    if (todayWorkout && plan) {
      const updatedWorkout = { ...todayWorkout, completed: true };
      setTodayWorkout(updatedWorkout);
      await planService.completeWorkout(plan.id, updatedWorkout.dayIndex);
      if (user) {
        const newStreak = user.streak + 1;
        setUser({ ...user, streak: newStreak });
        await userService.updateStreak(newStreak);
      }
    }
  };

  if (loading) return (
    <div className="mobile-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <p>Loading...</p>
    </div>
  );

  return (
    <div className="mobile-container">
      <main style={{ padding: '0', display: 'flex', flexDirection: 'column', gap: '0', paddingBottom: 'calc(60px + 0.5rem + env(safe-area-inset-bottom))' }}>

        {/* Top Header & Tabs */}
        {/* Top Header & Tabs */}
        <header style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
        }}>
          {/* Row 1: Tabs (Left) | Profile (Right) */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 1rem 0.5rem 1rem',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(5px)',
            borderBottom: '0px solid hsl(var(--border))'
          }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <button
                onClick={() => setActiveTab('today')}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  fontWeight: activeTab === 'today' ? 700 : 500,
                  color: activeTab === 'today' ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                  position: 'relative',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Today
                {activeTab === 'today' && (
                  <div style={{
                    position: 'absolute',
                    bottom: -4,
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: 'hsl(var(--destructive))'
                  }} />
                )}
              </button>
              <button
                onClick={() => setActiveTab('community')}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  fontWeight: activeTab === 'community' ? 700 : 500,
                  color: activeTab === 'community' ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                  position: 'relative',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Community
                {activeTab === 'community' && (
                  <div style={{
                    position: 'absolute',
                    bottom: -4,
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: 'hsl(var(--destructive))'
                  }} />
                )}
              </button>
            </div>

            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'hsl(var(--secondary))', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem' }}>JM</span>
            </div>
          </div>

          {/* Row 2: Greeting (Left) | Streak + Alerts (Right) */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.5rem 1rem 1rem 1rem',
            backgroundColor: 'rgba(0, 0, 0, 0)',
            backdropFilter: 'blur(0px)'
          }}>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              {activeTab === 'today' ? `Good morning, ${user?.name?.split(' ')[0] || 'User'}` : 'Community Feed'}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#FF9500' }}>
                <Flame size={18} fill="currentColor" />
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user?.streak}</span>
              </div>
              {/* Bell Icon Placeholder (using text for now if lucide not imported, or simple svg) */}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div style={{ padding: '1.5rem 1.5rem 0.5rem 1.5rem' }}>
          {activeTab === 'today' ? (
            <TodayView user={user} plan={plan} todayWorkout={todayWorkout} onCompleteWorkout={handleComplete} />
          ) : (
            <CommunityView user={user} />
          )}
        </div>

      </main>
    </div>
  );
}
