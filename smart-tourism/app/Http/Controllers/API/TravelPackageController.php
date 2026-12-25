<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\TravelPackage;
use App\Support\BudgetTiers;
use Illuminate\Http\Request;

class TravelPackageController extends Controller
{
    public function index(Request $request)
    {
        $query = TravelPackage::with('destination')->where('is_active', true);

        if ($request->filled('destination_id')) {
            $query->where('destination_id', $request->destination_id);
        }
        if ($request->filled('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }
        if ($request->filled('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }
        if ($tier = BudgetTiers::range($request->input('price_range'))) {
            [$tierMin, $tierMax] = $tier;
            $query->where('price', '>=', $tierMin);
            if ($tierMax !== null) {
                $query->where('price', '<=', $tierMax);
            }
        }
        if ($request->filled('difficulty')) {
            $query->where('difficulty', $request->difficulty);
        }

        return response()->json($query->orderByDesc('id')->paginate($request->get('per_page', 12)));
    }

    public function show($id)
    {
        return response()->json(TravelPackage::with('destination')->findOrFail($id));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'description'    => 'required|string',
            'destination_id' => 'required|exists:destinations,id',
            'price'          => 'required|numeric|min:0',
            'duration_days'  => 'required|integer|min:1',
            'max_capacity'   => 'required|integer|min:1',
            'image'          => 'nullable|string',
            'inclusions'     => 'nullable|array',
            'exclusions'     => 'nullable|array',
            'difficulty'     => 'in:easy,moderate,hard',
        ]);
        return response()->json(TravelPackage::create($validated), 201);
    }

    public function update(Request $request, $id)
    {
        $package   = TravelPackage::findOrFail($id);
        $validated = $request->validate([
            'name'           => 'sometimes|string|max:255',
            'description'    => 'sometimes|string',
            'destination_id' => 'sometimes|exists:destinations,id',
            'price'          => 'sometimes|numeric|min:0',
            'duration_days'  => 'sometimes|integer|min:1',
            'max_capacity'   => 'sometimes|integer|min:1',
            'image'          => 'nullable|string',
            'inclusions'     => 'nullable|array',
            'exclusions'     => 'nullable|array',
            'difficulty'     => 'sometimes|in:easy,moderate,hard',
            'is_active'      => 'boolean',
        ]);
        $package->update($validated);
        return response()->json($package->load('destination'));
    }

    public function destroy($id)
    {
        TravelPackage::findOrFail($id)->delete();
        return response()->json(['message' => 'Package deleted']);
    }
}
