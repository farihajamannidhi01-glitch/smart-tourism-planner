<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hotels', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->foreignId('destination_id')->constrained()->onDelete('cascade');
            $table->text('address');
            $table->decimal('price_per_night', 10, 2);
            $table->decimal('rating', 3, 2)->default(0);
            $table->enum('star_rating', ['1','2','3','4','5'])->default('3');
            $table->json('amenities')->nullable();
            $table->string('image')->nullable();
            $table->string('phone')->nullable();
            $table->string('email')->nullable();
            $table->string('website')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hotels');
    }
};
