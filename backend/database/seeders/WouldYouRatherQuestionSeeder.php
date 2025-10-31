<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\WouldYouRatherQuestion;

class WouldYouRatherQuestionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    // database/seeders/WouldYouRatherQuestionSeeder.php
    public function run(): void
    {
        WouldYouRatherQuestion::create([
            'question' => 'Punya kemampuan terbang atau menghilang',
            'consequence' => 'TAPI, kamu hanya bisa menggunakan kekuatan itu saat tidak ada orang lain yang melihat.'
        ]);
        WouldYouRatherQuestion::create([
            'question' => 'Liburan mewah 3 hari atau backpacking 2 minggu',
            'consequence' => 'TAPI, kamu harus pergi bersama mertuamu.'
        ]);
        WouldYouRatherQuestion::create([
            'question' => 'Hanya bisa makan manis atau hanya bisa makan asin',
            'consequence' => 'TAPI, kamu tidak boleh minum air putih, hanya soda atau kopi.'
        ]);
        WouldYouRatherQuestion::create([
            'question' => 'Bisa berbicara dengan hewan atau menguasai semua bahasa manusia',
            'consequence' => 'TAPI, kamu akan lupa cara berbicara dalam bahasa ibumu.'
        ]);
    }
};
