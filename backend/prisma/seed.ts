import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de base de datos...\n');

  // ============================================
  // 1. CREAR USUARIOS
  // ============================================
  
  console.log('👤 Creando usuarios...');
  
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@ccb.gov.co' },
    update: {},
    create: {
      email: 'admin@ccb.gov.co',
      password: adminPassword,
      role: 'admin',
    },
  });
  console.log('  ✅ Admin creado:', admin.email);

  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'usuario@ccb.gov.co' },
    update: {},
    create: {
      email: 'usuario@ccb.gov.co',
      password: userPassword,
      role: 'user',
    },
  });
  console.log('  ✅ Usuario creado:', user.email);

  // ============================================
  // 2. CREAR AGENTES IA
  // ============================================
  
  console.log('\n🤖 Creando agentes IA...');
  
  const agents = [
    {
      name: 'GPT-5',
      description: 'Modelo general de propósito amplio. Ideal para conversaciones, análisis y tareas generales.',
      icon: '🧠',
      color: '#10A37F',
      apiUrl: null,
      active: true,
    },
    {
      name: 'Claude 4',
      description: 'Agente de razonamiento y redacción. Especializado en análisis profundo y escritura de calidad.',
      icon: '💬',
      color: '#EAB308',
      apiUrl: null,
      active: true,
    },
    {
      name: 'Grok Code',
      description: 'Especialista en programación y debugging. Ayuda con código, arquitectura y resolución de problemas técnicos.',
      icon: '⚙️',
      color: '#8B5CF6',
      apiUrl: null,
      active: true,
    },
    {
      name: 'DataAgent',
      description: 'Analista de datos y visualización. Experto en análisis estadístico y generación de insights.',
      icon: '📊',
      color: '#06B6D4',
      apiUrl: null,
      active: true,
    },
    {
      name: 'SQL Agent',
      description: 'Agente especializado en consultas SQL con contexto vectorial. Genera y explica queries de base de datos.',
      icon: '🗄️',
      color: '#0EA5E9',
      apiUrl: 'https://agentsql1-1043767352976.southamerica-east1.run.app',
      active: true,
    },
  ];

  for (const agentData of agents) {
    const agent = await prisma.agent.upsert({
      where: { id: agents.indexOf(agentData) + 1 },
      update: agentData,
      create: agentData,
    });
    console.log(`  ✅ Agente creado: ${agent.name}`);
  }

  // ============================================
  // 3. CREAR CONVERSACIONES DE EJEMPLO
  // ============================================
  
  console.log('\n💬 Creando conversaciones de ejemplo...');
  
  const gptAgent = await prisma.agent.findFirst({ where: { name: 'GPT-5' } });
  const sqlAgent = await prisma.agent.findFirst({ where: { name: 'SQL Agent' } });
  
  if (gptAgent) {
    const chat1 = await prisma.chat.create({
      data: {
        userId: user.id,
        agentId: gptAgent.id,
        title: '¿Qué es la Cámara de Comercio?',
        messages: [
          {
            id: crypto.randomUUID(),
            role: 'user',
            content: '¿Qué es la Cámara de Comercio de Bogotá?',
            createdAt: Date.now() - 60000,
          },
          {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: 'La Cámara de Comercio de Bogotá (CCB) es una entidad privada sin ánimo de lucro que promueve el crecimiento económico, el desarrollo de la competitividad y el mejoramiento de la calidad de vida de los habitantes de Bogotá y la región.',
            createdAt: Date.now() - 59000,
          },
        ],
      },
    });
    console.log('  ✅ Conversación de ejemplo creada');
  }

  // ============================================
  // 4. CREAR CONFIGURACIONES DEL SISTEMA
  // ============================================
  
  console.log('\n⚙️ Creando configuraciones del sistema...');
  
  const settings = [
    {
      key: 'analytics',
      name: 'Analítica',
      description: 'Habilita métricas de uso y estadísticas del sistema.',
      enabled: true,
      category: 'Monitoreo',
    },
    {
      key: 'logs',
      name: 'Logs detallados',
      description: 'Guarda logs extendidos de todas las operaciones.',
      enabled: false,
      category: 'Monitoreo',
    },
    {
      key: 'notifications',
      name: 'Notificaciones',
      description: 'Envía notificaciones por email a administradores.',
      enabled: true,
      category: 'Comunicación',
    },
    {
      key: 'backup',
      name: 'Backup automático',
      description: 'Realiza copias de seguridad diarias de la base de datos.',
      enabled: true,
      category: 'Seguridad',
    },
    {
      key: 'cache',
      name: 'Caché de respuestas',
      description: 'Almacena en caché las respuestas de agentes para mejorar rendimiento.',
      enabled: false,
      category: 'Rendimiento',
    },
    {
      key: 'rate-limit',
      name: 'Límite de peticiones',
      description: 'Limita el número de peticiones por usuario por hora.',
      enabled: true,
      category: 'Seguridad',
    },
    {
      key: 'audit',
      name: 'Auditoría',
      description: 'Registra todas las acciones de administradores.',
      enabled: true,
      category: 'Seguridad',
    },
    {
      key: 'maintenance',
      name: 'Modo mantenimiento',
      description: 'Desactiva el acceso de usuarios temporalmente.',
      enabled: false,
      category: 'Sistema',
    },
  ];

  for (const settingData of settings) {
    const setting = await prisma.setting.upsert({
      where: { key: settingData.key },
      update: settingData,
      create: settingData,
    });
    console.log(`  ✅ Configuración creada: ${setting.name}`);
  }

  console.log('\n🎉 Seed completado exitosamente!\n');
  console.log('📊 Resumen:');
  console.log(`  - Usuarios: ${await prisma.user.count()}`);
  console.log(`  - Agentes: ${await prisma.agent.count()}`);
  console.log(`  - Chats: ${await prisma.chat.count()}`);
  console.log(`  - Configuraciones: ${await prisma.setting.count()}`);
  console.log('\n💡 Credenciales de prueba:');
  console.log('  Admin: admin@ccb.gov.co / admin123');
  console.log('  Usuario: usuario@ccb.gov.co / user123');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

