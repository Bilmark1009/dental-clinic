import React from 'react';
import { Head } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import { PageProps, Appointment } from '@/types';

interface Props extends PageProps {
    todayAppointments: Appointment[];
    pendingRequests: (Appointment & { urgency: string; notes: string; created_at: string })[];
    stats: {
        today_appointments: number;
        pending_requests: number;
        total_patients: number;
        checked_in: number;
        completed_today: number;
        this_week: number;
    };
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

export default function Dashboard({ todayAppointments, pendingRequests, stats }: Props) {
    const statCards = [
        { label: "Today's Schedule", value: stats.today_appointments, icon: '📅', gradient: 'from-blue-500 to-blue-600' },
        { label: 'Pending Requests', value: stats.pending_requests, icon: '⏳', gradient: 'from-amber-500 to-amber-600' },
        { label: 'Total Patients', value: stats.total_patients, icon: '👥', gradient: 'from-emerald-500 to-emerald-600' },
        { label: 'Checked In', value: stats.checked_in, icon: '✅', gradient: 'from-indigo-500 to-indigo-600' },
        { label: 'Completed Today', value: stats.completed_today, icon: '🎯', gradient: 'from-green-500 to-green-600' },
        { label: 'This Week', value: stats.this_week, icon: '📊', gradient: 'from-purple-500 to-purple-600' },
    ];

    return (
        <StaffLayout title="Dashboard">
            <Head title="Staff Dashboard — Pasco Dental" />

            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
                {statCards.map((stat, i) => (
                    <div
                        key={stat.label}
                        className="stat-card animate-slide-up"
                        style={{ animationDelay: `${i * 50}ms` }}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-2xl">{stat.icon}</span>
                            <div className={`w-8 h-1 rounded-full bg-gradient-to-r ${stat.gradient}`} />
                        </div>
                        <p className="text-3xl font-bold text-white">{stat.value}</p>
                        <p className="text-xs text-surface-400 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Today's Appointments */}
                <div className="bg-clinic-card/80 backdrop-blur border border-clinic-border rounded-2xl">
                    <div className="flex items-center justify-between p-5 border-b border-clinic-border">
                        <div>
                            <h3 className="text-lg font-bold text-white">Today's Schedule</h3>
                            <p className="text-sm text-surface-500 mt-0.5">
                                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                            </p>
                        </div>
                        <span className="text-2xl font-bold text-gradient-gold">{stats.today_appointments}</span>
                    </div>
                    <div className="divide-y divide-clinic-border max-h-[500px] overflow-y-auto">
                        {todayAppointments.length > 0 ? (
                            todayAppointments.map((apt) => (
                                <div key={apt.id} className="p-4 hover:bg-surface-800/30 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex flex-col items-center min-w-[60px]">
                                                <span className="text-sm font-bold text-gold-500">{apt.time}</span>
                                                <span className="text-xs text-surface-500">{apt.end_time}</span>
                                            </div>
                                            <div className="w-px h-10 bg-clinic-border" />
                                            <div>
                                                <p className="font-medium text-white text-sm">{apt.patient}</p>
                                                <p className="text-xs text-surface-500">{apt.type} · Dr. {apt.dentist?.split(' ').pop()}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <StatusBadge status={apt.status} />
                                            {apt.checked_in && (
                                                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" title="Checked in" />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <p className="text-surface-500">No appointments scheduled for today</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Pending Requests */}
                <div className="bg-clinic-card/80 backdrop-blur border border-clinic-border rounded-2xl">
                    <div className="flex items-center justify-between p-5 border-b border-clinic-border">
                        <div>
                            <h3 className="text-lg font-bold text-white">Pending Requests</h3>
                            <p className="text-sm text-surface-500 mt-0.5">Awaiting approval</p>
                        </div>
                        {stats.pending_requests > 0 && (
                            <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-sm font-bold rounded-full">
                                {stats.pending_requests}
                            </span>
                        )}
                    </div>
                    <div className="divide-y divide-clinic-border max-h-[500px] overflow-y-auto">
                        {pendingRequests.length > 0 ? (
                            pendingRequests.map((req) => (
                                <div key={req.id} className="p-4 hover:bg-surface-800/30 transition-colors">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <p className="font-medium text-white text-sm">{req.patient}</p>
                                            <p className="text-xs text-surface-500 mt-0.5">
                                                {req.date} at {req.time} · {req.type}
                                            </p>
                                        </div>
                                        <span className="text-xs text-surface-500">{req.created_at}</span>
                                    </div>
                                    {req.notes && (
                                        <p className="text-xs text-surface-400 bg-surface-800/50 rounded-lg p-2 mb-3 italic">
                                            "{req.notes}"
                                        </p>
                                    )}
                                    <div className="flex items-center gap-2">
                                        <button className="flex-1 px-3 py-1.5 bg-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-lg hover:bg-emerald-500/30 transition-colors">
                                            ✓ Approve
                                        </button>
                                        <button className="flex-1 px-3 py-1.5 bg-red-500/20 text-red-400 text-xs font-semibold rounded-lg hover:bg-red-500/30 transition-colors">
                                            ✕ Reject
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <p className="text-surface-500">No pending requests</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </StaffLayout>
    );
}
