export interface User {
    id: number;
    first_name: string;
    last_name: string;
    full_name: string;
    initials: string;
    email: string;
    phone: string | null;
    avatar: string | null;
    status: 'active' | 'inactive' | 'suspended';
    email_verified_at: string | null;
    last_login_at: string | null;
    roles: Role[];
    permissions: string[];
    patient_profile?: PatientProfile;
    dentist_profile?: DentistProfile;
}

export interface Role {
    id: number;
    name: string;
}

export interface PatientProfile {
    id: number;
    user_id: number;
    date_of_birth: string | null;
    gender: 'male' | 'female' | 'other' | null;
    address: string | null;
    city: string | null;
    emergency_contact_name: string | null;
    emergency_contact_phone: string | null;
    insurance_provider: string | null;
    insurance_policy_number: string | null;
    blood_type: string | null;
    notes: string | null;
    age: number | null;
}

export interface DentistProfile {
    id: number;
    user_id: number;
    license_number: string | null;
    specialization: string | null;
    bio: string | null;
    consultation_duration: number;
    is_accepting_patients: boolean;
    user?: User;
}

export interface DentistSchedule {
    id: number;
    dentist_profile_id: number;
    day_of_week: number;
    day_name: string;
    start_time: string;
    end_time: string;
    is_available: boolean;
}

export interface Appointment {
    id: number;
    patient_profile_id: number;
    dentist_profile_id: number;
    scheduled_date: string;
    date: string;
    start_time: string;
    end_time: string;
    time: string;
    visit_type: 'checkup' | 'cleaning' | 'emergency' | 'consultation' | 'follow_up' | 'procedure';
    status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show' | 'rejected';
    status_color: string;
    urgency_level: 'routine' | 'urgent' | 'emergency';
    patient_notes: string | null;
    staff_notes: string | null;
    rejection_reason: string | null;
    patient?: string;
    dentist?: string;
    type?: string;
    checked_in?: boolean;
    notes?: string;
    created_at?: string;
}

export interface AuditLogEntry {
    id: number;
    user: string;
    action: string;
    type: string;
    time: string;
    ip: string | null;
}

export interface ChartDataPoint {
    name: string;
    value: number;
    color?: string;
}

export interface MonthlyTrend {
    month: string;
    appointments: number;
    completed: number;
    cancelled: number;
}

export interface DentistPerformance {
    name: string;
    specialization: string;
    appointments: number;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    flash: {
        success?: string;
        error?: string;
    };
};
