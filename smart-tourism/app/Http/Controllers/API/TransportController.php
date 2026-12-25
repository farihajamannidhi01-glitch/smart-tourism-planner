<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Transport;
use Illuminate\Http\Request;

class TransportController extends Controller
{
    public function index(Request $request)
    {
        $query = Transport::with('destination')->where('is_active', true);
        if ($request->filled('destination_id')) {
            $query->where('destination_id', $request->destination_id);
        }
        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }
        return response()->json($query->orderByDesc('id')->paginate($request->get('per_page', 12)));
    }

    public function show($id)
    {
        return response()->json(Transport::with('destination')->findOrFail($id));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'provider_name'  => 'required|string|max:255',
            'type'           => 'required|in:flight,bus,train,car,ferry,other',
            'destination_id' => 'required|exists:destinations,id',
            'from_location'  => 'required|string|max:255',
            'price'          => 'required|numeric|min:0',
            'duration_hours' => 'nullable|integer',
            'schedule'       => 'nullable|array',
            'contact'        => 'nullable|string',
        ]);
        return response()->json(Transport::create($validated), 201);
    }

    public function update(Request $request, $id)
    {
        $transport = Transport::findOrFail($id);
        $validated = $request->validate([
            'provider_name'  => 'sometimes|string|max:255',
            'type'           => 'sometimes|in:flight,bus,train,car,ferry,other',
            'destination_id' => 'sometimes|exists:destinations,id',
            'from_location'  => 'sometimes|string|max:255',
            'price'          => 'sometimes|numeric|min:0',
            'duration_hours' => 'nullable|integer|min:1',
            'schedule'       => 'nullable|array',
            'contact'        => 'nullable|string',
            'is_active'      => 'boolean',
        ]);
        $transport->update($validated);
        return response()->json($transport->load('destination'));
    }

    public function destroy($id)
    {
        Transport::findOrFail($id)->delete();
        return response()->json(['message' => 'Transport deleted']);
    }
}
