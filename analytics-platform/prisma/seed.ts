import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Database...');

  // 1. Create default admin and viewer users
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@insighthub.io' },
    update: {},
    create: {
      email: 'admin@insighthub.io',
      name: 'System Admin',
      passwordHash: '$2b$12$L8yX.G6tUfTeeoY/fJm6fe7B8S9qWOnbS8m/zU6fUuQ4VpTbe2vNq', // hash of "admin123"
      role: Role.ADMIN,
    },
  });

  const normalUser = await prisma.user.upsert({
    where: { email: 'user@insighthub.io' },
    update: {},
    create: {
      email: 'user@insighthub.io',
      name: 'Jane Doe',
      passwordHash: '$2b$12$L8yX.G6tUfTeeoY/fJm6fe7B8S9qWOnbS8m/zU6fUuQ4VpTbe2vNq', // hash of "admin123"
      role: Role.MEMBER,
    },
  });

  // 2. Create Workspace Team
  const team = await prisma.team.upsert({
    where: { slug: 'acme-analytics' },
    update: {},
    create: {
      name: 'Acme Analytics Corp',
      slug: 'acme-analytics',
      plan: 'pro',
    },
  });

  // 3. Link members
  await prisma.teamMember.upsert({
    where: { teamId_userId: { teamId: team.id, userId: adminUser.id } },
    update: {},
    create: {
      teamId: team.id,
      userId: adminUser.id,
      role: Role.OWNER,
    },
  });

  await prisma.teamMember.upsert({
    where: { teamId_userId: { teamId: team.id, userId: normalUser.id } },
    update: {},
    create: {
      teamId: team.id,
      userId: normalUser.id,
      role: Role.MEMBER,
    },
  });

  // 4. Create Data Source
  const dataSource = await prisma.dataSource.create({
    data: {
      teamId: team.id,
      name: 'Production Read-Only Postgres',
      type: 'postgres',
      config: {
        host: 'localhost',
        port: 5432,
        database: 'prod_analytics',
        username: 'readonly_user',
      },
    },
  });

  // 5. Create Datasets
  const dataset = await prisma.dataset.create({
    data: {
      teamId: team.id,
      dataSourceId: dataSource.id,
      name: 'Acme Sales Transactions',
      tableName: 'sales_orders',
      rowCount: 125000,
      schema: {
        columns: [
          { name: 'order_id', type: 'UUID' },
          { name: 'amount', type: 'DECIMAL' },
          { name: 'category', type: 'VARCHAR' },
          { name: 'status', type: 'VARCHAR' },
          { name: 'created_at', type: 'TIMESTAMP' },
        ],
      },
    },
  });

  // 6. Create Query and Charts
  const query = await prisma.query.create({
    data: {
      datasetId: dataset.id,
      name: 'Weekly Sales and Category Revenue',
      rawSql: 'SELECT category, SUM(amount) as revenue, COUNT(*) as orders FROM sales_orders GROUP BY category ORDER BY revenue DESC',
      config: {},
    },
  });

  const chart = await prisma.chart.create({
    data: {
      queryId: query.id,
      name: 'Revenue Distribution by Category',
      type: 'bar',
      config: {
        xAxis: 'category',
        yAxis: 'revenue',
        color: '#3b82f6',
      },
    },
  });

  // 7. Create Dashboard
  const dashboard = await prisma.dashboard.create({
    data: {
      teamId: team.id,
      name: 'Executive Performance Dashboard',
      description: 'Acme SaaS revenue, daily metrics, and performance analytics.',
      isPublic: true,
    },
  });

  await prisma.dashboardItem.create({
    data: {
      dashboardId: dashboard.id,
      chartId: chart.id,
      layout: { x: 0, y: 0, w: 6, h: 4 },
    },
  });

  // 8. Create Webhook & Alert
  await prisma.webhook.create({
    data: {
      teamId: team.id,
      name: 'Slack Alerts Hook',
      url: 'https://hooks.slack.com/services/T00/B00/X00',
      secret: 'whsec_secret_key_123',
      events: ['query.run', 'alert.trigger'],
    },
  });

  await prisma.alert.create({
    data: {
      teamId: team.id,
      name: 'Anomalous Transaction Amount Alert',
      metric: 'transaction_amount',
      condition: 'greater_than',
      value: 10000.0,
      channel: 'email',
      target: 'security-alerts@acme.com',
    },
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
