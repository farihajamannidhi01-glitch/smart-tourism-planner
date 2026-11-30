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
        return response()->json($query->paginate(12));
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
        $transport->update($request->all());
        return response()->json($transport);
    }

    public function destroy($id)
    {
        Transport::findOrFail($id)->delete();
        return response()->json(['message' => 'Transport deleted']);
    }
}
