<?php

namespace App\Http\Controllers\Patient;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $patientProfile = $user->patientProfile;

        $upcomingAppointments = [];
        $recentAppointments = [];
        $stats = [
            'total_appointments' => 0,
            'upcoming' => 0,
            'completed' => 0,
            'pending' => 0,
        ];

        if ($patientProfile) {
            $upcomingAppointments = Appointment::where('patient_profile_id', $patientProfile->id)
                ->whereIn('status', ['confirmed', 'pending'])
                ->where('scheduled_date', '>=', today())
                ->with(['dentistProfile.user'])
                ->orderBy('scheduled_date')
                ->orderBy('start_time')
                ->take(5)
                ->get()
                ->map(fn ($apt) => [
                    'id' => $apt->id,
                    'date' => $apt->scheduled_date->format('M d, Y'),
                    'time' => \Carbon\Carbon::parse($apt->start_time)->format('g:i A'),
                    'dentist' => $apt->dentistProfile->user->full_name,
                    'type' => ucfirst(str_replace('_', ' ', $apt->visit_type)),
                    'status' => $apt->status,
                    'status_color' => $apt->status_color,
                ]);

            $recentAppointments = Appointment::where('patient_profile_id', $patientProfile->id)
                ->where('status', 'completed')
                ->with(['dentistProfile.user'])
                ->orderByDesc('scheduled_date')
                ->take(3)
                ->get()
                ->map(fn ($apt) => [
                    'id' => $apt->id,
                    'date' => $apt->scheduled_date->format('M d, Y'),
                    'dentist' => $apt->dentistProfile->user->full_name,
                    'type' => ucfirst(str_replace('_', ' ', $apt->visit_type)),
                ]);

            $stats = [
                'total_appointments' => Appointment::where('patient_profile_id', $patientProfile->id)->count(),
                'upcoming' => Appointment::where('patient_profile_id', $patientProfile->id)
                    ->where('scheduled_date', '>=', today())
                    ->whereIn('status', ['confirmed'])
                    ->count(),
                'completed' => Appointment::where('patient_profile_id', $patientProfile->id)
                    ->where('status', 'completed')
                    ->count(),
                'pending' => Appointment::where('patient_profile_id', $patientProfile->id)
                    ->where('status', 'pending')
                    ->count(),
            ];
        }

        return Inertia::render('Patient/Dashboard', [
            'upcomingAppointments' => $upcomingAppointments,
            'recentAppointments' => $recentAppointments,
            'stats' => $stats,
            'hasProfile' => $patientProfile !== null,
        ]);
    }
}
