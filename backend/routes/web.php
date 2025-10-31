<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log; 


Route::get('/', function () {
    return ['Laravel' => app()->version()];
});

require __DIR__.'/auth.php';
require __DIR__.'/sanctum.php';

// --- TAMBAHKAN RUTE DEBUG INI ---
Route::post('/debug-login', function (Request $request) {
        Log::info('Route debug-login berhasil dipanggil!'); // <-- Tambahkan ini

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
});