import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { CreditCard, Receipt, CircleAlert, CircleCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const invoices = [
  { id: "inv001", dueDate: "10/08/2024", amount: "R$ 250,00", status: "Pendente" as const },
  { id: "inv002", dueDate: "10/07/2024", amount: "R$ 250,00", status: "Pago" as const },
  { id: "inv003", dueDate: "10/06/2024", amount: "R$ 245,00", status: "Pago" as const },
  { id: "inv004", dueDate: "10/05/2024", amount: "R$ 245,00", status: "Pago" as const },
  { id: "inv005", dueDate: "10/04/2024", amount: "R$ 245,00", status: "Vencido" as const },
];

type InvoiceStatus = "Pago" | "Pendente" | "Vencido";

const StatusBadge = ({ status }: { status: InvoiceStatus }) => {
  const statusConfig = {
    Pago: {
      icon: CircleCheck,
      className: "bg-chart-2/20 text-chart-2 border-chart-2/30",
    },
    Pendente: {
      icon: CircleAlert,
      className: "bg-chart-4/20 text-chart-4 border-chart-4/30",
    },
    Vencido: {
      icon: CircleAlert,
      className: "bg-destructive/20 text-destructive border-destructive/30",
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={cn("gap-1.5", config.className)}>
      <Icon className="h-3.5 w-3.5" />
      {status}
    </Badge>
  );
};

export default function BoletosPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="font-headline text-3xl font-bold">Boletos e Faturas</h1>
        <p className="text-muted-foreground">Gerencie seus pagamentos e acesse o histórico.</p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vencimento</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Receipt className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">{invoice.dueDate}</span>
                    </div>
                  </TableCell>
                  <TableCell>{invoice.amount}</TableCell>
                  <TableCell>
                    <StatusBadge status={invoice.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant={invoice.status === "Pendente" ? "default" : "outline"}
                      size="sm"
                      disabled={invoice.status === "Pago"}
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      {invoice.status === "Pago" ? "Visualizar" : "Pagar"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
