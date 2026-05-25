export default function MobileRepairDashboard() {
  const stats = [
    { titleAr: 'إجمالي الطلبات', titleEn: 'Total Orders', value: 125 },
    { titleAr: 'قيد الصيانة', titleEn: 'In Repair', value: 18 },
    { titleAr: 'تم التسليم', titleEn: 'Delivered', value: 96 },
    { titleAr: 'الإيرادات', titleEn: 'Revenue', value: 'SAR 24,500' },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h1 className="text-3xl font-bold">نظام صيانة الجوالات</h1>
          <p className="text-slate-500 mt-2">Mobile Repair Dashboard</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((item, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-md p-5">
              <div className="text-slate-500 text-sm">{item.titleAr}</div>
              <div className="text-slate-400 text-xs">{item.titleEn}</div>
              <div className="text-3xl font-bold mt-4">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
