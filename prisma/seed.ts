import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({ url: "file:./prisma/dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "paulo@pauloenglish.com" },
    update: {},
    create: {
      name: "Paulo (Admin)",
      email: "paulo@pauloenglish.com",
      password: adminPassword,
      role: "admin",
    },
  });

  // Create student user
  const studentPassword = await bcrypt.hash("aluno123", 10);
  const student = await prisma.user.upsert({
    where: { email: "aluno@teste.com" },
    update: {},
    create: {
      name: "Maria Silva",
      email: "aluno@teste.com",
      password: studentPassword,
      role: "student",
      enrollments: {
        create: { plan: "premium" },
      },
    },
  });

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "gramatica" },
      update: {},
      create: {
        name: "Gramatica",
        slug: "gramatica",
        description: "Regras e estruturas da lingua inglesa",
        order: 1,
      },
    }),
    prisma.category.upsert({
      where: { slug: "conversacao" },
      update: {},
      create: {
        name: "Conversacao",
        slug: "conversacao",
        description: "Pratique dialogos e situacoes do dia a dia",
        order: 2,
      },
    }),
    prisma.category.upsert({
      where: { slug: "vocabulario" },
      update: {},
      create: {
        name: "Vocabulario",
        slug: "vocabulario",
        description: "Amplie seu repertorio de palavras em ingles",
        order: 3,
      },
    }),
    prisma.category.upsert({
      where: { slug: "pronuncia" },
      update: {},
      create: {
        name: "Pronuncia",
        slug: "pronuncia",
        description: "Aprenda a pronunciar corretamente",
        order: 4,
      },
    }),
    prisma.category.upsert({
      where: { slug: "business-english" },
      update: {},
      create: {
        name: "Business English",
        slug: "business-english",
        description: "Ingles para o ambiente corporativo",
        order: 5,
      },
    }),
    prisma.category.upsert({
      where: { slug: "expressoes-idiomaticas" },
      update: {},
      create: {
        name: "Expressoes Idiomaticas",
        slug: "expressoes-idiomaticas",
        description: "Aprenda expressoes populares em ingles",
        order: 6,
      },
    }),
  ]);

  // Create videos
  const videos = [
    // Gramatica
    {
      title: "Presente Simples - Simple Present",
      description:
        "Aprenda a usar o presente simples em ingles. Quando usar, como formar frases afirmativas, negativas e interrogativas.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "18:45",
      level: "beginner",
      categoryId: categories[0].id,
      order: 1,
    },
    {
      title: "Presente Continuo - Present Continuous",
      description:
        "Entenda a diferenca entre presente simples e presente continuo. Quando usar cada um com exemplos praticos.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "22:10",
      level: "beginner",
      categoryId: categories[0].id,
      order: 2,
    },
    {
      title: "Passado Simples - Simple Past",
      description:
        "Verbos regulares e irregulares no passado. Lista dos verbos irregulares mais usados.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "25:30",
      level: "beginner",
      categoryId: categories[0].id,
      order: 3,
    },
    {
      title: "Presente Perfeito - Present Perfect",
      description:
        "Um dos tempos verbais mais dificeis para brasileiros. Aprenda de uma vez por todas!",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "28:15",
      level: "intermediate",
      categoryId: categories[0].id,
      order: 4,
    },
    {
      title: "Condicionais - If Clauses",
      description:
        "First, Second e Third Conditional explicados de forma simples e com muitos exemplos.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "30:00",
      level: "intermediate",
      categoryId: categories[0].id,
      order: 5,
    },

    // Conversacao
    {
      title: "Cumprimentos e Apresentacoes",
      description:
        "Como se apresentar, cumprimentar e iniciar conversas em ingles de forma natural.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "15:20",
      level: "beginner",
      categoryId: categories[1].id,
      order: 1,
    },
    {
      title: "No Restaurante - At the Restaurant",
      description:
        "Vocabulario e frases essenciais para pedir comida e se comunicar em restaurantes.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "20:00",
      level: "beginner",
      categoryId: categories[1].id,
      order: 2,
    },
    {
      title: "No Aeroporto - At the Airport",
      description:
        "Tudo que voce precisa saber para se virar no aeroporto falando ingles.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "22:30",
      level: "intermediate",
      categoryId: categories[1].id,
      order: 3,
    },
    {
      title: "Entrevista de Emprego em Ingles",
      description:
        "Perguntas e respostas mais comuns em entrevistas de emprego em ingles.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "35:00",
      level: "advanced",
      categoryId: categories[1].id,
      order: 4,
    },

    // Vocabulario
    {
      title: "100 Palavras Mais Usadas em Ingles",
      description:
        "As palavras mais frequentes do ingles que voce precisa saber. Com pronuncia e exemplos.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "30:00",
      level: "beginner",
      categoryId: categories[2].id,
      order: 1,
    },
    {
      title: "Vocabulario: Familia e Relacionamentos",
      description:
        "Membros da familia, relacionamentos e como descrever sua familia em ingles.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "18:00",
      level: "beginner",
      categoryId: categories[2].id,
      order: 2,
    },
    {
      title: "Vocabulario: Profissoes e Trabalho",
      description:
        "Nome de profissoes, vocabulario do ambiente de trabalho e frases uteis.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "20:00",
      level: "intermediate",
      categoryId: categories[2].id,
      order: 3,
    },

    // Pronuncia
    {
      title: "Sons do TH - Th Sounds",
      description:
        "O famoso TH! Aprenda a pronunciar corretamente os sons /th/ e /dh/ do ingles.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "12:00",
      level: "beginner",
      categoryId: categories[3].id,
      order: 1,
    },
    {
      title: "Linked Sounds - Sons Conectados",
      description:
        "Por que americanos 'engolem' palavras? Aprenda sobre connected speech.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "20:00",
      level: "intermediate",
      categoryId: categories[3].id,
      order: 2,
    },
    {
      title: "Entonacao e Ritmo do Ingles",
      description:
        "O ingles e uma lingua stress-timed. Entenda o ritmo e melhore sua fluencia.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "25:00",
      level: "advanced",
      categoryId: categories[3].id,
      order: 3,
    },

    // Business English
    {
      title: "Email Profissional em Ingles",
      description:
        "Como escrever emails profissionais: abertura, corpo, fechamento e expressoes formais.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "22:00",
      level: "intermediate",
      categoryId: categories[4].id,
      order: 1,
    },
    {
      title: "Reunioes em Ingles - Business Meetings",
      description:
        "Vocabulario e frases para participar de reunioes em ingles com confianca.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "28:00",
      level: "advanced",
      categoryId: categories[4].id,
      order: 2,
    },

    // Expressoes Idiomaticas
    {
      title: "10 Expressoes com BREAK",
      description:
        "Break a leg, break the ice, break down... Aprenda as expressoes mais comuns com break.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "15:00",
      level: "intermediate",
      categoryId: categories[5].id,
      order: 1,
    },
    {
      title: "Gírias Americanas Essenciais",
      description:
        "As girias e expressoes informais mais usadas no ingles americano do dia a dia.",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      duration: "20:00",
      level: "advanced",
      categoryId: categories[5].id,
      order: 2,
    },
  ];

  for (const video of videos) {
    await prisma.video.create({ data: video });
  }

  // Add some progress for the student
  const allVideos = await prisma.video.findMany({ take: 5 });
  for (let i = 0; i < Math.min(3, allVideos.length); i++) {
    await prisma.videoProgress.create({
      data: {
        userId: student.id,
        videoId: allVideos[i].id,
        completed: true,
      },
    });
  }

  console.log("Seed completed!");
  console.log(`Admin: paulo@pauloenglish.com / admin123`);
  console.log(`Student: aluno@teste.com / aluno123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
