<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use App\Support\BudgetTiers;
use Illuminate\Http\Request;

class DestinationController extends Controller
{
    public function index(Request $request)
    {
        $query = Destination::query();

        if ($request->filled('q')) {
            $term = $request->q;
            $normalized = str_replace(["'", ' '], '', mb_strtolower($term));
            $phonetic = str_replace(['o', 'u'], ['a', 'o'], $normalized);
            $query->where(function ($q) use ($term, $normalized, $phonetic) {
                $q->where('name', 'like', "%{$term}%")
                  ->orWhere('location', 'like', "%{$term}%")
                  ->orWhere('country', 'like', "%{$term}%")
                  ->orWhere('description', 'like', "%{$term}%");
                if ($normalized !== '') {
                    $q->orWhereRaw("REPLACE(REPLACE(LOWER(name), \"'\", ''), ' ', '') LIKE ?", ["%{$normalized}%"])
                      ->orWhereRaw("REPLACE(REPLACE(LOWER(location), \"'\", ''), ' ', '') LIKE ?", ["%{$normalized}%"])
                      ->orWhereRaw("REPLACE(REPLACE(REPLACE(LOWER(name), \"'\", ''), ' ', ''), 'o', 'a') LIKE ?", ["%{$phonetic}%"])
                      ->orWhereRaw("REPLACE(REPLACE(LOWER(name), \"'\", ''), ' ', '') LIKE ?", ['%' . str_replace('o', 'a', $normalized) . '%'])
                      ->orWhereRaw("REPLACE(REPLACE(LOWER(name), \"'\", ''), ' ', '') LIKE ?", ['%' . str_replace('u', 'a', $normalized) . '%']);
                }
            });
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        if ($tier = BudgetTiers::range($request->input('price_range'))) {
            [$tierMin, $tierMax] = $tier;
            $query->where(function ($q) use ($tierMin, $tierMax) {
                if ($tierMax !== null) {
                    $q->where('min_price', '<=', $tierMax)
                      ->where('max_price', '>=', $tierMin);
                } else {
                    $q->where('max_price', '>=', $tierMin);
                }
            });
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

        if ($request->boolean('with_details')) {
            $query->with(['packages', 'hotels', 'transports']);
        }

        $destinations = $query->withCount(['reviews', 'packages', 'hotels', 'transports', 'trips'])
            ->orderByDesc('average_rating')
            ->orderByDesc('id')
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
