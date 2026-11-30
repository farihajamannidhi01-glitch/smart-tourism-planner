<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LocalShop extends Model
{
    use HasFactory;

    protected $fillable = [
        'name','type','destination_id','address','map_link','latitude','longitude',
        'phone','email','opening_hours','description','image','average_spend','is_active',
    ];

    protected $casts = [
        'opening_hours' => 'array',
        'is_active'     => 'boolean',
        'latitude'      => 'float',
        'longitude'     => 'float',
        'average_spend' => 'float',
    ];

    public function destination() { return $this->belongsTo(Destination::class); }
}
