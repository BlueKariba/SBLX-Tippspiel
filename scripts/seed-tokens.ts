import { randomBytes } from 'crypto';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const count = Number(process.env.TOKENS_COUNT ?? 20);
  const tokens: string[] = [];
  let attempts = 0;
  const maxAttempts = count * 8;

  while (tokens.length < count && attempts < maxAttempts) {
    attempts += 1;
    const token = randomBytes(6).toString('base64url');
    try {
      await prisma.token.create({ data: { token } });
      tokens.push(token);
    } catch (error) {
      // ignore duplicates
    }
  }

  if (tokens.length !== count) {
    throw new Error('Nicht genügend Tokens erzeugt. Bitte erneut ausführen.');
  }

  console.log('Seeded tokens:', tokens.join('\n'));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
