<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Memory;
use Illuminate\Http\Request;

class MemoryController extends Controller
{
    // Menyimpan momen baru
    public function store(Request $request)
    {
        $request->validate([
            'game_type' => 'required|string',
            'level' => 'required|string',
            'content' => 'required|string',
        ]);

        $memory = $request->user()->memories()->create($request->all());

        return response()->json($memory, 201);
    }

    // Mengambil semua momen user yang sedang login
    public function index(Request $request)
    {
        $memories = $request->user()->memories()->latest()->get();
        return response()->json($memories);
    }
}