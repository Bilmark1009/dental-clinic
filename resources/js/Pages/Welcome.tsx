import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Welcome() {
    const features = [
        { icon: '📅', title: 'Easy Scheduling', description: 'Request appointments online with your preferred dentist at a time that works for you.' },
        { icon: '🦷', title: 'Complete Records', description: 'Access your full dental treatment history, X-rays, and prescriptions anytime.' },
        { icon: '🔔', title: 'Smart Reminders', description: 'Never miss an appointment with automated email and SMS reminders.' },
        { icon: '🔒', title: 'Secure & Private', description: 'Your health data is protected with enterprise-grade encryption and access controls.' },
        { icon: '💬', title: 'Direct Messaging', description: 'Communicate directly with your dental care team through secure messaging.' },
        { icon: '📊', title: 'Health Insights', description: 'Visual tooth charts and treatment timelines help you understand your dental health.' },
    ];

    return (
        <>
            <Head title="Pasco Dental Clinic — Appointment & Patient Management" />
            <div className="min-h-screen bg-gradient-to-b from-surface-900 via-clinic-dark to-surface-900">
                {/* ─── Header ───────────────────────────── */}
                <header className="border-b border-clinic-border/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-20">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center shadow-glow">
                                    <span className="text-white font-bold text-lg">P</span>
                                </div>
                                <div>
                                    <h1 className="text-white font-bold text-lg">Pasco Dental</h1>
                                    <p className="text-surface-500 text-xs -mt-0.5">Clinic Management</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/login"
                                    className="px-5 py-2.5 text-sm font-medium text-surface-300 hover:text-white transition-colors"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/register"
                                    className="btn-gold text-sm"
                                >
                                    Create Account
                                </Link>
                            </div>
                        </div>
                    </div>
                </header>

                {/* ─── Hero ─────────────────────────────── */}
                <section className="relative overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/5 rounded-full blur-3xl" />
                        <div className="absolute top-20 right-20 w-64 h-64 bg-gold-500/3 rounded-full blur-3xl" />
                    </div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36 relative">
                        <div className="max-w-3xl">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-500/10 border border-gold-500/20 rounded-full mb-6 animate-fade-in">
                                <span className="w-2 h-2 bg-gold-500 rounded-full animate-pulse" />
                                <span className="text-gold-400 text-sm font-medium">Now accepting new patients</span>
                            </div>
                            <h2 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
                                Your Smile,{' '}
                                <span className="text-gradient-gold">Our Priority</span>
                            </h2>
                            <p className="text-xl text-surface-400 mb-10 max-w-2xl leading-relaxed animate-slide-up" style={{ animationDelay: '100ms' }}>
                                Experience modern dental care with our comprehensive management system.
                                Book appointments, track treatments, and stay connected — all in one place.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
                                <Link href="/register" className="btn-gold text-lg py-4 px-8">
                                    Get Started
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                                <Link href="/login" className="btn-ghost text-lg py-4 px-8 border-surface-700 text-surface-300 hover:bg-surface-800">
                                    Patient Login
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── Features ─────────────────────────── */}
                <section className="py-24 relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                                Everything You Need
                            </h3>
                            <p className="text-surface-400 max-w-2xl mx-auto text-lg">
                                Our comprehensive platform makes dental care management simple and efficient.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {features.map((feature, i) => (
                                <div
                                    key={feature.title}
                                    className="group bg-clinic-card/50 backdrop-blur border border-clinic-border/50 rounded-2xl p-8 hover:border-gold-500/30 hover:bg-clinic-card/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
                                >
                                    <span className="text-4xl mb-4 block">{feature.icon}</span>
                                    <h4 className="text-xl font-bold text-white mb-2 group-hover:text-gradient-gold transition-colors">
                                        {feature.title}
                                    </h4>
                                    <p className="text-surface-400 leading-relaxed">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── CTA ──────────────────────────────── */}
                <section className="py-24">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="bg-gradient-to-r from-gold-500/10 via-gold-400/5 to-gold-500/10 border border-gold-500/20 rounded-3xl p-12 lg:p-16 relative overflow-hidden">
                            <div className="relative">
                                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                                    Ready for Better Dental Care?
                                </h3>
                                <p className="text-surface-400 mb-8 max-w-xl mx-auto text-lg">
                                    Join Pasco Dental Clinic and experience modern, convenient, and secure dental care management.
                                </p>
                                <Link href="/register" className="btn-gold text-lg py-4 px-10">
                                    Create Your Account
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── Footer ──────────────────────────── */}
                <footer className="border-t border-clinic-border/50 py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">P</span>
                                </div>
                                <p className="text-surface-500 text-sm">
                                    © {new Date().getFullYear()} Pasco Dental Clinic. All rights reserved.
                                </p>
                            </div>
                            <div className="flex items-center gap-8">
                                <a href="#" className="text-sm text-surface-500 hover:text-gold-500 transition-colors">Privacy</a>
                                <a href="#" className="text-sm text-surface-500 hover:text-gold-500 transition-colors">Terms</a>
                                <a href="#" className="text-sm text-surface-500 hover:text-gold-500 transition-colors">Contact</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
