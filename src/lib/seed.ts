import type { ActivityLog, CategoryId } from '../types';

/**
 * Generates realistic initial activity logs using the 6 categories
 */
export function generateSeedLogs(): ActivityLog[] {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
  const msSinceMidnight = now.getTime() - startOfToday.getTime();

  const lastLunchOffset = Math.min(
    2 * 3600 * 1000 + 18 * 60 * 1000,
    Math.max(20 * 60 * 1000, msSinceMidnight * 0.42)
  );
  const workoutOffset = Math.min(
    3 * 3600 * 1000 + 35 * 60 * 1000,
    Math.max(45 * 60 * 1000, msSinceMidnight * 0.65)
  );
  const breakfastOffset = Math.min(
    5 * 3600 * 1000 + 10 * 60 * 1000,
    Math.max(70 * 60 * 1000, msSinceMidnight * 0.86)
  );

  const logs: ActivityLog[] = [
    {
      id: 'seed-today-breakfast',
      category: 'breakfast',
      title: 'Avocado Toast & Poached Eggs',
      logged_at: new Date(now.getTime() - breakfastOffset).toISOString(),
    },
    {
      id: 'seed-today-workout',
      category: 'workout',
      title: '35m Upper Body & Core',
      logged_at: new Date(now.getTime() - workoutOffset).toISOString(),
    },
    {
      id: 'seed-today-lunch',
      category: 'lunch',
      title: 'Salmon & Avocado Rice Bowl',
      logged_at: new Date(now.getTime() - lastLunchOffset).toISOString(),
    },
  ];

  const year = now.getFullYear();
  const month = now.getMonth();
  const currentDay = now.getDate();

  const sampleDays: Array<{
    offset: number;
    items: Array<{ category: CategoryId; title: string; hour: number; min: number }>;
  }> = [
    {
      offset: 1,
      items: [
        { category: 'breakfast', title: 'Oatmeal & Berries', hour: 8, min: 15 },
        { category: 'lunch', title: 'Chicken Pesto Bowl', hour: 12, min: 45 },
        { category: 'workout', title: '40m Evening Walk & Stretch', hour: 17, min: 30 },
        { category: 'dinner', title: 'Teriyaki Tofu & Rice', hour: 19, min: 20 },
      ],
    },
    {
      offset: 2,
      items: [
        { category: 'brunch', title: 'Brioche French Toast & Matcha', hour: 10, min: 30 },
        { category: 'snack_drink', title: 'Greek Yogurt & Almonds', hour: 15, min: 45 },
        { category: 'dinner', title: 'Grilled Salmon & Asparagus', hour: 19, min: 10 },
      ],
    },
    {
      offset: 4,
      items: [
        { category: 'breakfast', title: 'Scrambled Eggs & Sourdough', hour: 8, min: 10 },
        { category: 'workout', title: '30m Full-Body Dumbbells', hour: 12, min: 0 },
        { category: 'lunch', title: 'Turkey Avocado Wrap', hour: 13, min: 15 },
        { category: 'dinner', title: 'Beef & Broccoli Stir Fry', hour: 19, min: 0 },
      ],
    },
    {
      offset: 6,
      items: [
        { category: 'brunch', title: 'Eggs Benedict & Iced Latte', hour: 10, min: 45 },
        { category: 'snack_drink', title: 'Sparkling Yuzu Water', hour: 15, min: 20 },
      ],
    },
    {
      offset: 9,
      items: [
        { category: 'workout', title: '45m Pilates Flow', hour: 7, min: 30 },
        { category: 'lunch', title: 'Tuna Onigiri & Miso Soup', hour: 12, min: 30 },
        { category: 'dinner', title: 'Herb Chicken & Roasted Veggies', hour: 18, min: 55 },
      ],
    },
  ];

  sampleDays.forEach(({ offset, items }) => {
    const dayNum = currentDay - offset;
    if (dayNum >= 1) {
      items.forEach((item, idx) => {
        const d = new Date(year, month, dayNum, item.hour, item.min, 0);
        logs.push({
          id: `seed-m-${dayNum}-${idx}`,
          category: item.category,
          title: item.title,
          logged_at: d.toISOString(),
        });
      });
    } else {
      const altDay = Math.min(28, currentDay + offset + 2);
      if (altDay < currentDay) {
        items.forEach((item, idx) => {
          const d = new Date(year, month, altDay, item.hour, item.min, 0);
          logs.push({
            id: `seed-alt-${altDay}-${idx}`,
            category: item.category,
            title: item.title,
            logged_at: d.toISOString(),
          });
        });
      }
    }
  });

  return logs.sort(
    (a, b) => new Date(a.logged_at).getTime() - new Date(b.logged_at).getTime()
  );
}
