<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WouldYouRatherQuestion extends Model
{
    use HasFactory; // <-- Sebaiknya baris ini tetap ada

    protected $fillable = [
        'question',
         'consequence',
        'choice_a_count',
        'choice_b_count',
    ];
}