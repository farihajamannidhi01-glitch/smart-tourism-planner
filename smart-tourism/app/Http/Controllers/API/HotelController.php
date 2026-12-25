<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Hotel;
use Illuminate\Http\Request;

class HotelController extends Controller
{
    public function index(Request $request)
    {
        $query = Hotel::with('destination')->where('is_active', true);
        if ($request->filled('destination_id')) {
            $query->where('destination_id', $request->destination_id);
        }
        if ($request->filled('max_price')) {
            $query->where('price_per_night', '<=', $request->max_price);
        }
        if ($request->filled('star_rating')) {
            $query->where('star_rating', $request->star_rating);
        }
        return response()->json($query->orderByDesc('id')->paginate($request->get('per_page', 12)));
    }

    public function show($id)
    {
        return response()->json(Hotel::with('destination')->findOrFail($id));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'            => 'required|string|max:255',
            'destination_id'  => 'required|exists:destinations,id',
            'address'         => 'required|string',
            'price_per_night' => 'required|numeric|min:0',
            'star_rating'     => 'required|in:1,2,3,4,5',
            'amenities'       => 'nullable|array',
            'image'           => 'nullable|string',
            'phone'           => 'nullable|string',
            'email'           => 'nullable|email',
            'website'         => 'nullable|url',
        ]);
        return response()->json(Hotel::create($validated), 201);
    }

    public function update(Request $request, $id)
    {
        $hotel = Hotel::findOrFail($id);
        $validated = $request->validate([
            'name'            => 'sometimes|string|max:255',
            'destination_id'  => 'sometimes|exists:destinations,id',
            'address'         => 'sometimes|string',
            'price_per_night' => 'sometimes|numeric|min:0',
            'star_rating'     => 'sometimes|in:1,2,3,4,5',
            'amenities'       => 'nullable|array',
            'image'           => 'nullable|string',
            'phone'           => 'nullable|string',
            'email'           => 'nullable|email',
            'website'         => 'nullable|url',
            'is_active'       => 'boolean',
        ]);
        $hotel->update($validated);
        return response()->json($hotel->load('destination'));
    }

    public function destroy($id)
    {
        Hotel::findOrFail($id)->delete();
        return response()->json(['message' => 'Hotel deleted']);
    }
}
