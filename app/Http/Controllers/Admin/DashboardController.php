<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\AuditLog;
use App\Models\PatientProfile;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $stats = [
            'total_users' => User::count(),
            'total_patients' => User::role('patient')->count(),
            'total_dentists' => User::role('dentist')->count(),
            'total_staff' => User::role('receptionist')->count(),
            'active_users' => User::where('status', 'active')->count(),
            'total_appointments' => Appointment::count(),
            'pending_appointments' => Appointment::where('status', 'pending')->count(),
            'today_appointments' => Appointment::whereDate('scheduled_date', today())->count(),
            'this_month_appointments' => Appointment::whereMonth('scheduled_date', now()->month)
                ->whereYear('scheduled_date', now()->year)
                ->count(),
        ];

        $recentActivity = AuditLog::with('user')
            ->orderByDesc('created_at')
            ->take(10)
            ->get()
            ->map(fn ($log) => [
                'id' => $log->id,
                'user' => $log->user ? $log->user->full_name : 'System',
                'action' => $log->action,
                'type' => class_basename($log->auditable_type ?? 'Unknown'),
                'time' => $log->created_at->diffForHumans(),
                'ip' => $log->ip_address,
            ]);

        $appointmentsByStatus = [
            ['name' => 'Pending', 'value' => Appointment::where('status', 'pending')->count(), 'color' => '#F59E0B'],
            ['name' => 'Confirmed', 'value' => Appointment::where('status', 'confirmed')->count(), 'color' => '#3B82F6'],
            ['name' => 'Completed', 'value' => Appointment::where('status', 'completed')->count(), 'color' => '#10B981'],
            ['name' => 'Cancelled', 'value' => Appointment::where('status', 'cancelled')->count(), 'color' => '#6B7280'],
            ['name' => 'No-show', 'value' => Appointment::where('status', 'no_show')->count(), 'color' => '#EF4444'],
        ];

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentActivity' => $recentActivity,
            'appointmentsByStatus' => $appointmentsByStatus,
        ]);
    }
}
