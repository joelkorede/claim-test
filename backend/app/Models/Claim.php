<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Claim extends Model
{
    protected $fillable = ['policy_number', 'description', 'amount'];

    public const INITIAL_STATUS = 'submitted';

    // Which status can follow which
    public const TRANSITIONS = [
        self::INITIAL_STATUS => ['under_review'],
        'under_review' => ['approved', 'rejected'],
        'approved'     => ['paid'],
        'rejected'     => [],
        'paid'         => [],
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function history()
    {
        return $this->hasMany(ClaimStatusHistory::class)->orderBy('id');
    }
}
