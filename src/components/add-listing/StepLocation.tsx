'use client';

import React from 'react';
import { useListing } from '@/context/ListingContext';

export default function StepLocation() {
  const { formData, updateFormData } = useListing();

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h2 className="text-lg font-bold text-gray-800 mb-1">المدينة والحي</h2>
        <p className="text-xs text-gray-500">حدد الموقع الجغرافي للمنتج أو الخدمة لتسهيل العثور عليها من المشترين القريبين.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">المدينة <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={formData.city || ''}
            onChange={(e) => updateFormData({ city: e.target.value })}
            placeholder="مثال: بورصة"
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">المنطقة / الحي <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={formData.district || ''}
            onChange={(e) => updateFormData({ district: e.target.value })}
            placeholder="مثال: غورسو"
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
        </div>
      </div>
    </div>
  );
}