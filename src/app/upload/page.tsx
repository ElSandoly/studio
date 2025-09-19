"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, FileCheck2, List, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast({
        title: "خطأ",
        description: "الرجاء اختيار ملف أولاً.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsUploading(false);

    toast({
      title: "نجاح",
      description: `تم رفع الملف "${file.name}" بنجاح.`,
    });
    setFile(null);
  };

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-10rem)] py-10">
      <Card className="w-full max-w-lg shadow-xl transition-shadow hover:shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full mb-4">
            <UploadCloud className="w-8 h-8" />
          </div>
          <CardTitle className="text-2xl font-bold text-shadow">رفع ملف CSV</CardTitle>
          <CardDescription>
            قم بتحديث مخزونك بشكل جماعي عن طريق رفع ملف CSV.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-center w-full">
            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-background hover:bg-accent transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                {file ? (
                  <>
                    <FileCheck2 className="w-10 h-10 mb-3 text-primary" />
                    <p className="mb-2 text-sm text-foreground">
                      <span className="font-semibold">{file.name}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">لتغيير الملف، قم بسحب ملف جديد أو اضغط هنا.</p>
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground/50" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold text-primary">اضغط للرفع</span> أو اسحب الملف وأفلته
                    </p>
                    <p className="text-xs text-muted-foreground/70">CSV (بحد أقصى 5 ميجابايت)</p>
                  </>
                )}
              </div>
              <Input id="dropzone-file" type="file" className="hidden" accept=".csv" onChange={handleFileChange} />
            </label>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  <List className="h-4 w-4" />
                  <span>تعليمات تنسيق ملف CSV</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="prose prose-sm text-muted-foreground p-4 bg-secondary/30 rounded-md">
                  <p>يجب أن يحتوي ملف CSV على الأعمدة التالية بالترتيب:</p>
                  <ol className="list-decimal list-inside space-y-2 mt-2 font-mono text-sm">
                    <li>type <span className="text-muted-foreground/80 font-sans">(نص)</span></li>
                    <li>name <span className="text-muted-foreground/80 font-sans">(نص)</span></li>
                    <li>brand <span className="text-muted-foreground/80 font-sans">(نص)</span></li>
                    <li>origin <span className="text-muted-foreground/80 font-sans">(نص)</span></li>
                    <li>price <span className="text-muted-foreground/80 font-sans">(رقم)</span></li>
                    <li>quantity <span className="text-muted-foreground/80 font-sans">(رقم)</span></li>
                  </ol>
                  <p className="mt-4 text-xs font-sans">
                    <strong>ملاحظة:</strong> يجب أن يكون السطر الأول من الملف هو سطر الرأس الذي يحتوي على أسماء الأعمدة هذه باللغة الإنجليزية.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Button onClick={handleUpload} disabled={!file || isUploading} className="w-full text-lg py-6 rounded-full shadow-lg hover:shadow-primary/30">
            {isUploading ? "جاري الرفع..." : "رفع وتحديث المخزون"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
