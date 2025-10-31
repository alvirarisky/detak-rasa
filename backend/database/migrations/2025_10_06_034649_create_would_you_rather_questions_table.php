<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('would_you_rather_questions', function (Blueprint $table) {
            $table->id();
            $table->string('question'); // Contoh: "Terbang atau Menghilang"
            $table->unsignedInteger('choice_a_count')->default(0); // Jumlah yg pilih A
            $table->unsignedInteger('choice_b_count')->default(0); // Jumlah yg pilih B
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('would_you_rather_questions');
    }
};
