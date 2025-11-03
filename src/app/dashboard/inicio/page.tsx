
'use client';

import { Pie, PieChart, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { AlertTriangle, Hourglass } from 'lucide-react';

const allInvoices = [
  // Mock data for multiple clients
  { clientName: 'Empresa Alpha', status: 'Pago' as const, value: 1200, dueDate: '10/07/2024' },
  { clientName: 'Soluções Beta', status: 'Pendente' as const, value: 450, dueDate: '10/08/2024' },
  { clientName: 'Construções Gama', status: 'Vencido' as const, value: 150, dueDate: '10/04/2024' },
  { clientName: 'Tecnologia Delta', status: 'Pago' as const, value: 880, dueDate: '10/06/2024' },
  { clientName: 'Comércio Epsilon', status: 'Pendente' as const, value: 200, dueDate: '15/08/2024' },
  { clientName: 'Empresa Alpha', status: 'Pago' as const, value: 2500, dueDate: '10/05/2024' },
  { clientName: 'Soluções Beta', status: 'Vencido' as const, value: 50, dueDate: '05/06/2024' },
  { clientName: 'Construções Gama', status: 'Pendente' as const, value: 100, dueDate: '20/08/2024' },
  { clientName: 'Empresa Alpha', status: 'Pago' as const, value: 1500, dueDate: '10/04/2024' },
  { clientName: 'Tecnologia Delta', status: 'Pago' as const, value: 950, dueDate: '10/07/2024' },
  { clientName: 'Empresa Alpha', status: 'Pendente' as const, value: 1300, dueDate: '10/08/2024' },
];

// --- Processamento de dados para os gráficos ---

const pieChartConfig = {
  count: {
    label: 'Boletos',
  },
  pago: {
    label: 'Pago',
    color: 'hsl(var(--chart-2))',
  },
  pendente: {
    label: 'Pendente',
    color: 'hsl(var(--chart-4))',
  },
  vencido: {
    label: 'Vencido',
    color: 'hsl(var(--destructive))',
  },
} satisfies ChartConfig;


// 1. Gráfico de Pizza (Status dos Boletos)
const aggregatedStatusData = allInvoices.reduce((acc, invoice) => {
  const statusKey = invoice.status.toLowerCase() as keyof typeof pieChartConfig;
  if (!acc[statusKey]) {
    acc[statusKey] = { count: 0 };
  }
  acc[statusKey].count += 1;
  return acc;
}, {} as Record<keyof Omit<typeof pieChartConfig, 'count'>, { count: number }>);


const pieChartData = Object.keys(aggregatedStatusData).map(statusKey => ({
  status: pieChartConfig[statusKey as keyof typeof aggregatedStatusData].label,
  count: aggregatedStatusData[statusKey as keyof typeof aggregatedStatusData].count,
  fill: `var(--color-${statusKey})`
}));


// 2. Listas de Boletos Vencidos e Pendentes
const overdueInvoices = allInvoices.filter(invoice => invoice.status === 'Vencido');
const pendingInvoices = allInvoices
  .filter(invoice => invoice.status === 'Pendente')
  .sort((a, b) => {
      const dateA = new Date(a.dueDate.split('/').reverse().join('-')).getTime();
      const dateB = new Date(b.dueDate.split('/').reverse().join('-')).getTime();
      return dateA - dateB;
  });


export default function InicioPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">Bem-vindo(a) ao Painel de Controle</h1>
        <p className="text-muted-foreground">
          Acompanhe o status geral dos seus clientes e faturamento.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:items-start">
        <Card className="lg:col-span-2 h-full flex flex-col">
            <CardHeader>
                <CardTitle>Visão Geral dos Boletos</CardTitle>
                <CardDescription>Status de todos os boletos emitidos.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center">
                <ChartContainer
                    config={pieChartConfig}
                    className="mx-auto aspect-square max-h-[300px]"
                >
                    <PieChart>
                    <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                    <Pie
                        data={pieChartData}
                        dataKey="count"
                        nameKey="status"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        innerRadius={60}
                        labelLine={false}
                        label={({
                        cx,
                        cy,
                        midAngle,
                        innerRadius,
                        outerRadius,
                        percent,
                        }) => {
                        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                        const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                        const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                        return (
                            <text
                            x={x}
                            y={y}
                            fill="white"
                            textAnchor="middle"
                            dominantBaseline="central"
                            className="text-sm font-bold"
                            >
                            {`${(percent * 100).toFixed(0)}%`}
                            </text>
                        );
                        }}
                    >
                        {pieChartData.map((entry) => (
                          <Cell key={`cell-${entry.status}`} fill={entry.fill} className="stroke-background" strokeWidth={2} />
                        ))}
                    </Pie>
                    <Legend content={<ChartTooltipContent nameKey="status" hideLabel hideIndicator />} />
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
        
        <div className="space-y-6 lg:col-span-3">
            <Card>
                <CardHeader className="pb-4">
                     <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                      <CardTitle className="text-lg">Boletos Vencidos</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    {overdueInvoices.length > 0 ? (
                      <ul className="space-y-2 text-sm">
                          {overdueInvoices.map((invoice, index) => (
                              <li key={index} className="flex justify-between items-center">
                                  <span className="font-medium text-foreground truncate pr-2">{invoice.clientName}</span>
                                  <span className="text-muted-foreground whitespace-nowrap">{invoice.dueDate}</span>
                              </li>
                          ))}
                      </ul>
                  ) : (
                      <p className="text-sm text-muted-foreground">Nenhum boleto vencido.</p>
                  )}
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="pb-4">
                     <div className="flex items-center gap-2">
                      <Hourglass className="h-5 w-5 text-chart-4" />
                        <CardTitle className="text-lg">Boletos Pendentes</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    {pendingInvoices.length > 0 ? (
                        <ul className="space-y-2 text-sm">
                            {pendingInvoices.slice(0, 5).map((invoice, index) => (
                                <li key={index} className="flex justify-between items-center">
                                    <span className="font-medium text-foreground truncate pr-2">{invoice.clientName}</span>
                                    <span className="text-muted-foreground whitespace-nowrap">{invoice.dueDate}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">Nenhum boleto pendente.</p>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
