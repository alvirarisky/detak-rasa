<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class TelepatiController extends Controller
{
    // Daftar kata pemicu, bisa ditambahin sendiri
    private $triggerWords = [
        'Makanan', 'Hewan', 'Tempat Liburan', 'Film', 'Lagu',
        'Warna', 'Bunga', 'Kendaraan', 'Olahraga', 'Emosi',
        'Hobi', 'Musim', 'Planet', 'Alat Tulis', 'Penyakit'
    ];

    public function getTriggerWord()
    {
        // Ambil kata acak dari array
        $word = $this->triggerWords[array_rand($this->triggerWords)];

        return response()->json(['trigger_word' => $word]);
    }
}