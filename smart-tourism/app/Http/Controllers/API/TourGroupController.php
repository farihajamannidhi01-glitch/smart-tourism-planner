<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\TourGroup;
use Illuminate\Http\Request;

class TourGroupController extends Controller
{
    public function index(Request $request)
    {
        $query = TourGroup::with(['destination', 'organizer'])
            ->withCount('members');

        if ($request->filled('destination_id')) {
            $query->where('destination_id', $request->destination_id);
        }
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        } else {
            $query->where('status', 'open');
        }

        return response()->json($query->orderBy('departure_date')->paginate(10));
    }

    public function show($id)
    {
        $group = TourGroup::with(['destination','organizer','members'])->findOrFail($id);
        return response()->json($group);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'destination_id'  => 'required|exists:destinations,id',
            'departure_date'  => 'required|date|after_or_equal:today',
            'return_date'     => 'required|date|after:departure_date',
            'max_members'     => 'required|integer|min:2',
            'price_per_person'=> 'required|numeric|min:0',
            'meeting_point'   => 'nullable|string',
        ]);

        $validated['organizer_id']    = $request->user()->id;
        $validated['current_members'] = 1;

        $group = TourGroup::create($validated);
        // Auto-join organizer
        $group->members()->attach($request->user()->id, ['status' => 'approved']);

        return response()->json($group->load(['destination','organizer']), 201);
    }

    public function join(Request $request, $id)
    {
        $group = TourGroup::findOrFail($id);

        if ($group->status !== 'open') {
            return response()->json(['message' => 'Group is not accepting members'], 422);
        }
        if ($group->current_members >= $group->max_members) {
            return response()->json(['message' => 'Group is full'], 422);
        }

        $alreadyMember = $group->members()->where('user_id', $request->user()->id)->exists();
        if ($alreadyMember) {
            return response()->json(['message' => 'Already a member or request pending'], 422);
        }

        $group->members()->attach($request->user()->id, ['status' => 'pending']);
        $group->increment('current_members');

        return response()->json(['message' => 'Join request sent successfully']);
    }

    public function leave(Request $request, $id)
    {
        $group = TourGroup::findOrFail($id);
        $group->members()->detach($request->user()->id);
        $group->decrement('current_members');
        return response()->json(['message' => 'Left the group']);
    }

    public function myGroups(Request $request)
    {
        $groups = TourGroup::with(['destination'])
            ->where('organizer_id', $request->user()->id)
            ->orWhereHas('members', fn($q) => $q->where('user_id', $request->user()->id))
            ->paginate(10);
        return response()->json($groups);
    }

    public function destroy(Request $request, $id)
    {
        $group = TourGroup::where('organizer_id', $request->user()->id)->findOrFail($id);
        $group->delete();
        return response()->json(['message' => 'Group deleted']);
    }
}
