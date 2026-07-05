'use client';

import { useState } from 'react';

interface Order {
  id: string;
  customer: string;
  email: string;
  total: number;
  status: 'معلق' | 'قيد المعالجة' | 'مكتمل' | 'ملغي';
  date: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      customer: 'أحمد محمد',
      email: 'ahmed@example.com',
      total: 299.99,
      status: 'قيد المعالجة',
      date: '2024-01-15',
    },
    {
      id: '2',
      customer: 'فاطمة علي',
      email: 'fatima@example.com',
      total: 149.99,
      status: 'مكتمل',
      date: '2024-01-14',
    },
    {
      id: '3',
      customer: 'محمود سالم',
      email: 'mahmoud@example.com',
      total: 599.99,
      status: 'معلق',
      date: '2024-01-13',
    },
  ]);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'معلق':
        return 'bg-yellow-100 text-yellow-800';
      case 'قيد المعالجة':
        return 'bg-blue-100 text-blue-800';
      case 'مكتمل':
        return 'bg-green-100 text-green-800';
      case 'ملغي':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">الطلبات</h1>
        <p className="text-gray-600 mt-2">إدارة جميع الطلبات</p>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">رقم الطلب</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">اسم العميل</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">البريد الإلكتروني</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">المبلغ</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">الحالة</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">التاريخ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 text-sm text-gray-900">#{order.id}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{order.customer}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{order.email}</td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">${order.total}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
