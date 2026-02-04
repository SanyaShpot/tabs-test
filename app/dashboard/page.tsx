import { TabsContainer } from '@/components/tabs';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <TabsContainer />
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">Загальна статистика</h3>
              <p className="text-blue-600">Активних користувачів: 1,234</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-2">Доходи</h3>
              <p className="text-green-600">За місяць: ₴125,000</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-800 mb-2">Замовлення</h3>
              <p className="text-purple-600">Сьогодні: 45</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}