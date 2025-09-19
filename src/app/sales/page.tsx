
"use client";

import { useState, useMemo } from 'react';
import { salesData } from '@/lib/data';
import { carPartsData } from '@/lib/data';
import type { Sale, CarPart } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>(salesData);
  const [parts, setParts] = useState<CarPart[]>(carPartsData);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSales = useMemo(() => {
    return sales.filter(sale =>
      sale.partName.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [sales, searchTerm]);

  const totalRevenue = useMemo(() => {
    return filteredSales.reduce((acc, sale) => acc + sale.totalPrice, 0);
  }, [filteredSales]);

  const totalItemsSold = useMemo(() => {
    return filteredSales.reduce((acc, sale) => acc + sale.quantity, 0);
  }, [filteredSales]);

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-shadow">سجل المبيعات</h1>
        <div className="relative w-full md:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="ابحث في المبيعات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-full bg-muted pl-10 md:w-64 lg:w-80"
            dir="rtl"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card className="shadow-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الإيرادات</CardTitle>
            <span className="text-muted-foreground">💰</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalRevenue.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}
            </div>
            <p className="text-xs text-muted-foreground">من {filteredSales.length} عملية بيع</p>
          </CardContent>
        </Card>
        <Card className="shadow-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي القطع المباعة</CardTitle>
            <span className="text-muted-foreground">📦</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalItemsSold}</div>
            <p className="text-xs text-muted-foreground">في جميع المبيعات التي تم تصفيتها</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>اسم القطعة</TableHead>
              <TableHead className="hidden sm:table-cell">الكمية</TableHead>
              <TableHead className="hidden md:table-cell">سعر الوحدة</TableHead>
              <TableHead>الإجمالي</TableHead>
              <TableHead>تاريخ البيع</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSales.map((sale) => (
              <TableRow key={sale.id}>
                <TableCell className="font-medium">{sale.partName}</TableCell>
                <TableCell className="hidden sm:table-cell">
                    <Badge variant="secondary">{sale.quantity}</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{sale.pricePerUnit.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                <TableCell className="font-semibold">{sale.totalPrice.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                <TableCell>{format(sale.date, "d MMMM yyyy '،' h:mm a", { locale: ar })}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
         {filteredSales.length === 0 && (
            <div className="text-center py-10">
              <p className="text-muted-foreground">
                {searchTerm ? "لم يتم العثور على مبيعات مطابقة." : "لا توجد سجلات مبيعات حتى الآن."}
              </p>
            </div>
          )}
      </Card>
    </div>
  );
}
