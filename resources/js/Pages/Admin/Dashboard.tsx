import React from 'react';
import { Head } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import { PageProps, AuditLogEntry, ChartDataPoint } from '@/types';

interface Props extends PageProps {
    stats: {
        total_users: number;
        total_patients: number;
        total_dentists: number;
        total_staff: number;
        active_users: number;
        total_appointments: number;
        pending_appointments: number;
        today_appointments: number;
        this_month_appointments: number;
    };
    recentActivity: AuditLogEntry[];
    appointmentsByStatus: ChartDataPoint[];
}

export default function Dashboard({ stats, recentActivity, appointmentsByStatus }: Props) {
    const systemStats = [
        { label: 'Total Users', value: stats.total_users, icon: '👥', color: 'text-blue-400' },
        { label: 'Patients', value: stats.total_patients, icon: '🏥', color: 'text-emerald-400' },
        { label: 'Dentists', value: stats.total_dentists, icon: '🦷', color: 'text-gold-500' },
        { label: 'Staff', value: stats.total_staff, icon: '👩‍💼', color: 'text-purple-400' },
        { label: 'Active Users', value: stats.active_users, icon: '✅', color: 'text-green-400' },
        { label: 'Today Appts', value: stats.today_appointments, icon: '📅', color: 'text-amber-400' },
        { label: 'Pending', value: stats.pending_appointments, icon: '⏳', color: 'text-orange-400' },
        { label: 'This Month', value: stats.this_month_appointments, icon: '📊', color: 'text-indigo-400' },
    ];

    const totalByStatus = appointmentsByStatus.reduce((sum, s) => sum + s.value, 0) || 1;

    return (
        <StaffLayout title="System Administration">
            <Head title="Admin Dashboard — Pasco Dental" />

            {/* System Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {systemStats.map((stat, i) => (
                    <div
                        key={stat.label}
                        className="stat-card animate-slide-up"
                        style={{ animationDelay: `${i * 50}ms` }}
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <span className="text-2xl">{stat.icon}</span>
                            <span className="text-xs font-medium text-surface-500 uppercase tracking-wider">{stat.label}</span>
                        </div>
                        <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Appointment Status Distribution */}
                <div className="bg-clinic-card/80 backdrop-blur border border-clinic-border rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-6">Appointment Status</h3>
                    <div className="space-y-4">
                        {appointmentsByStatus.map((status) => {
                            const percentage = Math.round((status.value / totalByStatus) * 100);
                            return (
                                <div key={status.name}>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-sm font-medium text-surface-300">{status.name}</span>
                                        <span className="text-sm font-bold text-white">{status.value} ({percentage}%)</span>
                                    </div>
                                    <div className="w-full h-2.5 bg-surface-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-1000 ease-out"
                                            style={{
                                                width: `${percentage}%`,
                                                backgroundColor: status.color,
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-6 pt-4 border-t border-clinic-border">
                        <p className="text-sm text-surface-500">
                            Total: <span className="text-white font-bold">{stats.total_appointments}</span> appointments
                        </p>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-clinic-card/80 backdrop-blur border border-clinic-border rounded-2xl">
                    <div className="p-5 border-b border-clinic-border">
                        <h3 className="text-lg font-bold text-white">Recent Activity</h3>
                        <p className="text-sm text-surface-500 mt-0.5">System audit trail</p>
                    </div>
                    <div className="divide-y divide-clinic-border max-h-[500px] overflow-y-auto">
                        {recentActivity.length > 0 ? (
                            recentActivity.map((log) => (
                                <div key={log.id} className="p-4 hover:bg-surface-800/30 transition-colors">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-surface-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <span className="text-xs">
                                                    {log.action === 'create' ? '➕' :
                                                     log.action === 'update' ? '✏️' :
                                                     log.action === 'delete' ? '🗑️' :
                                                     log.action === 'login' ? '🔑' :
                                                     log.action === 'view' ? '👁️' : '📋'}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-sm text-white">
                                                    <span className="font-medium">{log.user}</span>
                                                    {' '}
                                                    <span className="text-surface-400">{log.action}</span>
                                                    {' '}
                                                    <span className="text-surface-300">{log.type}</span>
                                                </p>
                                                <p className="text-xs text-surface-500 mt-0.5">{log.time}</p>
                                            </div>
                                        </div>
                                        {log.ip && (
                                            <span className="text-xs text-surface-600 font-mono">{log.ip}</span>
                                        )}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <p className="text-surface-500">No recent activity recorded</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </StaffLayout>
    );
}
