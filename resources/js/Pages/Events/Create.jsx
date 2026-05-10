import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Create({ auth }) {
    // 1. إعداد النموذج وإدارة الحالة (State)
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        location: '',
        event_date: '',
        price: 0,
        total_seats: 1,
    });

    // 2. دالة إرسال البيانات
    const submit = (e) => {
        e.preventDefault();
        // إرسال البيانات إلى الرابط المعرف في web.php باسم events.store
        post(route('events.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">إنشاء فعالية جديدة</h2>}
        >
            <Head title="إنشاء فعالية" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-8">

                        <form onSubmit={submit}>
                            {/* حقل العنوان */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">عنوان الفعالية</label>
                                <input
                                    type="text"
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                />
                                {errors.title && <div className="text-red-500 text-xs mt-1">{errors.title}</div>}
                            </div>

                            {/* حقل الوصف */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">الوصف</label>
                                <textarea
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    rows="3"
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                ></textarea>
                            </div>

                            {/* حقل الموقع */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">الموقع (المكان)</label>
                                <input
                                    type="text"
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    value={data.location}
                                    onChange={e => setData('location', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* حقل التاريخ */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">التاريخ والوقت</label>
                                    <input
                                        type="datetime-local"
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.event_date}
                                        onChange={e => setData('event_date', e.target.value)}
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">إجمالي المقاعد</label>
                                    <input
                                        type="number"
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.total_seats}
                                        onChange={e => setData('total_seats', e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* حقل السعر */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700">السعر</label>
                                <input
                                    type="number"
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    value={data.price}
                                    onChange={e => setData('price', e.target.value)}
                                />
                            </div>

                            {/* زر الحفظ - تأكد أنه داخل الـ form */}
                            <div className="flex items-center justify-end">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition duration-150 ease-in-out"
                                >
                                    {processing ? 'جاري الحفظ...' : 'حفظ الفعالية الآن'}
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
