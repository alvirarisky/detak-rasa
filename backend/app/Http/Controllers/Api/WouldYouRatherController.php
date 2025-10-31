<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\WouldYouRatherQuestion; // <-- Pastikan use statement ini ada
use Illuminate\Http\Request;

class WouldYouRatherController extends Controller
{
    /**
     * Mengambil satu pertanyaan acak dari database.
     */
    public function getRandomQuestion()
    {
        // Ambil satu pertanyaan secara acak dari database
        // Jika tidak ada, akan otomatis error 404 Not Found
        $question = WouldYouRatherQuestion::inRandomOrder()->firstOrFail();

        return response()->json($question);
    }

    /**
     * (Fungsi ini belum kita pakai, tapi siapkan saja)
     * Menyimpan pilihan user.
     */
    public function store(Request $request)
    {
        // Logika untuk menyimpan pilihan user bisa ditambahkan di sini nanti
        return response()->json(['message' => 'Choice saved successfully'], 200);
    }
}