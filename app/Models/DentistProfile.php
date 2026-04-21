<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DentistProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'license_number',
        'specialization',
        'bio',
        'consultation_duration',
        'is_accepting_patients',
    ];

    protected function casts(): array
    {
        return [
            'is_accepting_patients' => 'boolean',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function schedules()
    {
        return $this->hasMany(DentistSchedule::class);
    }

    public function appointments()
    {
        return $this->hasMany(Appointment::class);
    }

    /**
     * Get the dentist's full name via user.
     */
    public function getFullNameAttribute(): string
    {
        return $this->user->full_name;
    }
}
