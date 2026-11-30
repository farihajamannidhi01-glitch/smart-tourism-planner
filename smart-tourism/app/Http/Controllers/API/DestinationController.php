<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use Illuminate\Http\Request;

class DestinationController extends Controller
{
    public function index(Request $request)
    {
        $query = Destination::query();

        if ($request->filled('q')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->q}%")
                  ->orWhere('location', 'like', "%{$request->q}%")
                  ->orWhere('country', 'like', "%{$request->q}%")
                  ->orWhere('description', 'like', "%{$request->q}%");
            });
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        if ($request->filled('min_price')) {
            $query->where('min_price', '>=', $request->min_price);
        }

        if ($request->filled('max_price')) {
            $query->where('max_price', '<=', $request->max_price);
        }

        if ($request->filled('featured')) {
            $query->where('is_featured', true);
        }

        $destinations = $query->withCount('reviews')->orderByDesc('average_rating')
            ->paginate($request->get('per_page', 12));

        return response()->json($destinations);
    }

    public function show($id)
    {
        $destination = Destination::with(['hotels', 'transports', 'packages', 'reviews.user'])
            ->withCount('reviews')
            ->findOrFail($id);
        return response()->json($destination);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'              => 'required|string|max:255',
            'description'       => 'required|string',
            'location'          => 'required|string|max:255',
            'country'           => 'required|string|max:100',
            'category'          => 'required|in:beach,mountain,city,cultural,adventure,wildlife,historical,other',
            'image'             => 'nullable|string',
            'min_price'         => 'nullable|numeric|min:0',
            'max_price'         => 'nullable|numeric|min:0',
            'is_featured'       => 'boolean',
            'highlights'        => 'nullable|array',
            'best_time_to_visit'=> 'nullable|array',
        ]);

        $destination = Destination::create($validated);
        return response()->json($destination, 201);
    }

    public function update(Request $request, $id)
    {
        $destination = Destination::findOrFail($id);
        $validated   = $request->validate([
            'name'              => 'sometimes|string|max:255',
            'description'       => 'sometimes|string',
            'location'          => 'sometimes|string|max:255',
            'country'           => 'sometimes|string|max:100',
            'category'          => 'sometimes|in:beach,mountain,city,cultural,adventure,wildlife,historical,other',
            'image'             => 'nullable|string',
            'min_price'         => 'nullable|numeric|min:0',
            'max_price'         => 'nullable|numeric|min:0',
            'is_featured'       => 'boolean',
            'highlights'        => 'nullable|array',
            'best_time_to_visit'=> 'nullable|array',
        ]);
        $destination->update($validated);
        return response()->json($destination);
    }

    public function destroy($id)
    {
        Destination::findOrFail($id)->delete();
        return response()->json(['message' => 'Destination deleted']);
    }
}
