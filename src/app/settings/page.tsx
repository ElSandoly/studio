import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="container max-w-2xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 text-shadow">الإعدادات</h1>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>المظهر</CardTitle>
          <CardDescription>
            قم بتخصيص مظهر التطبيق. سيتم حفظ اختيارك تلقائيًا لجهازك.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="font-medium">الوضع (فاتح/داكن)</span>
            <ThemeToggle />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
