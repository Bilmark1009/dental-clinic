import React from 'react';
import { Head } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import { PageProps, MonthlyTrend, DentistPerformance } from '@/types';

interface Props extends PageProps {
    monthlyTrends: MonthlyTrend[];
    stats: {
        total_patients: number;
        new_patients_this_month: number;
        total_appointments_this_month: number;
        completion_rate: number;
        no_show_rate: number;
        active_dentists: number;
    };
    topDentists: DentistPerformance[];
}

export default function Dashboard({ monthlyTrends, stats, topDentists }: Props) {
    const kpiCards = [
        { label: 'Total Patients', value: stats.total_patients, icon: '👥', trend: `+${stats.new_patients_this_month} this month`, trendUp: true },
        { label: 'Monthly Appointments', value: stats.total_appointments_this_month, icon: '📅', trend: 'Current month', trendUp: true },
        { label: 'Completion Rate', value: `${stats.completion_rate}%`, icon: '🎯', trend: 'Of finished appointments', trendUp: stats.completion_rate > 80 },
        { label: 'No-show Rate', value: `${stats.no_show_rate}%`, icon: '⚠️', trend: 'Current month', trendUp: stats.no_show_rate < 10 },
        { label: 'Active Dentists', value: stats.active_dentists, icon: '🦷', trend: 'Currently active', trendUp: true },
        { label: 'New Patients', value: stats.new_patients_this_month, icon: '🆕', trend: 'This month', trendUp: stats.new_patients_this_month > 0 },
    ];

    const maxAppts = Math.max(...monthlyTrends.map(m => m.appointments), 1);

    return (
        <StaffLayout title="Executive Overview">
            <Head title="Owner Dashboard — Pasco Dental" />

            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
                {kpiCards.map((kpi, i) => (
                    <div
                        key={kpi.label}
                        className="stat-card animate-slide-up"
                        style={{ animationDelay: `${i * 50}ms` }}
                    >
                        <span className="text-2xl mb-2 block">{kpi.icon}</span>
                        <p className="text-2xl font-bold text-white">{kpi.value}</p>
                        <p className="text-xs text-surface-500 mt-1">{kpi.label}</p>
                        <p className={`text-xs mt-2 font-medium ${kpi.trendUp ? 'text-emerald-400' : 'text-red-400'}`}>
                            {kpi.trend}
                        </p>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Monthly Trends Chart */}
                <div className="lg:col-span-2 bg-clinic-card/80 backdrop-blur border border-clinic-border rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-6">Monthly Appointment Trends</h3>
                    <div className="flex items-end gap-2 h-64">
                        {monthlyTrends.map((month, i) => (
                            <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
                                <div className="w-full flex flex-col items-center gap-1" style={{ height: '200px' }}>
                                    {/* Bars */}
                                    <div className="w-full flex-1 flex items-end gap-0.5">
                                        <div
                                            className="flex-1 bg-gradient-to-t from-gold-600 to-gold-400 rounded-t-md transition-all duration-700"
                                            style={{
                                                height: `${(month.appointments / maxAppts) * 100}%`,
                                                animationDelay: `${i * 100}ms`,
                                            }}
                                            title={`Total: ${month.appointments}`}
                                        />
                                        <div
                                            className="flex-1 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-md transition-all duration-700"
                                            style={{
                                                height: `${(month.completed / maxAppts) * 100}%`,
                                            }}
                                            title={`Completed: ${month.completed}`}
                                        />
                                        <div
                                            className="flex-1 bg-gradient-to-t from-red-600 to-red-400 rounded-t-md transition-all duration-700"
                                            style={{
                                                height: `${(month.cancelled / maxAppts) * 100}%`,
                                            }}
                                            title={`Cancelled: ${month.cancelled}`}
                                        />
                                    </div>
                                </div>
                                <span className="text-xs text-surface-500 mt-2">{month.month.split(' ')[0]}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-center gap-6 mt-6">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-sm bg-gold-500" />
                            <span className="text-xs text-surface-400">Total</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-sm bg-emerald-500" />
                            <span className="text-xs text-surface-400">Completed</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-sm bg-red-500" />
                            <span className="text-xs text-surface-400">Cancelled</span>
                        </div>
                    </div>
                </div>

                {/* Top Dentists */}
                <div className="bg-clinic-card/80 backdrop-blur border border-clinic-border rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-6">Top Dentists</h3>
                    <div className="space-y-4">
                        {topDentists.map((dentist, i) => (
                            <div key={dentist.name} className="flex items-center gap-4 p-3 bg-surface-800/30 rounded-xl">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-600/20 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                                    <span className="text-gold-500 font-bold text-sm">#{i + 1}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-white truncate">{dentist.name}</p>
                                    <p className="text-xs text-surface-500">{dentist.specialization}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold text-gold-500">{dentist.appointments}</p>
                                    <p className="text-xs text-surface-500">appts</p>
                                </div>
                            </div>
                        ))}
                        {topDentists.length === 0 && (
                            <p className="text-sm text-surface-500 text-center py-8">No data available</p>
                        )}
                    </div>
                </div>
            </div>
        </StaffLayout>
    );
}
