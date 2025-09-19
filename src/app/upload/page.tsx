"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, FileCheck2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
    <div className="container flex items-center justify-center min-h-[calc(100vh-10rem)]">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-shadow">رفع ملف CSV</CardTitle>
          <CardDescription>
            قم بتحديث مخزونك بشكل جماعي عن طريق رفع ملف CSV.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-center w-full">
            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-accent transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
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
                    <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">اضغط للرفع</span> أو اسحب الملف وأفلته
                    </p>
                    <p className="text-xs text-muted-foreground">CSV (بحد أقصى 5 ميجابايت)</p>
                  </>
                )}
              </div>
              <Input id="dropzone-file" type="file" className="hidden" accept=".csv" onChange={handleFileChange} />
            </label>
          </div>
          <Button onClick={handleUpload} disabled={!file || isUploading} className="w-full">
            {isUploading ? "جاري الرفع..." : "رفع الملف"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
