<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_groups', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->foreignId('destination_id')->constrained()->onDelete('cascade');
            $table->foreignId('organizer_id')->constrained('users')->onDelete('cascade');
            $table->date('departure_date');
            $table->date('return_date');
            $table->integer('max_members')->default(20);
            $table->integer('current_members')->default(1);
            $table->decimal('price_per_person', 10, 2)->default(0);
            $table->enum('status', ['open', 'full', 'completed', 'cancelled'])->default('open');
            $table->text('meeting_point')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_groups');
    }
};
