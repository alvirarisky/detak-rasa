<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    // backend/database/migrations/..._create_would_you_rathers_table.php
    public function up(): void
    {
        Schema::create('would_you_rathers', function (Blueprint $table) {
            $table->id();
            $table->text('question'); // Pertanyaannya, contoh: "Makan mie instan tanpa bumbu atau minum air garam?"
            $table->timestamps();
        });
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('would_you_rathers');
    }
};
