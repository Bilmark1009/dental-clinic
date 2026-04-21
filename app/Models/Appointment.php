<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Appointment extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'patient_profile_id',
        'dentist_profile_id',
        'scheduled_date',
        'start_time',
        'end_time',
        'visit_type',
        'status',
        'urgency_level',
        'patient_notes',
        'staff_notes',
        'rejection_reason',
        'confirmed_by',
        'confirmed_at',
        'checked_in_at',
        'treatment_started_at',
        'completed_at',
        'is_recurring',
        'recurring_pattern',
        'reminder_sent',
    ];

    protected function casts(): array
    {
        return [
            'scheduled_date' => 'date',
            'confirmed_at' => 'datetime',
            'checked_in_at' => 'datetime',
            'treatment_started_at' => 'datetime',
            'completed_at' => 'datetime',
            'is_recurring' => 'boolean',
            'recurring_pattern' => 'array',
            'reminder_sent' => 'boolean',
        ];
    }

    public function patientProfile()
    {
        return $this->belongsTo(PatientProfile::class);
    }

    public function dentistProfile()
    {
        return $this->belongsTo(DentistProfile::class);
    }

    public function confirmedByUser()
    {
        return $this->belongsTo(User::class, 'confirmed_by');
    }

    /**
     * Get appointments that are pending approval.
     */
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    /**
     * Get appointments that are confirmed.
     */
    public function scopeConfirmed($query)
    {
        return $query->where('status', 'confirmed');
    }

    /**
     * Get today's appointments.
     */
    public function scopeToday($query)
    {
        return $query->whereDate('scheduled_date', today());
    }

    /**
     * Get upcoming appointments.
     */
    public function scopeUpcoming($query)
    {
        return $query->where('scheduled_date', '>=', today())
                     ->whereIn('status', ['confirmed', 'pending']);
    }

    /**
     * Get the status badge color.
     */
    public function getStatusColorAttribute(): string
    {
        return match($this->status) {
            'pending' => 'amber',
            'confirmed' => 'blue',
            'in_progress' => 'indigo',
            'completed' => 'emerald',
            'cancelled' => 'gray',
            'no_show' => 'red',
            'rejected' => 'red',
            default => 'gray',
        };
    }
}
