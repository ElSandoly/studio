"use client";

import { useState, useMemo, type FC } from "react";
import type { CarPart } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, ArrowUpDown, Edit, Search } from "lucide-react";
import { PartFormModal } from "./part-form-modal";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";

type SortKey = keyof CarPart;

interface PartsClientProps {
  initialParts: CarPart[];
}

const PartsClient: FC<PartsClientProps> = ({ initialParts }) => {
  const [parts, setParts] = useState<CarPart[]>(initialParts);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: "ascending" | "descending" } | null>({ key: "name", direction: "ascending" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPart, setEditingPart] = useState<CarPart | null>(null);

  const handleAdd = () => {
    setEditingPart(null);
    setIsModalOpen(true);
  };

  const handleEdit = (part: CarPart) => {
    setEditingPart(part);
    setIsModalOpen(true);
  };

  const handleSave = (partData: Omit<CarPart, "id">, id?: number) => {
    if (id) {
      setParts(parts.map((p) => (p.id === id ? { ...partData, id } : p)));
    } else {
      const newId = Math.max(...parts.map((p) => p.id)) + 1;
      setParts([...parts, { ...partData, id: newId }]);
    }
    setIsModalOpen(false);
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-shadow">قائمة قطع الغيار</h1>
        <div className="flex w-full md:w-auto items-center gap-2">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="ابحث عن قطعة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full bg-muted pl-10 md:w-64 lg:w-80"
              dir="rtl"
            />
          </div>
          <Button onClick={handleAdd} className="rounded-full shadow-lg">
            <PlusCircle className="ml-2 h-4 w-4" />
            إضافة قطعة
          </Button>
        </div>
      </div>

      {/* Desktop Table View */}
      <Card className="hidden md:block shadow-lg">
        <Table>
          <TableHeader>
            <TableRow>
              {headers.map((header) => (
                <TableHead key={header.key}>
                  <Button variant="ghost" onClick={() => requestSort(header.key)}>
                    {header.label}
                    <ArrowUpDown className="mr-2 h-4 w-4" />
                  </Button>
                </TableHead>
              ))}
              <TableHead>تعديل</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedParts.map((part) => (
              <TableRow key={part.id} className={cn(part.quantity <= 2 && "bg-destructive/10")}>
                <TableCell>{part.type}</TableCell>
                <TableCell>{part.name}</TableCell>
                <TableCell>{part.brand}</TableCell>
                <TableCell>{part.origin}</TableCell>
                <TableCell>{part.price.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                <TableCell>
                  <Badge variant={part.quantity <= 2 ? 'destructive' : 'secondary'}>{part.quantity}</Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(part)}>
                    <Edit className="h-4 w-4" />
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
          <Card key={part.id} className={cn("shadow-lg", part.quantity <= 2 && "border-destructive")}>
            <CardHeader>
              <CardTitle className="flex justify-between items-start">
                {part.name}
                <Badge variant={part.quantity <= 2 ? 'destructive' : 'secondary'}>{part.quantity} <span className="hidden sm:inline ms-1">متوفر</span></Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2 text-sm">
                <p><span className="font-semibold text-muted-foreground">النوع:</span> {part.type}</p>
                <p><span className="font-semibold text-muted-foreground">الماركة:</span> {part.brand}</p>
                <p><span className="font-semibold text-muted-foreground">المنشأ:</span> {part.origin}</p>
                <p><span className="font-semibold text-muted-foreground">السعر:</span> {part.price.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" onClick={() => handleEdit(part)}>
                <Edit className="ml-2 h-4 w-4" /> تعديل
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

       {filteredAndSortedParts.length === 0 && (
         <div className="text-center py-10">
           <p className="text-muted-foreground">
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
    </div>
  );
};

export default PartsClient;
