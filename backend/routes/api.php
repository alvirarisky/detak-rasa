<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthenticatedSessionController; 
use App\Http\Controllers\Api\TruthOrDareController;
use App\Http\Controllers\Api\MemoryController;
use App\Http\Controllers\Api\TelepatiController;
use App\Http\Controllers\Api\WouldYouRatherController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Rute yang bisa diakses publik (tanpa login)
Route::post('/login', [AuthenticatedSessionController::class, 'store']);
Route::post('/register', [App\Http\Controllers\Auth\RegisteredUserController::class, 'store']);

// Rute yang harus login dulu
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Rute Game
    Route::get('/truth-or-dare', [TruthOrDareController::class, 'index']);
    Route::get('/telepati/trigger-word', [TelepatiController::class, 'getTriggerWord']);
    Route::get('/would-you-rather', [WouldYouRatherController::class, 'getRandomQuestion']);
    
    // Rute Aksi
    Route::post('/memories', [MemoryController::class, 'store']);
    Route::post('/would-you-rather/choice', [WouldYouRatherController::class, 'store']);

    // ... semua rute lainnya

Route::post('/debug-login', function (Request $request) {
    $email = $request->email;
    $password = $request->password;

    // 1. Cari user berdasarkan email
    $user = \App\Models\User::where('email', $email)->first();

    if (!$user) {
        return response()->json(['message' => 'User tidak ditemukan.'], 404);
    }

    // 2. Cek password menggunakan Hash check
    if (\Illuminate\Support\Facades\Hash::check($password, $user->password)) {
        return response()->json(['message' => 'Password BENAR!']);
    } else {
        return response()->json(['message' => 'Password SALAH!']);
    }
})->middleware('api'); // Pakai middleware API biar aman
    
});