import React from 'react';
import { Head } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import { PageProps, Appointment } from '@/types';

interface Props extends PageProps {
    todayAppointments: Appointment[];
    upcomingAppointments: Appointment[];
    stats: {
        today: number;
        this_week: number;
        completed_today: number;
        total_patients: number;
    };
}

const StatusBadge = ({ status }: { status: string }) => {
    const classMap: Record<string, string> = {
        pending: 'badge-pending',
        confirmed: 'badge-confirmed',
        completed: 'badge-completed',
        in_progress: 'badge-in_progress',
    };
    return (
        <span className={classMap[status] || 'badge bg-gray-500/20 text-gray-400'}>
            {status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
        </span>
    );
};

export default function Dashboard({ todayAppointments, upcomingAppointments, stats }: Props) {
    const statCards = [
        { label: "Today's Patients", value: stats.today, icon: '🦷', gradient: 'from-gold-500 to-gold-600' },
        { label: 'This Week', value: stats.this_week, icon: '📅', gradient: 'from-blue-500 to-blue-600' },
        { label: 'Completed Today', value: stats.completed_today, icon: '✅', gradient: 'from-emerald-500 to-emerald-600' },
        { label: 'Total Patients', value: stats.total_patients, icon: '👥', gradient: 'from-purple-500 to-purple-600' },
    ];

    return (
        <StaffLayout title="My Schedule">
            <Head title="Dentist Dashboard — Pasco Dental" />

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Today's Appointments */}
                <div className="lg:col-span-2 bg-clinic-card/80 backdrop-blur border border-clinic-border rounded-2xl">
                    <div className="flex items-center justify-between p-5 border-b border-clinic-border">
                        <div>
                            <h3 className="text-lg font-bold text-white">Today's Patients</h3>
                            <p className="text-sm text-surface-500 mt-0.5">
                                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                            </p>
                        </div>
                    </div>
                    <div className="divide-y divide-clinic-border">
                        {todayAppointments.length > 0 ? (
                            todayAppointments.map((apt, i) => (
                                <div key={apt.id} className="p-5 hover:bg-surface-800/30 transition-colors animate-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="flex flex-col items-center bg-surface-800/50 rounded-xl px-3 py-2 min-w-[70px]">
                                                <span className="text-sm font-bold text-gold-500">{apt.time}</span>
                                                <span className="text-xs text-surface-500">{apt.end_time}</span>
                                            </div>
                                            <div>
                                                <p className="font-semibold text-white">{apt.patient}</p>
                                                <p className="text-sm text-surface-400 mt-0.5">{apt.type}</p>
                                                {apt.patient_notes && (
                                                    <p className="text-xs text-surface-500 mt-1 italic">
                                                        Note: {apt.patient_notes}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <StatusBadge status={apt.status} />
                                            {apt.status === 'confirmed' && (
                                                <button className="px-3 py-1.5 bg-gold-500/20 text-gold-400 text-xs font-semibold rounded-lg hover:bg-gold-500/30 transition-colors">
                                                    Start
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-16 text-center">
                                <div className="w-16 h-16 mx-auto mb-4 bg-surface-800 rounded-2xl flex items-center justify-center">
                                    <span className="text-3xl">🦷</span>
                                </div>
                                <p className="text-surface-400 font-medium">No patients scheduled today</p>
                                <p className="text-surface-600 text-sm mt-1">Enjoy your day!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Upcoming */}
                <div className="bg-clinic-card/80 backdrop-blur border border-clinic-border rounded-2xl">
                    <div className="p-5 border-b border-clinic-border">
                        <h3 className="text-lg font-bold text-white">Coming Up</h3>
                        <p className="text-sm text-surface-500 mt-0.5">Next appointments</p>
                    </div>
                    <div className="p-4 space-y-3">
                        {upcomingAppointments.length > 0 ? (
                            upcomingAppointments.map((apt) => (
                                <div key={apt.id} className="p-3 bg-surface-800/30 rounded-xl border border-clinic-border/50">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm font-medium text-gold-500">{apt.date}</span>
                                        <span className="text-xs text-surface-500">{apt.time}</span>
                                    </div>
                                    <p className="text-sm font-medium text-white">{apt.patient}</p>
                                    <p className="text-xs text-surface-500">{apt.type}</p>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-surface-500 text-center py-8">No upcoming appointments</p>
                        )}
                    </div>
                </div>
            </div>
        </StaffLayout>
    );
}
