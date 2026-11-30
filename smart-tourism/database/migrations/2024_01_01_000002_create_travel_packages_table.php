<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('travel_packages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description');
            $table->foreignId('destination_id')->constrained()->onDelete('cascade');
            $table->decimal('price', 10, 2);
            $table->integer('duration_days');
            $table->integer('max_capacity')->default(20);
            $table->integer('current_bookings')->default(0);
            $table->string('image')->nullable();
            $table->json('inclusions')->nullable();
            $table->json('exclusions')->nullable();
            $table->enum('difficulty', ['easy', 'moderate', 'hard'])->default('easy');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('travel_packages');
    }
};
