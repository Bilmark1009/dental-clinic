import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';

export default function PatientLayout({ children, title }: { children: React.ReactNode; title?: string }) {
    const { auth } = usePage<PageProps>().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const user = auth.user;
    const currentUrl = window.location.pathname;

    const navItems = [
        { name: 'Dashboard', href: '/patient/dashboard' },
        { name: 'Appointments', href: '/patient/appointments' },
        { name: 'Treatment History', href: '/patient/treatments' },
        { name: 'My Profile', href: '/profile' },
    ];

    return (
        <div className="min-h-screen bg-surface-50">
            {/* ─── Header ────────────────────────── */}
            <header className="bg-white border-b border-surface-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/patient/dashboard" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-shadow">
                                <span className="text-white font-bold text-lg">P</span>
                            </div>
                            <div className="hidden sm:block">
                                <h1 className="text-surface-900 font-bold text-lg leading-tight">Pasco Dental</h1>
                                <p className="text-surface-400 text-xs">Patient Portal</p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => {
                                const isActive = currentUrl.startsWith(item.href);
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                                            isActive
                                                ? 'bg-gold-50 text-gold-700 border border-gold-200'
                                                : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100'
                                        }`}
                                    >
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Right side */}
                        <div className="flex items-center gap-3">
                            {/* Notification Bell */}
                            <button className="relative p-2.5 text-surface-400 hover:text-surface-600 hover:bg-surface-100 rounded-xl transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold-500 rounded-full" />
                            </button>

                            {/* User Menu */}
                            <div className="relative">
                                <button
                                    onClick={() => setMenuOpen(!menuOpen)}
                                    className="flex items-center gap-3 pl-3 pr-2 py-1.5 rounded-xl hover:bg-surface-100 transition-colors"
                                >
                                    <div className="hidden sm:block text-right">
                                        <p className="text-sm font-semibold text-surface-900">
                                            {user.first_name} {user.last_name}
                                        </p>
                                        <p className="text-xs text-surface-400">Patient</p>
                                    </div>
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                                        <span className="text-white font-semibold text-sm">
                                            {user.first_name?.[0]}{user.last_name?.[0]}
                                        </span>
                                    </div>
                                </button>

                                {menuOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-surface-200 py-2 z-50 animate-slide-up">
                                            <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700 hover:bg-surface-50">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                                My Profile
                                            </Link>
                                            <hr className="my-1 border-surface-100" />
                                            <Link
                                                href="/logout"
                                                method="post"
                                                as="button"
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                </svg>
                                                Sign Out
                                            </Link>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                className="md:hidden p-2 text-surface-400 hover:text-surface-600"
                                onClick={() => setMenuOpen(!menuOpen)}
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* ─── Page Content ───────────────────── */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
                {title && (
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-surface-900">{title}</h1>
                    </div>
                )}
                {children}
            </main>

            {/* ─── Footer ────────────────────────── */}
            <footer className="bg-white border-t border-surface-200 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-surface-400">
                            © {new Date().getFullYear()} Pasco Dental Clinic. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <a href="#" className="text-sm text-surface-400 hover:text-gold-600 transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-sm text-surface-400 hover:text-gold-600 transition-colors">
                                Terms of Service
                            </a>
                            <a href="#" className="text-sm text-surface-400 hover:text-gold-600 transition-colors">
                                Contact
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
