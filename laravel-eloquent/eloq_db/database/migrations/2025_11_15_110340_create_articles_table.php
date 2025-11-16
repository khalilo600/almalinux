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
        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->foreignId(column: 'user_id') ->constrained(table: 'users') ->cascadeOnDelete();
            $table->string(column: 'title')->unique();
            $table->longText(column: 'description');
            $table->text(column: 'excerpt')->nullable();
            $table->boolean(column: 'is_published')->default(value: false);
            $table->integer(column: 'min_to_read')->nullable();
// $table->integer(column: 'reading_time')->nullable();
            // $table->foreignId('author_id')->constrained('users')->onDelete('cascade');
            // $table->string('headline');
            // $table->text('body');
            // $table->foreignId('topic_id')->constrained('categories')->onDelete('set null')->nullable();
            // $table->string('permalink')->unique();
            // $table->integer('read_count')->default(0);
            // $table->string('title');
            // $table->text('content');
            // $table->foreignId('user_id')->index();
            // $table->foreignId('category_id')->index();
            // $table->string('slug')->unique();
            // $table->integer('views')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
