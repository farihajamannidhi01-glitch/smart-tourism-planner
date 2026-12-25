<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use Illuminate\Http\Request;

class TripController extends Controller
{
    public function index(Request $request)
    {
        $trips = Trip::with(['destination', 'package'])
            ->where('user_id', $request->user()->id)
            ->orderByDesc('created_at')
            ->paginate(10);
        return response()->json($trips);
    }

    public function show(Request $request, $id)
    {
        $trip = Trip::with(['destination', 'package', 'bookings'])
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);
        return response()->json($trip);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'           => 'required|string|max:255',
            'destination_id'  => 'required|exists:destinations,id',
            'package_id'      => 'nullable|exists:travel_packages,id',
            'start_date'      => 'required|date|after_or_equal:today',
            'end_date'        => 'required|date|after:start_date',
            'total_budget'    => 'required|numeric|min:0',
            'travelers_count' => 'required|integer|min:1',
            'notes'           => 'nullable|string',
        ]);
        $validated['user_id'] = $request->user()->id;
        $trip = Trip::create($validated);
        return response()->json($trip->load(['destination', 'package']), 201);
    }

    public function update(Request $request, $id)
    {
        $trip = Trip::where('user_id', $request->user()->id)->findOrFail($id);
        $validated = $request->validate([
            'title'           => 'sometimes|string|max:255',
            'destination_id'  => 'sometimes|exists:destinations,id',
            'package_id'      => 'nullable|exists:travel_packages,id',
            'start_date'      => 'sometimes|date',
            'end_date'        => 'sometimes|date',
            'total_budget'    => 'sometimes|numeric|min:0',
            'spent_budget'    => 'sometimes|numeric|min:0',
            'travelers_count' => 'sometimes|integer|min:1',
            'status'          => 'sometimes|in:planned,ongoing,completed,cancelled',
            'notes'           => 'nullable|string',
        ]);

        $effectiveStart = $validated['start_date'] ?? $trip->start_date?->format('Y-m-d');
        $effectiveEnd   = $validated['end_date'] ?? $trip->end_date?->format('Y-m-d');
        if ($effectiveStart && $effectiveEnd && $effectiveEnd <= $effectiveStart) {
            return response()->json([
                'message' => 'End date must be after the start date.',
                'errors'  => ['end_date' => ['End date must be after the start date.']],
            ], 422);
        }

        $trip->update($validated);
        return response()->json($trip->load(['destination', 'package']));
    }

    public function destroy(Request $request, $id)
    {
        Trip::where('user_id', $request->user()->id)->findOrFail($id)->delete();
        return response()->json(['message' => 'Trip deleted']);
    }
}
