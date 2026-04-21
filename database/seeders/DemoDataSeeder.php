<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\PatientProfile;
use App\Models\DentistProfile;
use App\Models\DentistSchedule;
use App\Models\Appointment;
use App\Models\ClinicSetting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        // ─── Clinic Settings ─────────────────────────────
        $settings = [
            ['key' => 'clinic_name', 'value' => json_encode('Pasco Dental Clinic'), 'group' => 'general'],
            ['key' => 'clinic_phone', 'value' => json_encode('+1 (555) 123-4567'), 'group' => 'general'],
            ['key' => 'clinic_email', 'value' => json_encode('info@pascodental.com'), 'group' => 'general'],
            ['key' => 'clinic_address', 'value' => json_encode('123 Healthcare Blvd, Pasco, WA 99301'), 'group' => 'general'],
            ['key' => 'operating_hours', 'value' => json_encode([
                'monday'    => ['open' => '08:00', 'close' => '17:00'],
                'tuesday'   => ['open' => '08:00', 'close' => '17:00'],
                'wednesday' => ['open' => '08:00', 'close' => '17:00'],
                'thursday'  => ['open' => '08:00', 'close' => '17:00'],
                'friday'    => ['open' => '08:00', 'close' => '15:00'],
                'saturday'  => ['open' => '09:00', 'close' => '13:00'],
                'sunday'    => null,
            ]), 'group' => 'schedule'],
            ['key' => 'appointment_duration', 'value' => json_encode(30), 'group' => 'schedule'],
            ['key' => 'reminder_hours_before', 'value' => json_encode(24), 'group' => 'notifications'],
        ];

        foreach ($settings as $setting) {
            ClinicSetting::create($setting);
        }

        // ─── Administrator ──────────────────────────────
        $admin = User::create([
            'first_name' => 'Admin',
            'last_name' => 'Pasco',
            'email' => 'admin@pascodental.com',
            'password' => Hash::make('password'),
            'phone' => '+1 (555) 100-0001',
            'status' => 'active',
            'email_verified_at' => now(),
        ]);
        $admin->assignRole('administrator');

        // ─── Clinic Owner ───────────────────────────────
        $owner = User::create([
            'first_name' => 'Dr. Roberto',
            'last_name' => 'Pasco',
            'email' => 'owner@pascodental.com',
            'password' => Hash::make('password'),
            'phone' => '+1 (555) 100-0002',
            'status' => 'active',
            'email_verified_at' => now(),
        ]);
        $owner->assignRole('clinic_owner');

        // ─── Receptionist ───────────────────────────────
        $receptionist = User::create([
            'first_name' => 'Maria',
            'last_name' => 'Santos',
            'email' => 'receptionist@pascodental.com',
            'password' => Hash::make('password'),
            'phone' => '+1 (555) 100-0003',
            'status' => 'active',
            'email_verified_at' => now(),
        ]);
        $receptionist->assignRole('receptionist');

        // ─── Dentists ───────────────────────────────────
        $dentistsData = [
            [
                'first_name' => 'Dr. Sarah',
                'last_name' => 'Chen',
                'email' => 'sarah.chen@pascodental.com',
                'specialization' => 'General Dentistry',
                'license' => 'DDS-2024-001',
                'bio' => 'Dr. Chen brings over 10 years of experience in comprehensive dental care, specializing in preventive treatments and patient education.',
            ],
            [
                'first_name' => 'Dr. James',
                'last_name' => 'Rodriguez',
                'email' => 'james.rodriguez@pascodental.com',
                'specialization' => 'Orthodontics',
                'license' => 'DDS-2024-002',
                'bio' => 'Board-certified orthodontist with expertise in Invisalign and traditional braces for patients of all ages.',
            ],
            [
                'first_name' => 'Dr. Emily',
                'last_name' => 'Thompson',
                'email' => 'emily.thompson@pascodental.com',
                'specialization' => 'Pediatric Dentistry',
                'license' => 'DDS-2024-003',
                'bio' => 'Passionate about creating positive dental experiences for children and young adults.',
            ],
        ];

        foreach ($dentistsData as $dentistData) {
            $dentistUser = User::create([
                'first_name' => $dentistData['first_name'],
                'last_name' => $dentistData['last_name'],
                'email' => $dentistData['email'],
                'password' => Hash::make('password'),
                'phone' => '+1 (555) 200-' . str_pad(rand(1, 999), 4, '0', STR_PAD_LEFT),
                'status' => 'active',
                'email_verified_at' => now(),
            ]);
            $dentistUser->assignRole('dentist');

            $dentistProfile = DentistProfile::create([
                'user_id' => $dentistUser->id,
                'license_number' => $dentistData['license'],
                'specialization' => $dentistData['specialization'],
                'bio' => $dentistData['bio'],
                'consultation_duration' => 30,
                'is_accepting_patients' => true,
            ]);

            // Create weekly schedule (Mon-Fri 8-5, Sat 9-1)
            foreach ([1, 2, 3, 4, 5] as $day) {
                DentistSchedule::create([
                    'dentist_profile_id' => $dentistProfile->id,
                    'day_of_week' => $day,
                    'start_time' => '08:00',
                    'end_time' => '17:00',
                    'is_available' => true,
                ]);
            }
            DentistSchedule::create([
                'dentist_profile_id' => $dentistProfile->id,
                'day_of_week' => 6, // Saturday
                'start_time' => '09:00',
                'end_time' => '13:00',
                'is_available' => true,
            ]);
        }

        // ─── Demo Patients ──────────────────────────────
        $patientsData = [
            ['first_name' => 'John', 'last_name' => 'Doe', 'email' => 'john.doe@email.com', 'dob' => '1990-05-15', 'gender' => 'male'],
            ['first_name' => 'Jane', 'last_name' => 'Smith', 'email' => 'jane.smith@email.com', 'dob' => '1985-11-22', 'gender' => 'female'],
            ['first_name' => 'Michael', 'last_name' => 'Johnson', 'email' => 'michael.j@email.com', 'dob' => '1978-03-08', 'gender' => 'male'],
            ['first_name' => 'Emily', 'last_name' => 'Davis', 'email' => 'emily.d@email.com', 'dob' => '1995-07-30', 'gender' => 'female'],
            ['first_name' => 'Robert', 'last_name' => 'Wilson', 'email' => 'robert.w@email.com', 'dob' => '1982-01-12', 'gender' => 'male'],
        ];

        $dentistProfiles = DentistProfile::all();

        foreach ($patientsData as $index => $patientData) {
            $patientUser = User::create([
                'first_name' => $patientData['first_name'],
                'last_name' => $patientData['last_name'],
                'email' => $patientData['email'],
                'password' => Hash::make('password'),
                'phone' => '+1 (555) 300-' . str_pad($index + 1, 4, '0', STR_PAD_LEFT),
                'status' => 'active',
                'email_verified_at' => now(),
            ]);
            $patientUser->assignRole('patient');

            $patientProfile = PatientProfile::create([
                'user_id' => $patientUser->id,
                'date_of_birth' => $patientData['dob'],
                'gender' => $patientData['gender'],
                'address' => '456 Patient St, Apt ' . ($index + 1),
                'city' => 'Pasco',
                'emergency_contact_name' => 'Emergency Contact ' . ($index + 1),
                'emergency_contact_phone' => '+1 (555) 400-' . str_pad($index + 1, 4, '0', STR_PAD_LEFT),
                'insurance_provider' => ['Delta Dental', 'Cigna', 'MetLife', 'Aetna', 'Guardian'][$index],
                'insurance_policy_number' => 'POL-' . strtoupper(substr(md5($patientData['email']), 0, 8)),
            ]);

            // Create sample appointments for each patient
            $statuses = ['confirmed', 'pending', 'completed'];
            foreach ($statuses as $statusIndex => $status) {
                $date = now()->addDays(rand(1, 30));
                if ($status === 'completed') {
                    $date = now()->subDays(rand(1, 30));
                }

                Appointment::create([
                    'patient_profile_id' => $patientProfile->id,
                    'dentist_profile_id' => $dentistProfiles->random()->id,
                    'scheduled_date' => $date->format('Y-m-d'),
                    'start_time' => sprintf('%02d:00', rand(8, 15)),
                    'end_time' => sprintf('%02d:30', rand(8, 15)),
                    'visit_type' => ['checkup', 'cleaning', 'consultation'][$statusIndex],
                    'status' => $status,
                    'urgency_level' => 'routine',
                    'patient_notes' => $status === 'pending' ? 'I would like a routine checkup please.' : null,
                    'confirmed_at' => $status === 'confirmed' ? now() : null,
                    'completed_at' => $status === 'completed' ? $date : null,
                ]);
            }
        }
    }
}
