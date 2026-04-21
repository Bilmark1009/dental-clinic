<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RoleAndPermissionSeeder extends Seeder
{
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Create permissions
        $permissions = [
            // Patient management
            'view patients', 'create patients', 'edit patients', 'delete patients',
            // Appointment management
            'view appointments', 'create appointments', 'edit appointments',
            'approve appointments', 'reject appointments', 'cancel appointments',
            // Treatment & Clinical
            'view treatments', 'create treatments', 'edit treatments',
            'view clinical notes', 'create clinical notes', 'edit clinical notes',
            'view tooth charts', 'edit tooth charts',
            // Documents
            'upload documents', 'view documents', 'delete documents',
            // Messaging
            'send messages', 'view messages',
            // Queue
            'manage queue', 'view queue',
            // Analytics & Reports
            'view analytics', 'view reports', 'export reports',
            // System Administration
            'manage users', 'manage roles', 'manage settings',
            'view audit logs', 'manage backups',
            // Financial
            'view invoices', 'create invoices', 'manage payments',
            'view financial reports',
        ];

        foreach ($permissions as $permission) {
            Permission::create(['name' => $permission]);
        }

        // Create roles and assign permissions
        $patient = Role::create(['name' => 'patient']);
        $patient->givePermissionTo([
            'view appointments', 'create appointments', 'cancel appointments',
            'view treatments', 'view clinical notes', 'view tooth charts',
            'view documents', 'send messages', 'view messages',
        ]);

        $receptionist = Role::create(['name' => 'receptionist']);
        $receptionist->givePermissionTo([
            'view patients', 'create patients', 'edit patients',
            'view appointments', 'create appointments', 'edit appointments',
            'approve appointments', 'reject appointments', 'cancel appointments',
            'manage queue', 'view queue',
            'upload documents', 'view documents',
            'send messages', 'view messages',
            'view invoices', 'create invoices', 'manage payments',
        ]);

        $dentist = Role::create(['name' => 'dentist']);
        $dentist->givePermissionTo([
            'view patients', 'view appointments', 'edit appointments',
            'view treatments', 'create treatments', 'edit treatments',
            'view clinical notes', 'create clinical notes', 'edit clinical notes',
            'view tooth charts', 'edit tooth charts',
            'upload documents', 'view documents',
            'send messages', 'view messages',
            'view queue',
        ]);

        $administrator = Role::create(['name' => 'administrator']);
        $administrator->givePermissionTo(Permission::all());

        $clinicOwner = Role::create(['name' => 'clinic_owner']);
        $clinicOwner->givePermissionTo(Permission::all());
    }
}
