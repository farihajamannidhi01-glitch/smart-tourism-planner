<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'trip_id', 'package_id', 'hotel_id', 'transport_id',
        'booking_reference', 'total_price', 'travelers_count', 'check_in_date',
        'check_out_date', 'status', 'payment_status', 'special_requests',
    ];

    protected $casts = [
        'check_in_date' => 'date',
        'check_out_date' => 'date',
        'total_price' => 'float',
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($booking) {
            $booking->booking_reference = 'STP-' . strtoupper(uniqid());
        });
    }

    public function user()      { return $this->belongsTo(User::class); }
    public function trip()      { return $this->belongsTo(Trip::class); }
    public function package()   { return $this->belongsTo(TravelPackage::class, 'package_id'); }
    public function hotel()     { return $this->belongsTo(Hotel::class); }
    public function transport()  { return $this->belongsTo(Transport::class); }
}
