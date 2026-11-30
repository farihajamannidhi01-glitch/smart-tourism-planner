<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $query = Booking::with(['package.destination', 'hotel', 'transport', 'trip']);

        if ($user->isAdmin()) {
            $query->with('user');
        } else {
            $query->where('user_id', $user->id);
        }

        return response()->json($query->orderByDesc('created_at')->paginate(10));
    }

    public function show(Request $request, $id)
    {
        $user    = $request->user();
        $booking = Booking::with(['package.destination', 'hotel', 'transport', 'trip', 'user'])->findOrFail($id);

        if (!$user->isAdmin() && $booking->user_id !== $user->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        return response()->json($booking);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'package_id'       => 'nullable|exists:travel_packages,id',
            'hotel_id'         => 'nullable|exists:hotels,id',
            'transport_id'     => 'nullable|exists:transports,id',
            'trip_id'          => 'nullable|exists:trips,id',
            'total_price'      => 'required|numeric|min:0',
            'travelers_count'  => 'required|integer|min:1',
            'check_in_date'    => 'nullable|date',
            'check_out_date'   => 'nullable|date|after:check_in_date',
            'special_requests' => 'nullable|string',
        ]);

        $validated['user_id'] = $request->user()->id;
        $booking = Booking::create($validated);

        // Increment package booking count
        if ($validated['package_id']) {
            \App\Models\TravelPackage::find($validated['package_id'])
                ->increment('current_bookings', $validated['travelers_count']);
        }

        return response()->json($booking->load(['package.destination', 'hotel', 'transport']), 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $booking = Booking::findOrFail($id);
        $validated = $request->validate([
            'status'         => 'sometimes|in:pending,confirmed,completed,cancelled',
            'payment_status' => 'sometimes|in:unpaid,paid,refunded',
        ]);
        $booking->update($validated);
        return response()->json($booking);
    }

    public function destroy(Request $request, $id)
    {
        $booking = Booking::where('user_id', $request->user()->id)->findOrFail($id);
        $booking->update(['status' => 'cancelled']);
        return response()->json(['message' => 'Booking cancelled']);
    }
}
