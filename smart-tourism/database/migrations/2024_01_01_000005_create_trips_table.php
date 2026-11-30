<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('trips', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('destination_id')->constrained()->onDelete('cascade');
            $table->foreignId('package_id')->nullable()->constrained('travel_packages')->onDelete('set null');
            $table->string('title');
            $table->date('start_date');
            $table->date('end_date');
            $table->decimal('total_budget', 10, 2)->default(0);
            $table->decimal('spent_budget', 10, 2)->default(0);
            $table->integer('travelers_count')->default(1);
            $table->enum('status', ['planned', 'ongoing', 'completed', 'cancelled'])->default('planned');
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('trips');
    }
};
