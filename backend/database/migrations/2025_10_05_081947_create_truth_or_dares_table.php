<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    // backend/database/migrations/..._create_truth_or_dares_table.php
    public function up(): void
    {
        Schema::create('truth_or_dares', function (Blueprint $table) {
            $table->id();
            $table->enum('type', ['truth', 'dare']);
            $table->enum('level', ['santai', 'romantis', 'wild']); // Level baru!
            $table->text('text'); // Isi pertanyaan/tantangannya
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('truth_or_dares');
    }
};
