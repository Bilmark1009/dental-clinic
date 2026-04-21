<?php

namespace App\Http\Controllers\Owner;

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
        // Monthly appointment trends (last 6 months)
        $monthlyTrends = collect(range(5, 0))->map(function ($monthsAgo) {
            $date = now()->subMonths($monthsAgo);
            return [
                'month' => $date->format('M Y'),
                'appointments' => Appointment::whereMonth('scheduled_date', $date->month)
                    ->whereYear('scheduled_date', $date->year)
                    ->count(),
                'completed' => Appointment::whereMonth('scheduled_date', $date->month)
                    ->whereYear('scheduled_date', $date->year)
                    ->where('status', 'completed')
                    ->count(),
                'cancelled' => Appointment::whereMonth('scheduled_date', $date->month)
                    ->whereYear('scheduled_date', $date->year)
                    ->whereIn('status', ['cancelled', 'no_show'])
                    ->count(),
            ];
        })->values();

        $stats = [
            'total_patients' => PatientProfile::count(),
            'new_patients_this_month' => PatientProfile::whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->count(),
            'total_appointments_this_month' => Appointment::whereMonth('scheduled_date', now()->month)
                ->whereYear('scheduled_date', now()->year)
                ->count(),
            'completion_rate' => $this->calculateCompletionRate(),
            'no_show_rate' => $this->calculateNoShowRate(),
            'active_dentists' => User::role('dentist')
                ->where('status', 'active')
                ->count(),
        ];

        // Top dentists by appointment count
        $topDentists = User::role('dentist')
            ->with('dentistProfile')
            ->get()
            ->map(function ($dentist) {
                $profile = $dentist->dentistProfile;
                $totalApts = $profile ? Appointment::where('dentist_profile_id', $profile->id)
                    ->whereMonth('scheduled_date', now()->month)
                    ->count() : 0;
                return [
                    'name' => $dentist->full_name,
                    'specialization' => $profile?->specialization ?? 'General',
                    'appointments' => $totalApts,
                ];
            })
            ->sortByDesc('appointments')
            ->values()
            ->take(5);

        return Inertia::render('Owner/Dashboard', [
            'monthlyTrends' => $monthlyTrends,
            'stats' => $stats,
            'topDentists' => $topDentists,
        ]);
    }

    private function calculateCompletionRate(): float
    {
        $total = Appointment::whereMonth('scheduled_date', now()->month)
            ->whereIn('status', ['completed', 'cancelled', 'no_show'])
            ->count();

        if ($total === 0) return 0;

        $completed = Appointment::whereMonth('scheduled_date', now()->month)
            ->where('status', 'completed')
            ->count();

        return round(($completed / $total) * 100, 1);
    }

    private function calculateNoShowRate(): float
    {
        $total = Appointment::whereMonth('scheduled_date', now()->month)
            ->whereIn('status', ['completed', 'cancelled', 'no_show'])
            ->count();

        if ($total === 0) return 0;

        $noShows = Appointment::whereMonth('scheduled_date', now()->month)
            ->where('status', 'no_show')
            ->count();

        return round(($noShows / $total) * 100, 1);
    }
}
