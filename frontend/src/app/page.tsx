'use client';

import { LoginCard } from '@/components/auth/LoginCard';
import { LoginIllustration } from '@/components/auth/LoginIllustration';

export default function LoginPage() {
  return (
    <div className="dark min-h-screen w-full overflow-hidden relative">
      {/* Aurora background */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950">
        <div
          className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-[120px] animate-pulse"
          style={{ animationDuration: '4s' }}
        />
        <div
          className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-[120px] animate-pulse"
          style={{ animationDuration: '5s' }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-[550px] h-[550px] bg-blue-500/20 rounded-full blur-[120px] animate-pulse"
          style={{ animationDuration: '6s' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_50%)]" />
      </div>

      {/* Desktop layout */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="hidden lg:grid lg:grid-cols-2 w-full gap-16 px-16 py-12">
          <div className="flex items-center justify-center">
            <LoginIllustration />
          </div>
          <div className="flex items-center justify-center">
            <LoginCard />
          </div>
        </div>

        {/* Mobile layout */}
        <div className="lg:hidden w-full px-4 flex flex-col items-center justify-center min-h-screen">
          <LoginCard />
        </div>
      </div>
    </div>
  );
}