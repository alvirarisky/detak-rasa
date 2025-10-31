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
        Schema::table('would_you_rather_questions', function (Blueprint $table) {
            $table->text('consequence')->nullable()->after('question');
        });
    }

    public function down(): void
    {
        Schema::table('would_you_rather_questions', function (Blueprint $table) {
            $table->dropColumn('consequence');
        });
    }
};
