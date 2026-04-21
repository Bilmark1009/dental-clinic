<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('first_name', 100)->after('id');
            $table->string('last_name', 100)->after('first_name');
            $table->string('phone', 20)->nullable()->after('email');
            $table->string('avatar', 255)->nullable()->after('phone');
            $table->enum('status', ['active', 'inactive', 'suspended'])->default('active')->after('avatar');
            $table->text('two_factor_secret')->nullable()->after('status');
            $table->timestamp('last_login_at')->nullable()->after('two_factor_secret');
            $table->softDeletes();

            // Drop the default 'name' column from Breeze
            $table->dropColumn('name');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('name')->after('id');
            $table->dropColumn([
                'first_name', 'last_name', 'phone', 'avatar',
                'status', 'two_factor_secret', 'last_login_at',
            ]);
            $table->dropSoftDeletes();
        });
    }
};
