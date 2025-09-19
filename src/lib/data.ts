import type { CarPart, Sale } from './types';

export const carPartsData: CarPart[] = [
  { id: 1, type: 'فلتر', name: 'فلتر زيت المحرك', brand: 'بوش', origin: 'ألمانيا', price: 50, quantity: 15 },
  { id: 2, type: 'فرامل', name: 'وسادات فرامل أمامية', brand: 'بريمبو', origin: 'إيطاليا', price: 250, quantity: 8 },
  { id: 3, type: 'كهرباء', name: 'شمعة إشعال', brand: 'NGK', origin: 'اليابان', price: 30, quantity: 4 },
  { id: 4, type: 'كهرباء', name: 'بطارية سيارة', brand: 'فارتا', origin: 'ألمانيا', price: 400, quantity: 5 },
  { id: 5, type: 'تعليق', name: 'ممتص صدمات خلفي', brand: 'مونرو', origin: 'الولايات المتحدة', price: 350, quantity: 12 },
  { id: 6, type: 'فلتر', name: 'فلتر هواء', brand: 'مان-فلتر', origin: 'ألمانيا', price: 70, quantity: 25 },
  { id: 7, type: 'تبريد', name: 'مضخة ماء', brand: 'SKF', origin: 'السويد', price: 300, quantity: 1 },
  { id: 8, type: 'محرك', name: 'سير المحرك', brand: 'كونتيننتال', origin: 'ألمانيا', price: 120, quantity: 18 },
  { id: 9, type: 'إضاءة', name: 'مصباح أمامي هالوجين', brand: 'فيليبس', origin: 'هولندا', price: 40, quantity: 50 },
  { id: 10, type: 'زيوت', name: 'زيت محرك 5W-30', brand: 'موبيل 1', origin: 'الولايات المتحدة', price: 150, quantity: 22 },
];

export const salesData: Sale[] = [
    { id: 1, partId: 3, partName: 'شمعة إشعال', quantity: 2, pricePerUnit: 30, totalPrice: 60, date: new Date('2024-05-20T10:30:00') },
    { id: 2, partId: 7, partName: 'مضخة ماء', quantity: 1, pricePerUnit: 300, totalPrice: 300, date: new Date('2024-05-21T14:00:00') },
];
