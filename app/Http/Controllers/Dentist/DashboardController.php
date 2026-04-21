<?php

namespace App\Http\Controllers\Dentist;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $dentistProfile = $user->dentistProfile;

        $todayAppointments = [];
        $upcomingAppointments = [];
        $stats = [
            'today' => 0,
            'this_week' => 0,
            'completed_today' => 0,
            'total_patients' => 0,
        ];

        if ($dentistProfile) {
            $todayAppointments = Appointment::where('dentist_profile_id', $dentistProfile->id)
                ->whereDate('scheduled_date', today())
                ->whereIn('status', ['confirmed', 'in_progress', 'completed'])
                ->with(['patientProfile.user'])
                ->orderBy('start_time')
                ->get()
                ->map(fn ($apt) => [
                    'id' => $apt->id,
                    'time' => \Carbon\Carbon::parse($apt->start_time)->format('g:i A'),
                    'end_time' => \Carbon\Carbon::parse($apt->end_time)->format('g:i A'),
                    'patient' => $apt->patientProfile->user->full_name,
                    'type' => ucfirst(str_replace('_', ' ', $apt->visit_type)),
                    'status' => $apt->status,
                    'status_color' => $apt->status_color,
                    'patient_notes' => $apt->patient_notes,
                    'checked_in' => $apt->checked_in_at !== null,
                ]);

            $upcomingAppointments = Appointment::where('dentist_profile_id', $dentistProfile->id)
                ->where('scheduled_date', '>', today())
                ->whereIn('status', ['confirmed'])
                ->with(['patientProfile.user'])
                ->orderBy('scheduled_date')
                ->orderBy('start_time')
                ->take(5)
                ->get()
                ->map(fn ($apt) => [
                    'id' => $apt->id,
                    'date' => $apt->scheduled_date->format('M d, Y'),
                    'time' => \Carbon\Carbon::parse($apt->start_time)->format('g:i A'),
                    'patient' => $apt->patientProfile->user->full_name,
                    'type' => ucfirst(str_replace('_', ' ', $apt->visit_type)),
                ]);

            $stats = [
                'today' => Appointment::where('dentist_profile_id', $dentistProfile->id)
                    ->whereDate('scheduled_date', today())
                    ->whereIn('status', ['confirmed', 'in_progress'])
                    ->count(),
                'this_week' => Appointment::where('dentist_profile_id', $dentistProfile->id)
                    ->whereBetween('scheduled_date', [now()->startOfWeek(), now()->endOfWeek()])
                    ->count(),
                'completed_today' => Appointment::where('dentist_profile_id', $dentistProfile->id)
                    ->whereDate('scheduled_date', today())
                    ->where('status', 'completed')
                    ->count(),
                'total_patients' => Appointment::where('dentist_profile_id', $dentistProfile->id)
                    ->distinct('patient_profile_id')
                    ->count('patient_profile_id'),
            ];
        }

        return Inertia::render('Dentist/Dashboard', [
            'todayAppointments' => $todayAppointments,
            'upcomingAppointments' => $upcomingAppointments,
            'stats' => $stats,
        ]);
    }
}
