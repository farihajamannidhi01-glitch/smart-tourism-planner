<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transports', function (Blueprint $table) {
            $table->id();
            $table->string('provider_name');
            $table->enum('type', ['flight', 'bus', 'train', 'car', 'ferry', 'other']);
            $table->foreignId('destination_id')->constrained()->onDelete('cascade');
            $table->string('from_location');
            $table->decimal('price', 10, 2);
            $table->integer('duration_hours')->nullable();
            $table->json('schedule')->nullable();
            $table->string('contact')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transports');
    }
};
