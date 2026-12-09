<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    // 'role' is deliberately not fillable, so a request can never set it
    protected $fillable = ['name', 'email', 'password'];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return ['password' => 'hashed'];
    }

    public function claims()
    {
        return $this->hasMany(Claim::class);
    }

    public function isOfficer(): bool
    {
        return $this->role === 'officer';
    }
}
