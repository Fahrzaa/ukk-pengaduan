<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pengaduan', function (Blueprint $table) {
            // Ubah tipe data kolom nomor menjadi string
            $table->string('nomor', 20)->change();

            // Kalau NIS juga masih error, ubah sekalian
            $table->string('nis', 20)->change();
        });
    }

    public function down(): void
    {
        Schema::table('pengaduan', function (Blueprint $table) {
            $table->integer('nomor')->change();
        });
    }
};
