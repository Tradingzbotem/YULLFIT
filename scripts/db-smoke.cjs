// scripts/db-smoke.cjs
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

function startOfDayUTC(d = new Date()) {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, 0, 0, 0));
}

(async () => {
  console.log('--- YullFit DB smoke test ---');

  // 1) Weź pierwszego usera (dla testu wystarczy)
  const user = await prisma.user.findFirst({
    select: { id: true, email: true, name: true },
  });

  if (!user) {
    console.error('Brak użytkownika w tabeli User. Dodaj konto i uruchom ponownie.');
    process.exit(1);
  }
  console.log('Używam użytkownika:', user);

  const today = startOfDayUTC();

  // 2) Wstaw testowy posiłek
  const food = await prisma.foodEntry.create({
    data: {
      userId: user.id,
      date: today,
      name: 'SMOKE_TEST_MEAL',
      calories: 123,
    },
  });
  console.log('Dodano FoodEntry:', food.id, food.name, food.calories);

  // 3) Wstaw testowy log wody
  const water = await prisma.waterLog.create({
    data: {
      userId: user.id,
      date: today,
      ml: 250,
    },
  });
  console.log('Dodano WaterLog:', water.id, water.ml, 'ml');

  // 4) Zlicz dzisiejsze wartości
  const [foodsToday, waterTodayAgg] = await Promise.all([
    prisma.foodEntry.findMany({
      where: { userId: user.id, date: today },
      select: { id: true, name: true, calories: true },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.waterLog.aggregate({
      _sum: { ml: true },
      where: { userId: user.id, date: today },
    }),
  ]);

  const totalCalories = foodsToday.reduce((s, f) => s + (f.calories || 0), 0);
  const totalWaterMl = waterTodayAgg._sum.ml || 0;

  console.log('\n--- PODSUMOWANIE DZIŚ ---');
  console.table(foodsToday);
  console.log('Suma kalorii:', totalCalories);
  console.log('Suma wody [ml]:', totalWaterMl);

  console.log('\nSprawdź w Prisma Studio (FoodEntry, WaterLog) czy wiersze się pojawiły.');
})()
  .catch((e) => {
    console.error('Błąd smoke testu:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
