import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PatientLayout from '@/Layouts/PatientLayout';
import { PageProps, Appointment } from '@/types';

interface Props extends PageProps {
    upcomingAppointments: Appointment[];
    recentAppointments: Appointment[];
    stats: {
        total_appointments: number;
        upcoming: number;
        completed: number;
        pending: number;
    };
    hasProfile: boolean;
}

const StatusBadge = ({ status }: { status: string }) => {
    const classMap: Record<string, string> = {
        pending: 'badge-pending',
        confirmed: 'badge-confirmed',
        completed: 'badge-completed',
        cancelled: 'badge-cancelled',
        rejected: 'badge-rejected',
        no_show: 'badge-no_show',
        in_progress: 'badge-in_progress',
    };
    return (
        <span className={classMap[status] || 'badge bg-gray-100 text-gray-600'}>
            {status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
        </span>
    );
};

export default function Dashboard({ upcomingAppointments, recentAppointments, stats, hasProfile }: Props) {
    const statCards = [
        { label: 'Total Visits', value: stats.total_appointments, icon: '📊', color: 'from-blue-500/10 to-blue-600/10 border-blue-500/20' },
        { label: 'Upcoming', value: stats.upcoming, icon: '📅', color: 'from-gold-500/10 to-gold-600/10 border-gold-500/20' },
        { label: 'Completed', value: stats.completed, icon: '✅', color: 'from-emerald-500/10 to-emerald-600/10 border-emerald-500/20' },
        { label: 'Pending', value: stats.pending, icon: '⏳', color: 'from-amber-500/10 to-amber-600/10 border-amber-500/20' },
    ];

    return (
        <PatientLayout title="Dashboard">
            <Head title="Dashboard — Patient Portal" />

            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-surface-900 to-surface-800 rounded-3xl p-8 mb-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 to-transparent pointer-events-none" />
                <div className="relative">
                    <h2 className="text-2xl font-bold text-white mb-2">Welcome to Pasco Dental Clinic 👋</h2>
                    <p className="text-surface-400 mb-6 max-w-lg">
                        Manage your appointments, view treatment history, and stay connected with your dental care team.
                    </p>
                    <Link href="/patient/appointments/create" className="btn-gold">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Request Appointment
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statCards.map((stat, i) => (
                    <div
                        key={stat.label}
                        className={`bg-gradient-to-br ${stat.color} border rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                        style={{ animationDelay: `${i * 100}ms` }}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-2xl">{stat.icon}</span>
                        </div>
                        <p className="text-3xl font-bold text-surface-900">{stat.value}</p>
                        <p className="text-sm text-surface-500 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Upcoming Appointments */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl border border-surface-200 shadow-card">
                        <div className="flex items-center justify-between p-6 border-b border-surface-100">
                            <h3 className="text-lg font-bold text-surface-900">Upcoming Appointments</h3>
                            <Link href="/patient/appointments" className="text-sm text-gold-600 hover:text-gold-700 font-medium">
                                View All →
                            </Link>
                        </div>
                        <div className="divide-y divide-surface-100">
                            {upcomingAppointments.length > 0 ? (
                                upcomingAppointments.map((apt) => (
                                    <div key={apt.id} className="p-5 hover:bg-surface-50 transition-colors">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 bg-gold-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                                    <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-surface-900">{apt.type}</p>
                                                    <p className="text-sm text-surface-500 mt-0.5">
                                                        {apt.date} at {apt.time}
                                                    </p>
                                                    <p className="text-sm text-surface-400 mt-0.5">
                                                        with {apt.dentist}
                                                    </p>
                                                </div>
                                            </div>
                                            <StatusBadge status={apt.status} />
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-12 text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 bg-surface-100 rounded-2xl flex items-center justify-center">
                                        <svg className="w-8 h-8 text-surface-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <p className="text-surface-500 font-medium">No upcoming appointments</p>
                                    <p className="text-surface-400 text-sm mt-1">Request a new appointment to get started</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Actions + Recent */}
                <div className="space-y-6">
                    {/* Quick Actions */}
                    <div className="bg-white rounded-2xl border border-surface-200 shadow-card p-6">
                        <h3 className="text-lg font-bold text-surface-900 mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <Link
                                href="/patient/appointments/create"
                                className="flex items-center gap-3 p-3 rounded-xl bg-gold-50 border border-gold-200 text-gold-800 hover:bg-gold-100 transition-colors"
                            >
                                <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-semibold text-sm">New Appointment</p>
                                    <p className="text-xs text-gold-600">Request a visit</p>
                                </div>
                            </Link>
                            <Link
                                href="/patient/treatments"
                                className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 border border-surface-200 text-surface-700 hover:bg-surface-100 transition-colors"
                            >
                                <div className="w-10 h-10 bg-surface-200 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-surface-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-semibold text-sm">Treatment History</p>
                                    <p className="text-xs text-surface-500">View past treatments</p>
                                </div>
                            </Link>
                            <Link
                                href="/profile"
                                className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 border border-surface-200 text-surface-700 hover:bg-surface-100 transition-colors"
                            >
                                <div className="w-10 h-10 bg-surface-200 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-surface-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-semibold text-sm">My Profile</p>
                                    <p className="text-xs text-surface-500">Update information</p>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Recent Visits */}
                    <div className="bg-white rounded-2xl border border-surface-200 shadow-card p-6">
                        <h3 className="text-lg font-bold text-surface-900 mb-4">Recent Visits</h3>
                        {recentAppointments.length > 0 ? (
                            <div className="space-y-3">
                                {recentAppointments.map((apt) => (
                                    <div key={apt.id} className="flex items-center gap-3 p-3 bg-surface-50 rounded-xl">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-surface-900 truncate">{apt.type}</p>
                                            <p className="text-xs text-surface-500">{apt.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-surface-400 text-center py-4">No recent visits</p>
                        )}
                    </div>
                </div>
            </div>
        </PatientLayout>
    );
}
