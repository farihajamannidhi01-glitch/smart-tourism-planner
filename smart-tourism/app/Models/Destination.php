<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Destination extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'description', 'location', 'country', 'category', 'image',
        'average_rating', 'min_price', 'max_price', 'is_featured', 'highlights', 'best_time_to_visit',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'highlights' => 'array',
        'best_time_to_visit' => 'array',
        'average_rating' => 'float',
        'min_price' => 'float',
        'max_price' => 'float',
    ];

    public function packages()
    {
        return $this->hasMany(TravelPackage::class);
    }

    public function hotels()
    {
        return $this->hasMany(Hotel::class);
    }

    public function transports()
    {
        return $this->hasMany(Transport::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function wishlists()
    {
        return $this->hasMany(Wishlist::class);
    }

    public function trips()
    {
        return $this->hasMany(Trip::class);
    }

    public function updateAverageRating(): void
    {
        $this->average_rating = $this->reviews()->avg('rating') ?? 0;
        $this->save();
    }
}
