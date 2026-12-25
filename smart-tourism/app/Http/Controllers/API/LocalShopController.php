<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\LocalShop;
use Illuminate\Http\Request;

class LocalShopController extends Controller
{
    public function index(Request $request)
    {
        $query = LocalShop::with('destination')->where('is_active', true);

        if ($request->filled('destination_id')) {
            $query->where('destination_id', $request->destination_id);
        }
        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }
        if ($request->filled('q')) {
            $query->where('name', 'like', "%{$request->q}%");
        }

        return response()->json($query->orderByDesc('id')->paginate($request->get('per_page', 15)));
    }

    public function show($id)
    {
        return response()->json(LocalShop::with('destination')->findOrFail($id));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'type'           => 'required|in:restaurant,shop,cafe,market,souvenir,pharmacy,other',
            'destination_id' => 'required|exists:destinations,id',
            'address'        => 'required|string',
            'map_link'       => 'nullable|url',
            'latitude'       => 'nullable|numeric',
            'longitude'      => 'nullable|numeric',
            'phone'          => 'nullable|string',
            'email'          => 'nullable|email',
            'opening_hours'  => 'nullable|array',
            'description'    => 'nullable|string',
            'image'          => 'nullable|string',
            'average_spend'  => 'nullable|numeric|min:0',
        ]);
        return response()->json(LocalShop::create($validated), 201);
    }

    public function update(Request $request, $id)
    {
        $shop = LocalShop::findOrFail($id);
        $validated = $request->validate([
            'name'           => 'sometimes|string|max:255',
            'type'           => 'sometimes|in:restaurant,shop,cafe,market,souvenir,pharmacy,other',
            'destination_id' => 'sometimes|exists:destinations,id',
            'address'        => 'sometimes|string',
            'map_link'       => 'nullable|url',
            'phone'          => 'nullable|string',
            'email'          => 'nullable|email',
            'description'    => 'nullable|string',
            'image'          => 'nullable|string',
            'average_spend'  => 'nullable|numeric|min:0',
            'is_active'      => 'boolean',
        ]);
        $shop->update($validated);
        return response()->json($shop->load('destination'));
    }

    public function destroy($id)
    {
        LocalShop::findOrFail($id)->delete();
        return response()->json(['message' => 'Shop deleted']);
    }
}
