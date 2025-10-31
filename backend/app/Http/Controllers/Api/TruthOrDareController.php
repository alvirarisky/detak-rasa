<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TruthOrDare;
use Illuminate\Http\Request;

class TruthOrDareController extends Controller
{
    public function index(Request $request)
    {
        $request->validate([
            'level' => 'required|in:santai,romantis,wild'
        ]);

        $card = TruthOrDare::where('level', $request->level)
                            ->inRandomOrder()
                            ->first();

        if (!$card) {
            return response()->json(['message' => 'Kartu untuk level ini belum tersedia.'], 404);
        }

        return response()->json($card);
    }
}