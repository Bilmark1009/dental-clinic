import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';

// Lucide-style SVG icons as inline components
const Icons = {
    Dashboard: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
    ),
    Calendar: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
    ),
    Users: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
    ),
    ClipboardList: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
    ),
    Chart: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
    ),
    Settings: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    ),
    Bell: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
    ),
    User: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    ),
    Logout: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
    ),
    Menu: () => (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
    ),
    Close: () => (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
    ),
    Queue: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
    ),
    Shield: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
    ),
    Tooth: () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C9.5 2 7.5 3.5 7 5.5c-.5 2-1 4-1.5 7-.5 3 0 5 1 7s2.5 2.5 3.5 2.5S12 21 12 19.5 12 21 12 22c1 0 2.5-.5 3.5-2.5s1.5-4 1-7c-.5-3-1-5-1.5-7C14.5 3.5 14.5 2 12 2z" />
        </svg>
    ),
};

interface NavItem {
    name: string;
    href: string;
    icon: keyof typeof Icons;
    routeName: string;
}

const getNavItems = (roles: string[]): NavItem[] => {
    if (roles.includes('patient')) {
        return [
            { name: 'Dashboard', href: '/patient/dashboard', icon: 'Dashboard', routeName: 'patient.dashboard' },
            { name: 'Appointments', href: '/patient/appointments', icon: 'Calendar', routeName: 'patient.appointments' },
            { name: 'Treatment History', href: '/patient/treatments', icon: 'Tooth', routeName: 'patient.treatments' },
            { name: 'My Profile', href: '/profile', icon: 'User', routeName: 'profile.edit' },
        ];
    }
    if (roles.includes('receptionist')) {
        return [
            { name: 'Dashboard', href: '/staff/dashboard', icon: 'Dashboard', routeName: 'staff.dashboard' },
            { name: 'Appointments', href: '/staff/appointments', icon: 'Calendar', routeName: 'staff.appointments' },
            { name: 'Patients', href: '/staff/patients', icon: 'Users', routeName: 'staff.patients' },
            { name: 'Queue', href: '/staff/queue', icon: 'Queue', routeName: 'staff.queue' },
        ];
    }
    if (roles.includes('dentist')) {
        return [
            { name: 'Dashboard', href: '/dentist/dashboard', icon: 'Dashboard', routeName: 'dentist.dashboard' },
            { name: 'My Schedule', href: '/dentist/schedule', icon: 'Calendar', routeName: 'dentist.schedule' },
            { name: 'Patients', href: '/dentist/patients', icon: 'Users', routeName: 'dentist.patients' },
            { name: 'Clinical Notes', href: '/dentist/notes', icon: 'ClipboardList', routeName: 'dentist.notes' },
        ];
    }
    if (roles.includes('administrator')) {
        return [
            { name: 'Dashboard', href: '/admin/dashboard', icon: 'Dashboard', routeName: 'admin.dashboard' },
            { name: 'User Management', href: '/admin/users', icon: 'Users', routeName: 'admin.users' },
            { name: 'Appointments', href: '/admin/appointments', icon: 'Calendar', routeName: 'admin.appointments' },
            { name: 'Audit Logs', href: '/admin/audit-logs', icon: 'Shield', routeName: 'admin.audit-logs' },
            { name: 'Analytics', href: '/admin/analytics', icon: 'Chart', routeName: 'admin.analytics' },
            { name: 'Settings', href: '/admin/settings', icon: 'Settings', routeName: 'admin.settings' },
        ];
    }
    if (roles.includes('clinic_owner')) {
        return [
            { name: 'Dashboard', href: '/owner/dashboard', icon: 'Dashboard', routeName: 'owner.dashboard' },
            { name: 'Analytics', href: '/owner/analytics', icon: 'Chart', routeName: 'owner.analytics' },
            { name: 'Staff Overview', href: '/owner/staff', icon: 'Users', routeName: 'owner.staff' },
            { name: 'Settings', href: '/owner/settings', icon: 'Settings', routeName: 'owner.settings' },
        ];
    }
    return [];
};

export default function StaffLayout({ children, title }: { children: React.ReactNode; title?: string }) {
    const { auth } = usePage<PageProps>().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const user = auth.user;
    const roles = user.roles?.map((r: any) => typeof r === 'string' ? r : r.name) || [];
    const navItems = getNavItems(roles);
    const currentUrl = window.location.pathname;

    return (
        <div className="min-h-screen bg-clinic-dark flex">
            {/* ─── Mobile Overlay ─────────────────── */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* ─── Sidebar ───────────────────────── */}
            <aside className={`
                fixed lg:static inset-y-0 left-0 z-50
                w-72 bg-clinic-sidebar border-r border-clinic-border
                flex flex-col
                transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                {/* Logo */}
                <div className="h-20 flex items-center px-6 border-b border-clinic-border">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center shadow-glow group-hover:shadow-glow transition-shadow">
                            <span className="text-white font-bold text-lg">P</span>
                        </div>
                        <div>
                            <h1 className="text-white font-bold text-lg leading-tight">Pasco Dental</h1>
                            <p className="text-surface-500 text-xs">Management System</p>
                        </div>
                    </Link>
                    <button
                        className="ml-auto lg:hidden text-surface-400 hover:text-white"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <Icons.Close />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    <p className="px-4 text-xs font-semibold text-surface-500 uppercase tracking-wider mb-4">
                        Navigation
                    </p>
                    {navItems.map((item) => {
                        const Icon = Icons[item.icon];
                        const isActive = currentUrl.startsWith(item.href);
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={isActive ? 'sidebar-item-active' : 'sidebar-item'}
                            >
                                <Icon />
                                <span>{item.name}</span>
                                {isActive && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse-gold" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* User section at bottom */}
                <div className="border-t border-clinic-border p-4">
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-600/20 border border-gold-500/30 flex items-center justify-center">
                            <span className="text-gold-500 font-semibold text-sm">
                                {user.first_name?.[0]}{user.last_name?.[0]}
                            </span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                                {user.first_name} {user.last_name}
                            </p>
                            <p className="text-xs text-surface-500 truncate capitalize">
                                {roles[0]?.replace('_', ' ')}
                            </p>
                        </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                        <Link
                            href="/profile"
                            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-surface-400 hover:text-white hover:bg-surface-800 rounded-lg transition-colors"
                        >
                            <Icons.Settings />
                            Profile
                        </Link>
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-surface-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                            <Icons.Logout />
                            Logout
                        </Link>
                    </div>
                </div>
            </aside>

            {/* ─── Main Content ───────────────────── */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Top Header */}
                <header className="h-20 bg-clinic-sidebar/50 backdrop-blur-xl border-b border-clinic-border flex items-center justify-between px-6 sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button
                            className="lg:hidden text-surface-400 hover:text-white transition-colors"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Icons.Menu />
                        </button>
                        {title && (
                            <h2 className="text-xl font-bold text-white">{title}</h2>
                        )}
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Notification Bell */}
                        <button className="relative p-2.5 text-surface-400 hover:text-white hover:bg-surface-800 rounded-xl transition-colors">
                            <Icons.Bell />
                            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-gold-500 rounded-full border-2 border-clinic-sidebar" />
                        </button>

                        {/* Current date/time */}
                        <div className="hidden md:block text-right">
                            <p className="text-sm font-medium text-surface-300">
                                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                            </p>
                            <p className="text-xs text-surface-500">
                                {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-6 animate-fade-in">
                    {children}
                </main>
            </div>
        </div>
    );
}
