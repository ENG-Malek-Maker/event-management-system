<?php

namespace App\Http\Controllers;

use App\Models\Event; // استدعاء موديل الفعالية
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class EventController extends Controller
{
    /**
     * دالة لتخزين فعالية جديدة في قاعدة البيانات
     */
    public function store(Request $request)
    {
        // 1. التحقق من صحة البيانات المدخلة
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required',
            'location' => 'required',
            'event_date' => 'required|date',
            'price' => 'required|numeric|min:0',
            'total_seats' => 'required|integer|min:1',
        ]);

        // 2. حفظ البيانات في جدول الـ events
        // نستخدم علاقة المستخدم لضمان ربط الفعالية بالشخص المسجل حالياً
        Auth::user()->events()->create([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'location' => $validated['location'],
            'event_date' => $validated['event_date'],
            'price' => $validated['price'],
            'total_seats' => $validated['total_seats'],
            'available_seats' => $validated['total_seats'], // في البداية كل المقاعد متاحة
        ]);

        // 3. إعادة المستخدم مع رسالة نجاح
        return redirect()->back()->with('success', 'تم إنشاء الفعالية بنجاح!');
    }
}
