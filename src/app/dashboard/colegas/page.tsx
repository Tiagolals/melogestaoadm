
'use client';

import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Shield, ShieldCheck, KeyRound, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";


const colleagues = [
  { id: "col001", name: "Ana Silva", email: "ana.silva@email.com", role: "Administrador Principal" as const, avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d", permissions: ["cli001", "cli002", "cli003", "cli004", "cli005"] },
  { id: "col002", name: "Carlos Oliveira", email: "carlos.o@email.com", role: "Administrador" as const, avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d", permissions: ["cli002"] },
  { id: "col003", name: "Mariana Costa", email: "mariana.costa@email.com", role: "Visualizador" as const, avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d", permissions: [] },
  { id: "col004", name: "Pedro Martins", email: "pedro.m@email.com", role: "Administrador" as const, avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e", permissions: ["cli001", "cli004"] },
];

// Mock list of clients, would be fetched from a database
const clients = [
  { id: "cli001", name: "Empresa Alpha" },
  { id: "cli002", name: "Soluções Beta" },
  { id: "cli003", name: "Construções Gama" },
  { id: "cli004", name: "Tecnologia Delta" },
  { id: "cli005", name: "Comércio Epsilon" },
];


type Role = "Administrador Principal" | "Administrador" | "Visualizador";
type Colleague = typeof colleagues[0];

const RoleBadge = ({ role }: { role: Role }) => {
  const roleConfig = {
    "Administrador Principal": {
      className: "bg-primary/20 text-primary border-primary/30",
    },
    "Administrador": {
      className: "bg-chart-4/20 text-chart-4 border-chart-4/30",
    },
    "Visualizador": {
      className: "bg-muted text-muted-foreground border-border",
    },
  };

  const config = roleConfig[role];

  return (
    <Badge variant="outline" className={cn("capitalize", config.className)}>
      {role === "Administrador Principal" ? "Admin Principal" : role}
    </Badge>
  );
};

const EditColleagueDialog = ({ colleague }: { colleague: Colleague }) => {
  const [selectedPermissions, setSelectedPermissions] = useState(colleague.permissions);
  const [selectedRole, setSelectedRole] = useState<Role>(colleague.role);

  const handlePermissionChange = (clientId: string) => {
    setSelectedPermissions(prev =>
      prev.includes(clientId)
        ? prev.filter(id => id !== clientId)
        : [...prev, clientId]
    );
  };
  
  const isPrincipalAdmin = selectedRole === "Administrador Principal";

  const handleSave = () => {
    // TODO: Add actual submission logic here
    console.log("Saving changes for", colleague.email);
    console.log("New Role:", selectedRole);
    console.log("New Permissions:", selectedPermissions);
  };


  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>Editar Colega</DialogTitle>
        <DialogDescription>
          Gerencie a função e as permissões de acesso para {colleague.name}.
        </DialogDescription>
      </DialogHeader>
      <div className="space-y-6 py-2">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={colleague.avatar} alt={colleague.name} />
            <AvatarFallback>{colleague.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{colleague.name}</p>
            <p className="text-sm text-muted-foreground">{colleague.email}</p>
          </div>
        </div>
        <Separator />

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="role-select">Função</Label>
              <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as Role)}>
              <SelectTrigger id="role-select">
                <SelectValue placeholder="Selecione uma função" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Administrador Principal">Administrador Principal</SelectItem>
                <SelectItem value="Administrador">Administrador</SelectItem>
                <SelectItem value="Visualizador">Visualizador</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
           <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-muted-foreground" />
            <h3 className="font-medium text-foreground">
              Acesso a Empresas
            </h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Selecione as empresas que este colega pode visualizar e gerenciar.
          </p>
           {isPrincipalAdmin && (
            <div className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/10 p-3 text-sm text-primary">
              <Shield className="h-5 w-5" />
              <p>Administradores Principais têm acesso a todas as empresas.</p>
            </div>
          )}
          <ScrollArea className="h-48 rounded-md border p-4">
            <div className="space-y-3">
              {clients.map(client => (
                <div key={client.id} className="flex items-center gap-3">
                  <Checkbox
                    id={`client-${client.id}`}
                    checked={isPrincipalAdmin || selectedPermissions.includes(client.id)}
                    onCheckedChange={() => handlePermissionChange(client.id)}
                    disabled={isPrincipalAdmin}
                  />
                  <Label htmlFor={`client-${client.id}`} className={cn("font-normal", isPrincipalAdmin && "text-muted-foreground")}>
                    {client.name}
                  </Label>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline">Cancelar</Button>
        <Button onClick={handleSave}>Salvar Alterações</Button>
      </DialogFooter>
    </DialogContent>
  );
};


export default function ColegasPage() {
  const [editingColleague, setEditingColleague] = useState<Colleague | null>(null);

  // This should come from auth context in a real app
  const currentUserRole: Role = "Administrador Principal";
  const canManagePermissions = currentUserRole === "Administrador Principal";

  return (
    <Dialog onOpenChange={(isOpen) => !isOpen && setEditingColleague(null)}>
        <div className="space-y-6">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="font-headline text-3xl font-bold">Colegas</h1>
                <p className="text-muted-foreground">Gerencie os membros da sua equipe.</p>
            </div>
            {canManagePermissions && <Button>Convidar Colega</Button>}
        </div>
        <Card>
            <CardContent className="pt-6">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead className="hidden md:table-cell">Email</TableHead>
                    <TableHead>Função</TableHead>
                    {canManagePermissions && <TableHead className="text-right">Ações</TableHead>}
                </TableRow>
                </TableHeader>
                <TableBody>
                {colleagues.map((colleague) => (
                    <TableRow key={colleague.id}>
                    <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={colleague.avatar} alt={colleague.name} />
                                <AvatarFallback>{colleague.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span>{colleague.name}</span>
                        </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{colleague.email}</TableCell>
                    <TableCell>
                        <RoleBadge role={colleague.role} />
                    </TableCell>
                    {canManagePermissions && (
                      <TableCell className="text-right">
                          <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" disabled={!canManagePermissions}>
                                      <MoreHorizontal className="h-4 w-4" />
                                      <span className="sr-only">Ações</span>
                                  </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>Ações</DropdownMenuLabel>
                                  <DropdownMenuSeparator />
                                  <DialogTrigger asChild>
                                    <DropdownMenuItem onSelect={() => setEditingColleague(colleague)}>
                                      Editar Permissões
                                    </DropdownMenuItem>
                                  </DialogTrigger>
                                  <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">Remover</DropdownMenuItem>
                              </DropdownMenuContent>
                          </DropdownMenu>
                      </TableCell>
                    )}
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>
        </div>
        {editingColleague && canManagePermissions && <EditColleagueDialog colleague={editingColleague} />}
    </Dialog>
  );
}
