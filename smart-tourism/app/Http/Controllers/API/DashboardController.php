<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Destination;
use App\Models\TourGroup;
use App\Models\TravelPackage;
use App\Models\Trip;
use App\Models\User;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    // ── Admin Dashboard ──────────────────────────────────────────────
    public function adminStats()
    {
        $totalUsers        = User::where('role', 'tourist')->count();
        $totalDestinations = Destination::count();
        $totalBookings     = Booking::count();
        $totalRevenue      = Booking::where('payment_status', 'paid')->sum('total_price');
        $totalPackages     = TravelPackage::count();
        $totalGroups       = TourGroup::count();
        $newContacts       = Contact::where('status', 'new')->count();

        $driver = DB::connection()->getDriverName();
        $monthExpr = match ($driver) {
            'pgsql'  => "TO_CHAR(created_at, 'YYYY-MM')",
            'sqlite' => "strftime('%Y-%m', created_at)",
            default  => "DATE_FORMAT(created_at,'%Y-%m')",
        };

        $bookingsByMonth = Booking::selectRaw("{$monthExpr} as month, COUNT(*) as count, SUM(total_price) as revenue")
            ->groupBy('month')
            ->orderBy('month')
            ->limit(12)
            ->get();

        $topDestinations = Destination::withCount('trips')
            ->orderByDesc('trips_count')
            ->limit(5)
            ->get(['id','name','trips_count','average_rating','image']);

        $recentBookings = Booking::with(['user','package.destination'])
            ->orderByDesc('created_at')
            ->limit(10)
            ->get();

        $bookingStatusCounts = Booking::selectRaw('status, COUNT(*) as count')
            ->groupBy('status')->get();

        return response()->json(compact(
            'totalUsers','totalDestinations','totalBookings','totalRevenue',
            'totalPackages','totalGroups','newContacts',
            'bookingsByMonth','topDestinations','recentBookings','bookingStatusCounts'
        ));
    }

    public function allUsers()
    {
        return response()->json(User::orderByDesc('created_at')->paginate(15));
    }

    public function allContacts()
    {
        return response()->json(Contact::orderByDesc('created_at')->paginate(15));
    }

    public function replyContact(Request $request, $id)
    {
        $contact = Contact::findOrFail($id);
        $request->validate(['reply' => 'required|string']);
        $contact->update(['admin_reply' => $request->reply, 'status' => 'replied']);
        return response()->json(['message' => 'Reply saved']);
    }

    // ── Tourist Dashboard ─────────────────────────────────────────────
    public function touristStats(Request $request)
    {
        $user = $request->user();

        $totalTrips      = Trip::where('user_id', $user->id)->count();
        $totalBookings   = Booking::where('user_id', $user->id)->count();
        $totalSpent      = Booking::where('user_id', $user->id)->where('payment_status','paid')->sum('total_price');
        $wishlistCount   = $user->wishlists()->count();
        $groupCount      = TourGroup::whereHas('members', fn($q)=>$q->where('user_id',$user->id))->count();

        $upcomingTrips   = Trip::with('destination')
            ->where('user_id', $user->id)
            ->where('status', 'planned')
            ->where('start_date', '>=', now()->toDateString())
            ->orderBy('start_date')
            ->limit(5)->get();

        $recentBookings  = Booking::with(['package.destination','hotel'])
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->limit(5)->get();

        return response()->json(compact(
            'totalTrips','totalBookings','totalSpent','wishlistCount',
            'groupCount','upcomingTrips','recentBookings'
        ));
    }
}
