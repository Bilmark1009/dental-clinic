<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('appointments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('patient_profile_id')->constrained()->cascadeOnDelete();
            $table->foreignId('dentist_profile_id')->constrained()->cascadeOnDelete();
            $table->date('scheduled_date')->index();
            $table->time('start_time');
            $table->time('end_time');
            $table->enum('visit_type', [
                'checkup', 'cleaning', 'emergency',
                'consultation', 'follow_up', 'procedure'
            ])->default('checkup');
            $table->enum('status', [
                'pending', 'confirmed', 'in_progress',
                'completed', 'cancelled', 'no_show', 'rejected'
            ])->default('pending');
            $table->enum('urgency_level', ['routine', 'urgent', 'emergency'])->default('routine');
            $table->text('patient_notes')->nullable();
            $table->text('staff_notes')->nullable();
            $table->text('rejection_reason')->nullable();
            $table->foreignId('confirmed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamp('checked_in_at')->nullable();
            $table->timestamp('treatment_started_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->boolean('is_recurring')->default(false);
            $table->json('recurring_pattern')->nullable();
            $table->boolean('reminder_sent')->default(false);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('appointments');
    }
};
