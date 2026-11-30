<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('destinations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description');
            $table->string('location');
            $table->string('country');
            $table->enum('category', ['beach', 'mountain', 'city', 'cultural', 'adventure', 'wildlife', 'historical', 'other']);
            $table->string('image')->nullable();
            $table->decimal('average_rating', 3, 2)->default(0);
            $table->decimal('min_price', 10, 2)->default(0);
            $table->decimal('max_price', 10, 2)->default(0);
            $table->boolean('is_featured')->default(false);
            $table->json('highlights')->nullable();
            $table->json('best_time_to_visit')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('destinations');
    }
};
