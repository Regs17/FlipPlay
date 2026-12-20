<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('media', function (Blueprint $table) {
            $table->decimal('rating', 3, 1)->nullable();
            $table->string('type')->nullable();
            $table->integer('episode')->nullable();
            $table->integer('chapter')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('media', function (Blueprint $table) {
            $table->dropColumn([
                'rating',
                'type',
                'episode',
                'chapter'
            ]);
        });
    }
};
