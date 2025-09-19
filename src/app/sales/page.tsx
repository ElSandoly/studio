
"use client";

import { useState, useMemo } from 'react';
import { salesData } from '@/lib/data';
import { carPartsData } from '@/lib/data';
import type { Sale, CarPart } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, TrendingUp, Package, Tag } from 'lucide-react';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>(salesData);
  const [parts, setParts] = useState<CarPart[]>(carPartsData);
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount).replace('ج.م.', 'ج');
  };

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
  
  const totalSales = useMemo(() => {
    return filteredSales.length;
  }, [filteredSales]);


  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <h1 className="text-4xl font-bold text-shadow">سجل المبيعات</h1>
        <div className="relative w-full md:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="ابحث في المبيعات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-full bg-secondary pl-10 md:w-64 lg:w-80 placeholder:text-white dark:placeholder:text-white text-lg"
            dir="rtl"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card className="shadow-md transition-shadow hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">إجمالي الإيرادات</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {formatCurrency(totalRevenue)}
            </div>
            <p className="text-base text-muted-foreground">من {totalSales} عملية بيع</p>
          </CardContent>
        </Card>
        <Card className="shadow-md transition-shadow hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">إجمالي القطع المباعة</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalItemsSold}</div>
            <p className="text-base text-muted-foreground">في جميع المبيعات التي تم تصفيتها</p>
          </CardContent>
        </Card>
        <Card className="shadow-md transition-shadow hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">عدد المبيعات</CardTitle>
            <Tag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalSales}</div>
            <p className="text-base text-muted-foreground">إجمالي عدد المعاملات</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg transition-shadow hover:shadow-xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>اسم القطعة</TableHead>
              <TableHead className="hidden sm:table-cell text-center">الكمية</TableHead>
              <TableHead className="hidden md:table-cell">سعر الوحدة</TableHead>
              <TableHead>الإجمالي</TableHead>
              <TableHead className="text-right">تاريخ البيع</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSales.map((sale) => (
              <TableRow key={sale.id} className="hover:bg-accent/50">
                <TableCell className="font-medium">{sale.partName}</TableCell>
                <TableCell className="hidden sm:table-cell text-center">
                    <Badge variant="secondary" className="text-lg">{sale.quantity}</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{formatCurrency(sale.pricePerUnit)}</TableCell>
                <TableCell className="font-semibold text-primary">{formatCurrency(sale.totalPrice)}</TableCell>
                <TableCell className="text-right text-muted-foreground">{format(sale.date, "d MMMM yyyy, h:mm a", { locale: ar })}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
         {filteredSales.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-2 text-lg">
                {searchTerm ? "لم يتم العثور على مبيعات مطابقة." : "لا توجد سجلات مبيعات حتى الآن."}
              </p>
              <Search className="mx-auto h-10 w-10 text-muted-foreground/50" />
            </div>
          )}
      </Card>
    </div>
  );
}
