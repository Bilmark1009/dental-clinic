import React from 'react';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-surface-900 via-clinic-dark to-surface-900 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/3 rounded-full blur-3xl" />
            </div>

            <div className="w-full max-w-md relative z-10">
                {/* Logo */}
                <div className="text-center mb-8 animate-fade-in">
                    <Link href="/" className="inline-flex flex-col items-center gap-3 group">
                        <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
                            <span className="text-white font-bold text-2xl">P</span>
                        </div>
                        <div>
                            <h1 className="text-white font-bold text-2xl">Pasco Dental Clinic</h1>
                            <p className="text-surface-500 text-sm mt-1">Management System</p>
                        </div>
                    </Link>
                </div>

                {/* Card */}
                <div className="bg-clinic-sidebar/80 backdrop-blur-xl border border-clinic-border/50 rounded-3xl p-8 shadow-2xl animate-slide-up">
                    {children}
                </div>

                {/* Footer */}
                <p className="text-center text-surface-600 text-sm mt-8">
                    © {new Date().getFullYear()} Pasco Dental Clinic. All rights reserved.
                </p>
            </div>
        </div>
    );
}
