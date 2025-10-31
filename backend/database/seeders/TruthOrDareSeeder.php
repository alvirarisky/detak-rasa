<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TruthOrDareSeeder extends Seeder
{
    public function run(): void
    {
        $cards = [
            // Level Santai
            ['type' => 'truth', 'level' => 'santai', 'text' => 'Apa hal paling memalukan yang pernah kamu lakukan di depan banyak orang?'],
            ['type' => 'dare', 'level' => 'santai', 'text' => 'Menari selama 30 detik tanpa musik.'],
            ['type' => 'truth', 'level' => 'santai', 'text' => 'Apa makanan aneh yang pernah kamu coba dan sukai?'],
            ['type' => 'dare', 'level' => 'santai', 'text' => 'Bicara dengan aksen asing selama 3 menit.'],

            // Level Romantis
            ['type' => 'truth', 'level' => 'romantis', 'text' => 'Apa hal kecil dariku yang selalu bikin kamu tersenyum?'],
            ['type' => 'dare', 'level' => 'romantis', 'text' => 'Berikan pijatan lembut di bahu selama 1 menit.'],
            ['type' => 'truth', 'level' => 'romantis', 'text' => 'Jelaskan dalam 3 kata kenapa kamu mencintaiku.'],
            ['type' => 'dare', 'level' => 'romantis', 'text' => 'Whisper satu hal yang kamu pengen kita lakukan bareng-bareng di telingaku.'],

            // Level Wild
            ['type' => 'truth', 'level' => 'wild', 'text' => 'Apa fantasi terliar yang pernah kamu pikirkan tentang kita?'],
            ['type' => 'dare', 'level' => 'wild', 'text' => 'Coba ciuman di bagian tubuhku yang belum pernah kamu cium sebelumnya.'],
            ['type' => 'truth', 'level' => 'wild', 'text' => 'Apa pakaianku yang paling bikin kamu "tergoda"?'],
            ['type' => 'dare', 'level' => 'wild', 'text' => 'Kirim pesan nakal ke kontak yang sudah kamu tentukan (aku).'],
        ];

        DB::table('truth_or_dares')->insert($cards);
    }
}