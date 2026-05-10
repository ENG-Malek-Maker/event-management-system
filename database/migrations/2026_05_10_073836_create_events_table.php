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
    Schema::create('events', function (Blueprint $table) {
        $table->id(); // مفتاح أساسي تلقائي

        // ربط الفعالية بالمستخدم الذي أنشأها (المنظم)
        $table->foreignId('user_id')->constrained()->onDelete('cascade');

        $table->string('title'); // عنوان الفعالية
        $table->text('description'); // وصف طويل
        $table->string('location'); // مكان الفعالية
        $table->dateTime('event_date'); // تاريخ ووقت الفعالية

        $table->decimal('price', 8, 2)->default(0); // السعر (مثلاً 99.99)
        $table->integer('total_seats'); // إجمالي المقاعد
        $table->integer('available_seats'); // المقاعد المتبقية

        $table->timestamps(); // ينشئ حقلين: created_at و updated_at
    });
}
};
