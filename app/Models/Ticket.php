<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    protected $fillable = ['user_id', 'event_id', 'ticket_code', 'is_used'];

    // العلاقة: التذكرة تنتمي لفعالية
    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    // العلاقة: التذكرة تنتمي لمستخدم
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
