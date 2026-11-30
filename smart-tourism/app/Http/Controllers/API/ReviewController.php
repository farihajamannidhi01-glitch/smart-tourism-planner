<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Models\Destination;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function index($destinationId)
    {
        $reviews = Review::with('user')
            ->where('destination_id', $destinationId)
            ->where('is_approved', true)
            ->orderByDesc('created_at')
            ->paginate(10);
        return response()->json($reviews);
    }

    public function store(Request $request, $destinationId)
    {
        Destination::findOrFail($destinationId);

        $existing = Review::where('user_id', $request->user()->id)
            ->where('destination_id', $destinationId)->first();
        if ($existing) {
            return response()->json(['message' => 'You have already reviewed this destination'], 422);
        }

        $validated = $request->validate([
            'rating'  => 'required|integer|min:1|max:5',
            'title'   => 'nullable|string|max:255',
            'comment' => 'required|string|max:1000',
        ]);

        $validated['user_id']        = $request->user()->id;
        $validated['destination_id'] = $destinationId;

        $review = Review::create($validated);

        // Update destination average rating
        Destination::findOrFail($destinationId)->updateAverageRating();

        return response()->json($review->load('user'), 201);
    }

    public function update(Request $request, $destinationId, $id)
    {
        $review = Review::where('user_id', $request->user()->id)
            ->where('destination_id', $destinationId)
            ->findOrFail($id);

        $validated = $request->validate([
            'rating'  => 'sometimes|integer|min:1|max:5',
            'title'   => 'nullable|string|max:255',
            'comment' => 'sometimes|string|max:1000',
        ]);

        $review->update($validated);
        Destination::findOrFail($destinationId)->updateAverageRating();

        return response()->json($review->load('user'));
    }

    public function destroy(Request $request, $destinationId, $id)
    {
        $user   = $request->user();
        $review = Review::where('destination_id', $destinationId)->findOrFail($id);

        if (!$user->isAdmin() && $review->user_id !== $user->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $review->delete();
        Destination::findOrFail($destinationId)->updateAverageRating();

        return response()->json(['message' => 'Review deleted']);
    }
}
