export const dynamic = 'force-dynamic';
export const revalidate = 0;
import MealsSection from './components/MealsSection';

export default function NutritionPage() {
  return (
    <main className="text-white">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Odżywianie</h1>
      </div>
      <MealsSection />
    </main>
  );
}


