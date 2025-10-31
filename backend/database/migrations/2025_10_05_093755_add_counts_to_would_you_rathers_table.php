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
        Schema::table('would_you_rathers', function (Blueprint $table) {
            $table->integer('choice_a_count')->default(0);
            $table->integer('choice_b_count')->default(0);
        });
    }


    /**
     * Reverse the migrations.
     */

    public function down(): void
    {
        Schema::table('would_you_rathers', function (Blueprint $table) {
            $table->dropColumn(['choice_a_count', 'choice_b_count']);
        });
    }
};
