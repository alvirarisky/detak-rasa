<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class WouldYouRatherSeeder extends Seeder
{
    // backend/database/seeders/WouldYouRatherSeeder.php
    public function run(): void
    {
        $questions = [
            'Bangun tidur dengan suara aku setiap hari atau aku yang bangunin kamu dengan ciuman?',
            'Punya remote control TV yang cuma bisa buat channel olahraga atau cuma bisa buat drama Korea?',
            'Makan makanan favoritmu bersama aku, atau makan makanan favoritku sendirian?',
            'Boleh jadiin pacarmu "selingkuhan" di game online atau jadi asisten pribadi selama seminggu?',
            'Dengerin aku nyanyi off-key sepanjang jalan atau aku yang dengerin kamu nyanyi off-key?',
            'Kita punya anak pertama perempuan atau laki-laki?',
            'Hidup di pinggir pantai yang tenang atau di tengah kota yang nggak pernah tidur?',
            'Bisa tau semua isi pikiran aku atau aku yang tau semua isi pikiran kamu?',
            'Kita putus karena jarak atau karena selingkuh?',
            'Nikah tahun depan atau 5 tahun lagi?',
        ];

        foreach ($questions as $q) {
            DB::table('would_you_rathers')->insert(['question' => $q]);
        }
    }
}
