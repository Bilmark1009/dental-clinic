<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RedirectBasedOnRole
{
    /**
     * Redirect authenticated users to their role-specific dashboard.
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (auth()->check()) {
            $user = auth()->user();

            // Determine the correct dashboard based on the user's role
            $dashboardRoute = match (true) {
                $user->hasRole('clinic_owner') => 'owner.dashboard',
                $user->hasRole('administrator') => 'admin.dashboard',
                $user->hasRole('dentist') => 'dentist.dashboard',
                $user->hasRole('receptionist') => 'staff.dashboard',
                $user->hasRole('patient') => 'patient.dashboard',
                default => 'patient.dashboard',
            };

            // Only redirect if user is trying to go to the generic dashboard
            if ($request->routeIs('dashboard')) {
                return redirect()->route($dashboardRoute);
            }
        }

        return $next($request);
    }
}
