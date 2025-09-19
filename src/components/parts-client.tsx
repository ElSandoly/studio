
"use client";

import { useState, useMemo, type FC } from "react";
import type { CarPart, Sale } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, ArrowUpDown, Edit, Search, ShoppingCart, Minus, Plus } from "lucide-react";
import { PartFormModal } from "./part-form-modal";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { salesData } from "@/lib/data";

type SortKey = keyof CarPart;

interface PartsClientProps {
  initialParts: CarPart[];
}

const PartsClient: FC<PartsClientProps> = ({ initialParts }) => {
  const [parts, setParts] = useState<CarPart[]>(initialParts);
  const [sales, setSales] = useState<Sale[]>(salesData);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: "ascending" | "descending" } | null>({ key: "name", direction: "ascending" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPart, setEditingPart] = useState<CarPart | null>(null);
  const [salePart, setSalePart] = useState<CarPart | null>(null);
  const [saleQuantity, setSaleQuantity] = useState(1);
  const { toast } = useToast();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount).replace('ج.م.', 'ج');
  };

  const handleAdd = () => {
    setEditingPart(null);
    setIsModalOpen(true);
  };

  const handleEdit = (part: CarPart) => {
    setEditingPart(part);
    setIsModalOpen(true);
  };

  const handleSave = (partData: Omit<CarPart, "id">, id?: number) => {
    if (id !== undefined) {
      setParts(parts.map((p) => (p.id === id ? { ...p, ...partData } : p)));
      toast({ title: "نجاح", description: "تم تحديث قطعة الغيار بنجاح." });
    } else {
      const newId = Math.max(0, ...parts.map((p) => p.id)) + 1;
      setParts([...parts, { ...partData, id: newId }]);
      toast({ title: "نجاح", description: "تمت إضافة قطعة غيار جديدة." });
    }
    setIsModalOpen(false);
  };

  const handleOpenSaleDialog = (part: CarPart) => {
    setSalePart(part);
    setSaleQuantity(1);
  };

  const handleConfirmSale = () => {
    if (!salePart) return;

    if (saleQuantity > salePart.quantity) {
      toast({
        title: "خطأ في الكمية",
        description: "الكمية المطلوبة للبيع أكبر من الكمية المتوفرة.",
        variant: "destructive",
      });
      return;
    }

    // Update part quantity
    setParts(parts.map(p => p.id === salePart.id ? { ...p, quantity: p.quantity - saleQuantity } : p));

    // Add to sales record
    const newSale: Sale = {
      id: Math.max(0, ...sales.map(s => s.id)) + 1,
      partId: salePart.id,
      partName: salePart.name,
      quantity: saleQuantity,
      pricePerUnit: salePart.price,
      totalPrice: salePart.price * saleQuantity,
      date: new Date(),
    };
    setSales([...sales, newSale]);

    toast({
      title: "تم البيع بنجاح!",
      description: `تم بيع ${saleQuantity} من ${salePart.name}.`,
    });

    setSalePart(null);
  };


  const requestSort = (key: SortKey) => {
    let direction: "ascending" | "descending" = "ascending";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };
  
  const filteredAndSortedParts = useMemo(() => {
    let sortableItems = [...parts];

    // Fuzzy search logic
    const searchTerms = searchTerm.toLowerCase().split(' ').filter(Boolean);
    if (searchTerms.length > 0) {
      sortableItems = sortableItems.filter(part => {
        const partString = Object.values(part).join(' ').toLowerCase();
        return searchTerms.every(term => partString.includes(term));
      });
    }

    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
        }
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortConfig.direction === 'ascending' ? aValue.localeCompare(bValue, 'ar') : bValue.localeCompare(aValue, 'ar');
        }
        return 0;
      });
    }
    return sortableItems;
  }, [parts, searchTerm, sortConfig]);

  const headers: { key: SortKey; label: string }[] = [
    { key: "type", label: "النوع" },
    { key: "name", label: "اسم القطعة" },
    { key: "brand", label: "الماركة" },
    { key: "origin", label: "بلد المنشأ" },
    { key: "price", label: "السعر" },
    { key: "quantity", label: "الكمية" },
  ];

  const LOW_STOCK_THRESHOLD = 2;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <h1 className="text-4xl font-bold text-shadow">قائمة قطع الغيار</h1>
        <div className="flex w-full md:w-auto items-center gap-2">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="ابحث عن قطعة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full bg-secondary pl-10 md:w-64 lg:w-80 placeholder:text-white dark:placeholder:text-white text-lg"
              dir="rtl"
            />
          </div>
          <Button onClick={handleAdd} className="rounded-full shadow-lg text-lg">
            <PlusCircle className="ml-2 h-4 w-4" />
            إضافة قطعة
          </Button>
        </div>
      </div>

      {/* Desktop Table View */}
      <Card className="hidden md:block shadow-lg transition-shadow hover:shadow-xl">
        <Table>
          <TableHeader>
            <TableRow>
              {headers.map((header) => (
                <TableHead key={header.key}>
                  <Button variant="ghost" onClick={() => requestSort(header.key)} className="text-lg">
                    {header.label}
                    <ArrowUpDown className="mr-2 h-4 w-4" />
                  </Button>
                </TableHead>
              ))}
              <TableHead>إجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedParts.map((part) => (
              <TableRow key={part.id} className={cn(part.quantity <= LOW_STOCK_THRESHOLD && "bg-destructive/10 hover:bg-destructive/20")}>
                <TableCell>{part.type}</TableCell>
                <TableCell>{part.name}</TableCell>
                <TableCell>{part.brand}</TableCell>
                <TableCell>{part.origin}</TableCell>
                <TableCell className="font-semibold text-primary">{formatCurrency(part.price)}</TableCell>
                <TableCell>
                  <Badge variant={part.quantity <= LOW_STOCK_THRESHOLD ? 'destructive' : 'secondary'} className="text-lg">{part.quantity}</Badge>
                </TableCell>
                <TableCell className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(part)} title="تعديل">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleOpenSaleDialog(part)} title="بيع" disabled={part.quantity === 0}>
                    <ShoppingCart className="h-4 w-4 text-primary" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:hidden">
        {filteredAndSortedParts.map((part) => (
          <Card key={part.id} className={cn("shadow-lg flex flex-col transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 focus-within:shadow-card-focus", part.quantity <= LOW_STOCK_THRESHOLD && "border-destructive")}>
            <CardHeader>
              <CardTitle className="flex justify-between items-start text-xl">
                {part.name}
                <Badge variant={part.quantity <= LOW_STOCK_THRESHOLD ? 'destructive' : 'secondary'} className="text-base">{part.quantity} <span className="hidden sm:inline ms-1">متوفر</span></Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2 text-lg flex-grow">
                <p><span className="font-semibold text-muted-foreground">النوع:</span> {part.type}</p>
                <p><span className="font-semibold text-muted-foreground">الماركة:</span> {part.brand}</p>
                <p><span className="font-semibold text-muted-foreground">المنشأ:</span> {part.origin}</p>
                <p className="text-xl font-bold mt-2 text-primary">{formatCurrency(part.price)}</p>
            </CardContent>
            <CardFooter className="flex gap-2 bg-secondary/30 p-2 m-2 rounded-lg">
              <Button variant="ghost" className="w-full text-lg" onClick={() => handleEdit(part)}>
                <Edit className="ml-2 h-4 w-4" /> تعديل
              </Button>
              <Button className="w-full text-lg" onClick={() => handleOpenSaleDialog(part)} disabled={part.quantity === 0}>
                <ShoppingCart className="ml-2 h-4 w-4" /> بيع
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

       {filteredAndSortedParts.length === 0 && (
         <div className="text-center py-10">
           <p className="text-muted-foreground text-lg">
             {searchTerm ? "لم يتم العثور على نتائج. حاول بكلمات بحث مختلفة." : "لا توجد قطع غيار حتى الآن."}
           </p>
         </div>
       )}

      <PartFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        part={editingPart}
      />
      
      <AlertDialog open={!!salePart} onOpenChange={(open) => !open && setSalePart(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>تسجيل عملية بيع</AlertDialogTitle>
            <AlertDialogDescription>
              أدخل الكمية المباعة من "{salePart?.name}". الكمية المتوفرة: {salePart?.quantity}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex items-center justify-center gap-4 py-4">
            <Button size="icon" variant="outline" onClick={() => setSaleQuantity(q => Math.max(1, q - 1))}>
              <Minus className="h-4 w-4" />
            </Button>
            <Input
              type="number"
              className="w-20 text-center text-xl font-bold"
              value={saleQuantity}
              onChange={(e) => setSaleQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              max={salePart?.quantity}
            />
            <Button size="icon" variant="outline" onClick={() => setSaleQuantity(q => Math.min(salePart?.quantity || 1, q + 1))}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="text-center font-bold text-xl text-primary">
            الإجمالي: {formatCurrency((salePart?.price ?? 0) * saleQuantity)}
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmSale}>تأكيد البيع</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
};

export default PartsClient;
