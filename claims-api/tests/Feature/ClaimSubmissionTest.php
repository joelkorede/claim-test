<?php

namespace Tests\Feature;

use App\Models\Claim;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ClaimSubmissionTest extends TestCase
{
    use RefreshDatabase;

    public function test_submitting_a_claim_records_its_initial_status_history(): void
    {
        $user = User::create([
            'name' => 'Test Customer',
            'email' => 'test-customer@example.com',
            'password' => 'password',
        ]);
        $user->role = 'customer';
        $user->save();

        Sanctum::actingAs($user);

        $response = $this->postJson('/api/claims', [
            'policy_number' => 'TRV-1001',
            'description' => 'Trip cancellation',
            'amount' => 125,
        ]);

        $response->assertCreated()
            ->assertJsonPath('status', Claim::INITIAL_STATUS);
        $claimId = $response->json('id');

        $this->assertDatabaseHas('claims', [
            'user_id' => $user->id,
            'status' => Claim::INITIAL_STATUS,
        ]);
        $this->assertDatabaseHas('claim_status_histories', [
            'claim_id' => $claimId,
            'user_id' => $user->id,
            'status' => Claim::INITIAL_STATUS,
        ]);
    }
}
