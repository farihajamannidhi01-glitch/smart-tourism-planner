<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Trip extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'destination_id', 'package_id', 'title',
        'start_date', 'end_date', 'total_budget', 'spent_budget',
        'travelers_count', 'status', 'notes',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'total_budget' => 'float',
        'spent_budget' => 'float',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function destination()
    {
        return $this->belongsTo(Destination::class);
    }

    public function package()
    {
        return $this->belongsTo(TravelPackage::class, 'package_id');
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function getRemainingBudgetAttribute(): float
    {
        return $this->total_budget - $this->spent_budget;
    }
}
