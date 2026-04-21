<?php

namespace App\Http\Controllers\Staff;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\PatientProfile;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $todayAppointments = Appointment::whereDate('scheduled_date', today())
            ->with(['patientProfile.user', 'dentistProfile.user'])
            ->orderBy('start_time')
            ->get()
            ->map(fn ($apt) => [
                'id' => $apt->id,
                'time' => \Carbon\Carbon::parse($apt->start_time)->format('g:i A'),
                'end_time' => \Carbon\Carbon::parse($apt->end_time)->format('g:i A'),
                'patient' => $apt->patientProfile->user->full_name,
                'dentist' => $apt->dentistProfile->user->full_name,
                'type' => ucfirst(str_replace('_', ' ', $apt->visit_type)),
                'status' => $apt->status,
                'status_color' => $apt->status_color,
                'checked_in' => $apt->checked_in_at !== null,
            ]);

        $pendingRequests = Appointment::where('status', 'pending')
            ->with(['patientProfile.user', 'dentistProfile.user'])
            ->orderBy('created_at', 'desc')
            ->take(10)
            ->get()
            ->map(fn ($apt) => [
                'id' => $apt->id,
                'date' => $apt->scheduled_date->format('M d, Y'),
                'time' => \Carbon\Carbon::parse($apt->start_time)->format('g:i A'),
                'patient' => $apt->patientProfile->user->full_name,
                'dentist' => $apt->dentistProfile->user->full_name,
                'type' => ucfirst(str_replace('_', ' ', $apt->visit_type)),
                'urgency' => $apt->urgency_level,
                'notes' => $apt->patient_notes,
                'created_at' => $apt->created_at->diffForHumans(),
            ]);

        $stats = [
            'today_appointments' => Appointment::whereDate('scheduled_date', today())->count(),
            'pending_requests' => Appointment::where('status', 'pending')->count(),
            'total_patients' => PatientProfile::count(),
            'checked_in' => Appointment::whereDate('scheduled_date', today())
                ->whereNotNull('checked_in_at')
                ->where('status', '!=', 'completed')
                ->count(),
            'completed_today' => Appointment::whereDate('scheduled_date', today())
                ->where('status', 'completed')
                ->count(),
            'this_week' => Appointment::whereBetween('scheduled_date', [
                now()->startOfWeek(),
                now()->endOfWeek(),
            ])->count(),
        ];

        return Inertia::render('Staff/Dashboard', [
            'todayAppointments' => $todayAppointments,
            'pendingRequests' => $pendingRequests,
            'stats' => $stats,
        ]);
    }
}
