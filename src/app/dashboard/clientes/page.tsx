
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { cn } from "@/lib/utils";
import Link from "next/link";

const clients = [
  { id: "cli001", name: "Empresa Alpha", cnpj: "11.111.111/0001-11", status: "Ativo" as const },
  { id: "cli002", name: "Soluções Beta", cnpj: "22.222.222/0001-22", status: "Ativo" as const },
  { id: "cli003", name: "Construções Gama", cnpj: "33.333.333/0001-33", status: "Inativo" as const },
  { id: "cli004", name: "Tecnologia Delta", cnpj: "44.444.444/0001-44", status: "Ativo" as const },
  { id: "cli005", name: "Comércio Epsilon", cnpj: "55.555.555/0001-55", status: "Pendente" as const },
];

type ClientStatus = "Ativo" | "Inativo" | "Pendente";

const StatusBadge = ({ status }: { status: ClientStatus }) => {
  const statusConfig = {
    Ativo: {
      className: "bg-chart-2/20 text-chart-2 border-chart-2/30",
    },
    Inativo: {
      className: "bg-destructive/20 text-destructive border-destructive/30",
    },
    Pendente: {
      className: "bg-chart-4/20 text-chart-4 border-chart-4/30",
    },
  };

  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={cn("capitalize", config.className)}>
      {status}
    </Badge>
  );
};


export default function ClientesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">Clientes</h1>
        <p className="text-muted-foreground">Gerencie os perfis dos seus clientes.</p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead className="hidden md:table-cell">CNPJ</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{client.cnpj}</TableCell>
                  <TableCell>
                    <StatusBadge status={client.status} />
                  </TableCell>
                  <TableCell className="text-right">
                     <Button variant="outline" size="sm" asChild>
                       <Link href={`/dashboard/clientes/${client.id}`}>
                         <Eye className="mr-2 h-4 w-4" />
                         Ver Perfil
                       </Link>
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
