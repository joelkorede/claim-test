<?php

namespace App\Http\Controllers;

use App\Models\Claim;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ClaimController extends Controller
{
    // Officers see every claim, customers see only their own
    public function index(Request $request)
    {
        $user = $request->user();
        $query = $user->isOfficer() ? Claim::query() : $user->claims();

        return $query->with(['user:id,name', 'history.user:id,name'])->latest('id')->get();
    }

    public function store(Request $request)
    {
        // Starter only: add a policies table and check the user owns the policy
        $data = $request->validate([
            'policy_number' => 'required|string|max:50',
            'description'   => 'required|string|max:2000',
            'amount'        => 'required|numeric|min:1|max:999999999',
        ]);

        $claim = DB::transaction(function () use ($request, $data) {
            $claim = $request->user()->claims()->make($data);
            $claim->status = Claim::INITIAL_STATUS;
            $claim->save();
            $claim->history()->create([
                'user_id' => $request->user()->id,
                'status' => $claim->status,
            ]);

            return $claim;
        });

        return response()->json(
            $claim->load(['user:id,name', 'history.user:id,name']),
            201
        );
    }

    public function updateStatus(Request $request, Claim $claim)
    {
        abort_unless($request->user()->isOfficer(), 403, 'Officers only.');

        $data = $request->validate(['status' => 'required|string']);

        abort_unless(
            in_array($data['status'], Claim::TRANSITIONS[$claim->status] ?? [], true),
            422,
            'That status change is not allowed.'
        );

        return DB::transaction(function () use ($request, $claim, $data) {
            $claim->status = $data['status'];
            $claim->save();
            $claim->history()->create([
                'user_id' => $request->user()->id,
                'status' => $claim->status,
            ]);

            return $claim->load(['user:id,name', 'history.user:id,name']);
        });
    }
}
