<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TravelPackage extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'description', 'destination_id', 'price', 'duration_days',
        'max_capacity', 'current_bookings', 'image', 'inclusions', 'exclusions',
        'difficulty', 'is_active',
    ];

    protected $casts = [
        'inclusions' => 'array',
        'exclusions' => 'array',
        'is_active' => 'boolean',
        'price' => 'float',
    ];

    public function destination()
    {
        return $this->belongsTo(Destination::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class, 'package_id');
    }

    public function trips()
    {
        return $this->hasMany(Trip::class, 'package_id');
    }

    public function getAvailableSpotsAttribute(): int
    {
        return $this->max_capacity - $this->current_bookings;
    }
}
