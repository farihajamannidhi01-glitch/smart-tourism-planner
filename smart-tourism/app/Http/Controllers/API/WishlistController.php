<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Wishlist;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request)
    {
        $items = Wishlist::with('destination')
            ->where('user_id', $request->user()->id)
            ->orderByDesc('created_at')
            ->get();
        return response()->json($items);
    }

    public function toggle(Request $request)
    {
        $request->validate(['destination_id' => 'required|exists:destinations,id']);

        $existing = Wishlist::where('user_id', $request->user()->id)
            ->where('destination_id', $request->destination_id)
            ->first();

        if ($existing) {
            $existing->delete();
            return response()->json(['message' => 'Removed from wishlist', 'wishlisted' => false]);
        }

        Wishlist::create([
            'user_id'        => $request->user()->id,
            'destination_id' => $request->destination_id,
        ]);

        return response()->json(['message' => 'Added to wishlist', 'wishlisted' => true]);
    }

    public function check(Request $request, $destinationId)
    {
        $exists = Wishlist::where('user_id', $request->user()->id)
            ->where('destination_id', $destinationId)
            ->exists();
        return response()->json(['wishlisted' => $exists]);
    }
}
