<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TourGroup extends Model
{
    use HasFactory;

    protected $fillable = [
        'name','description','destination_id','organizer_id','departure_date',
        'return_date','max_members','current_members','price_per_person','status','meeting_point',
    ];

    protected $casts = [
        'departure_date' => 'date',
        'return_date'    => 'date',
        'price_per_person' => 'float',
    ];

    public function destination() { return $this->belongsTo(Destination::class); }
    public function organizer()   { return $this->belongsTo(User::class, 'organizer_id'); }

    public function members()
    {
        return $this->belongsToMany(User::class, 'tour_group_members')
                    ->withPivot('status')->withTimestamps();
    }

    public function getAvailableSpotsAttribute(): int
    {
        return $this->max_members - $this->current_members;
    }
}
