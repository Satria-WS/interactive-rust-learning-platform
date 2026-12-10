import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const badges = [
    {
      slug: 'first-lesson',
      title: 'First Steps',
      description: 'Complete your first lesson.',
      icon: '🎓',
      xpReward: 50,
    },
    {
      slug: 'seven-day-streak',
      title: 'Consistent Learner',
      description: 'Maintain a 7-day streak.',
      icon: '🔥',
      xpReward: 100,
    },
    {
      slug: 'ten-lessons',
      title: 'Bookworm',
      description: 'Complete 10 lessons.',
      icon: '📚',
      xpReward: 150,
    },
    {
      slug: 'course-complete',
      title: 'Course Master',
      description: 'Complete an entire course.',
      icon: '🏆',
      xpReward: 300,
    },
    {
      slug: 'no-hint-solve',
      title: 'Pure Genius',
      description: 'Solve a lesson without using any hints.',
      icon: '🧠',
      xpReward: 200,
    },
  ];

  for (const badge of badges) {
    await prisma.achievement.upsert({
      where: { slug: badge.slug },
      update: {
        title: badge.title,
        description: badge.description,
        icon: badge.icon,
        xpReward: badge.xpReward,
      },
      create: badge,
    });
  }

  console.log('Badges seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
