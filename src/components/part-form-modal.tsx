"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import type { CarPart } from "@/lib/types";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  type: z.string().min(2, { message: "يجب أن يكون النوع حرفين على الأقل." }),
  name: z.string().min(2, { message: "يجب أن يكون الاسم حرفين على الأقل." }),
  brand: z.string().min(2, { message: "يجب أن تكون الماركة حرفين على الأقل." }),
  origin: z.string().min(2, { message: "يجب أن يكون بلد المنشأ حرفين على الأقل." }),
  price: z.coerce.number().positive({ message: "يجب أن يكون السعر رقمًا موجبًا." }),
  quantity: z.coerce.number().int().nonnegative({ message: "يجب أن تكون الكمية رقمًا صحيحًا غير سالب." }),
});

type PartFormValues = z.infer<typeof formSchema>;

interface PartFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: PartFormValues, id?: number) => void;
  part: CarPart | null;
}

export function PartFormModal({ isOpen, onClose, onSave, part }: PartFormModalProps) {
  const form = useForm<PartFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: "",
      name: "",
      brand: "",
      origin: "",
      price: 0,
      quantity: 0,
    },
  });

  useEffect(() => {
    if (part) {
      form.reset(part);
    } else {
      form.reset({
        type: "",
        name: "",
        brand: "",
        origin: "",
        price: 0,
        quantity: 0,
      });
    }
  }, [part, form, isOpen]);

  const onSubmit = (data: PartFormValues) => {
    onSave(data, part?.id);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{part ? "تعديل قطعة" : "إضافة قطعة جديدة"}</DialogTitle>
          <DialogDescription>
            {part ? "قم بتحديث تفاصيل قطعة الغيار هنا." : "أدخل تفاصيل قطعة الغيار الجديدة."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>النوع</FormLabel>
                  <FormControl>
                    <Input placeholder="فلتر" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم القطعة</FormLabel>
                  <FormControl>
                    <Input placeholder="فلتر زيت" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="brand"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الماركة</FormLabel>
                  <FormControl>
                    <Input placeholder="بوش" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="origin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>بلد المنشأ</FormLabel>
                  <FormControl>
                    <Input placeholder="ألمانيا" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>السعر</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الكمية</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="15" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <Button type="submit"> {part ? "حفظ التغييرات" : "إضافة"}</Button>
              <Button type="button" variant="outline" onClick={onClose}>
                إلغاء
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
