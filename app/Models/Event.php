<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    // السماح بإدخال البيانات لهذه الحقول جماعياً
    protected $fillable = ['user_id', 'title', 'description', 'location', 'event_date', 'price', 'total_seats', 'available_seats'];

    // العلاقة: الفعالية تملك تذاكر كثيرة
    public function tickets()
    {
        return $this->hasMany(Ticket::class);
    }

    // العلاقة: الفعالية تنتمي لمستخدم (المنظم)
    public function organizer()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
