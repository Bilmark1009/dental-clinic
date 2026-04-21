<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dentist_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('license_number', 50)->nullable();
            $table->string('specialization', 200)->nullable();
            $table->text('bio')->nullable();
            $table->integer('consultation_duration')->default(30);
            $table->boolean('is_accepting_patients')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dentist_profiles');
    }
};
