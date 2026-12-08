import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const seedPosts = [
  {
    title: 'Getting Started with Next.js 16',
    content:
      'Next.js 16 brings exciting new features to the App Router, including Turbopack builds by default and the new proxy file convention...',
    slug: 'getting-started-with-nextjs-16',
    published: true,
  },
  {
    title: 'Understanding Server Components',
    content:
      'Server Components are the default in the Next.js App Router. They render on the server and can fetch data directly...',
    slug: 'understanding-server-components',
    published: true,
  },
  {
    title: 'Authentication with NextAuth.js v5',
    content:
      'NextAuth.js v5 simplifies authentication in Next.js with a single auth() helper and support for credentials and OAuth providers...',
    slug: 'authentication-with-nextauthjs-v5',
    published: true,
  },
];

async function main() {
  // Create a sample admin user.
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@example.com',
      passwordHash: hashedPassword,
      role: 'admin',
    },
  });

  // Upsert by slug so rerunning the seed does not fail on unique slugs.
  const posts = new Map<string, { id: number; slug: string }>();
  for (const post of seedPosts) {
    const saved = await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        content: post.content,
        published: post.published,
        authorId: user.id,
      },
      create: {
        ...post,
        authorId: user.id,
      },
      select: { id: true, slug: true },
    });

    posts.set(saved.slug, saved);
  }

  // Only add the sample comment once.
  const firstPost = posts.get('getting-started-with-nextjs-16');
  if (firstPost) {
    const commentContent = 'Great article! Very helpful.';
    const existingComment = await prisma.comment.findFirst({
      where: {
        postId: firstPost.id,
        authorId: user.id,
        content: commentContent,
      },
      select: { id: true },
    });

    if (!existingComment) {
      await prisma.comment.create({
        data: {
          content: commentContent,
          postId: firstPost.id,
          authorId: user.id,
        },
      });
    }
  }

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
