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
    Schema::create('tickets', function (Blueprint $table) {
        $table->id();

        // الشخص الذي اشترى التذكرة
        $table->foreignId('user_id')->constrained()->onDelete('cascade');

        // الفعالية التابعة لها التذكرة
        $table->foreignId('event_id')->constrained()->onDelete('cascade');

        $table->string('ticket_code')->unique(); // كود فريد للتذكرة (سنستخدمه للـ QR)
        $table->boolean('is_used')->default(false); // هل تم استخدام التذكرة للدخول؟

        $table->timestamps();
    });
}
};
