import { carPartsData } from '@/lib/data';
import PartsClient from '@/components/parts-client';

export default async function PartsPage() {
  // In a real app, you'd fetch this data from an API or database.
  const initialParts = carPartsData;

  return (
    <div className="container mx-auto py-10">
      <PartsClient initialParts={initialParts} />
    </div>
  );
}
