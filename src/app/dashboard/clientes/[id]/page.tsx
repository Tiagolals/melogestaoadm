

'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Upload, FileText, Download, Receipt, CreditCard, CircleCheck, CircleAlert, KeyRound, AlertCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription } from '@/components/ui/alert';


// Mock data - in a real app, this would be fetched based on the [id]
const clientData = {
  nomeFantasia: 'Empresa Alpha',
  razaoSocial: 'Empresa Alpha LTDA',
  cnpj: '11.111.111/0001-11',
  telefone: '(11) 99999-9999',
  dataFundacao: '2020-01-10',
  email: 'contato@alpha.com',
  logradouro: 'Rua das Flores',
  numero: '123',
  complemento: 'Sala 10',
  cep: '01010-010',
  cidade: 'São Paulo',
  estado: 'SP',
  atividade: 'Desenvolvimento de Software',
  principal: 'Principal Atividade',
  cnae: '6201-5/01',
  representanteNome: 'João da Silva',
  representanteCpf: '111.222.333-44',
  representanteEmail: 'joao.silva@alpha.com',
  representanteTelefone: '(11) 98888-8888',
  usuario: 'alpha_user'
};

const documents = [
  { id: "doc001", name: "Contrato de Serviço 2024", date: "10/01/2024", category: "Contratos" },
  { id: "doc002", name: "Relatório Anual 2023", date: "15/02/2024", category: "Relatórios" },
];

const invoices = [
    { id: "inv001", dueDate: "10/08/2024", amount: "R$ 250,00", status: "Pendente" as const },
    { id: "inv002", dueDate: "10/07/2024", amount: "R$ 250,00", status: "Pago" as const },
];

type SecondaryActivity = { id: number; activity: string; cnae: string };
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


export default function ClienteProfilePage({ params }: { params: { id: string } }) {
  const [secondaryActivities, setSecondaryActivities] = useState<SecondaryActivity[]>([
    { id: 1, activity: 'Atividade Secundária Exemplo', cnae: '1234-5/67' },
  ]);
  const [newPassword, setNewPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const addSecondaryActivity = () => {
    setSecondaryActivities([
      ...secondaryActivities,
      { id: Date.now(), activity: '', cnae: '' },
    ]);
  };

  const removeSecondaryActivity = (id: number) => {
    setSecondaryActivities(secondaryActivities.filter((act) => act.id !== id));
  };
  
  const validatePassword = (password: string) => {
    if (!password) return ''; // Don't validate if empty, only on save if needed
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password);

    if (password.length < minLength) return `A senha deve ter no mínimo ${minLength} caracteres.`;
    if (!hasUpperCase) return 'A senha deve conter pelo menos uma letra maiúscula.';
    if (!hasLowerCase) return 'A senha deve conter pelo menos uma letra minúscula.';
    if (!hasNumber) return 'A senha deve conter pelo menos um número.';
    if (!hasSpecialChar) return 'A senha deve conter pelo menos um caractere especial (ex: !@#$%).';
    return '';
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pass = e.target.value;
    setNewPassword(pass);
    if (passwordError) {
      setPasswordError(validatePassword(pass));
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newPassword) {
      const validationError = validatePassword(newPassword);
      if (validationError) {
        setPasswordError(validationError);
        return;
      }
    }
    // TODO: Add actual submission logic here
    console.log("Saving changes for client", params.id);
    if (newPassword) {
      console.log("New Password:", newPassword);
    }
    // Reset password field after saving
    setNewPassword('');
    setPasswordError('');
  };


  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">
          Perfil do Cliente: {clientData.nomeFantasia}
        </h1>
        <p className="text-muted-foreground">
          Gerencie as informações, documentos e boletos do cliente.
        </p>
      </div>

       <Tabs defaultValue="info">
        <TabsList className="grid w-full grid-cols-3 max-w-lg">
          <TabsTrigger value="info">Informações</TabsTrigger>
          <TabsTrigger value="docs">Documentos</TabsTrigger>
          <TabsTrigger value="invoices">Boletos</TabsTrigger>
        </TabsList>
        <TabsContent value="info">
            <Card>
                <CardContent className="pt-6">
                <form onSubmit={handleSave} className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className='md:col-span-2 space-y-4'>
                        <h3 className='text-lg font-medium text-foreground'>Informações da Empresa</h3>
                        <Separator />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="nome-fantasia">Nome Fantasia</Label>
                    <Input id="nome-fantasia" placeholder="Ex: Melo Gestão" defaultValue={clientData.nomeFantasia} />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="razao-social">Razão Social</Label>
                    <Input
                        id="razao-social"
                        placeholder="Ex: Melo Gestão Administrativa LTDA"
                        defaultValue={clientData.razaoSocial}
                    />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="cnpj">CNPJ</Label>
                    <Input id="cnpj" placeholder="00.000.000/0001-00" defaultValue={clientData.cnpj} />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input id="telefone" type="tel" placeholder="(00) 00000-0000" defaultValue={clientData.telefone}/>
                    </div>
                     <div className="space-y-2">
                    <Label htmlFor="data-fundacao">Data de Fundação</Label>
                    <Input id="data-fundacao" type="date" defaultValue={clientData.dataFundacao}/>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="contato@empresa.com"
                        defaultValue={clientData.email}
                    />
                    </div>

                    <div className='md:col-span-2 space-y-4'>
                        <h3 className='text-lg font-medium text-foreground'>Endereço</h3>
                        <Separator />
                    </div>

                    <div className="space-y-2">
                    <Label htmlFor="logradouro">Logradouro</Label>
                    <Input
                        id="logradouro"
                        placeholder="Rua, Avenida, Praça..."
                        defaultValue={clientData.logradouro}
                    />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="numero">Número</Label>
                    <Input id="numero" placeholder="Ex: 123" defaultValue={clientData.numero}/>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="complemento">Complemento</Label>
                    <Input id="complemento" placeholder="Apto, Bloco, etc." defaultValue={clientData.complemento}/>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="cep">CEP</Label>
                    <Input id="cep" placeholder="00000-000" defaultValue={clientData.cep}/>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="cidade">Cidade</Label>
                    <Input id="cidade" placeholder="Ex: São Paulo" defaultValue={clientData.cidade}/>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="estado">Estado</Label>
                    <Input id="estado" placeholder="Ex: SP" defaultValue={clientData.estado}/>
                    </div>

                    <div className='md:col-span-2 space-y-4'>
                        <h3 className='text-lg font-medium text-foreground'>Atividades</h3>
                        <Separator />
                    </div>
                    
                    <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="atividade">Atividade</Label>
                    <Textarea id="atividade" placeholder="Descreva as principais atividades da empresa..." defaultValue={clientData.atividade}/>
                    </div>

                    <div className="space-y-2">
                    <Label htmlFor="principal">Principal</Label>
                    <Input id="principal" defaultValue={clientData.principal}/>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="cnae">CNAE</Label>
                    <Input id="cnae" defaultValue={clientData.cnae}/>
                    </div>
                    
                    <div className="md:col-span-2 space-y-4">
                    <Label className='text-base font-medium text-foreground'>Secundária</Label>
                    {secondaryActivities.map((activity, index) => (
                        <div key={activity.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-2 items-end">
                        <div className="space-y-2">
                            {index === 0 && <Label htmlFor={`secundaria-atividade-${activity.id}`} className='text-xs text-muted-foreground'>Atividade</Label>}
                            <Input id={`secundaria-atividade-${activity.id}`} defaultValue={activity.activity} />
                        </div>
                        <div className="space-y-2">
                            {index === 0 && <Label htmlFor={`secundaria-cnae-${activity.id}`} className='text-xs text-muted-foreground'>CNAE</Label>}
                            <Input id={`secundaria-cnae-${activity.id}`} defaultValue={activity.cnae}/>
                        </div>
                        <div className="flex gap-2">
                            {index === secondaryActivities.length - 1 && (
                                <Button type="button" size="icon" variant="outline" onClick={addSecondaryActivity}>
                                    <Plus className="h-4 w-4" />
                                    <span className="sr-only">Adicionar atividade secundária</span>
                                </Button>
                            )}
                            {secondaryActivities.length > 0 && (
                                <Button type="button" size="icon" variant="destructive" onClick={() => removeSecondaryActivity(activity.id)}>
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">Remover atividade secundária</span>
                                </Button>
                            )}
                        </div>
                        </div>
                    ))}
                    </div>

                    <div className='md:col-span-2 space-y-4'>
                        <h3 className='text-lg font-medium text-foreground'>Representante Legal</h3>
                        <Separator />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="representante-nome">
                        Nome
                    </Label>
                    <Input
                        id="representante-nome"
                        placeholder="Nome completo do representante"
                        defaultValue={clientData.representanteNome}
                    />
                    </div>
                     <div className="space-y-2">
                    <Label htmlFor="representante-cpf">CPF</Label>
                    <Input id="representante-cpf" placeholder="000.000.000-00" defaultValue={clientData.representanteCpf}/>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="representante-email">
                        Email
                    </Label>
                    <Input
                        id="representante-email"
                        type="email"
                        placeholder="representante@email.com"
                        defaultValue={clientData.representanteEmail}
                    />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="representante-telefone">
                        Telefone
                    </Label>
                    <Input
                        id="representante-telefone"
                        type="tel"
                        placeholder="(00) 00000-0000"
                        defaultValue={clientData.representanteTelefone}
                    />
                    </div>

                    <div className='md:col-span-2 space-y-4'>
                        <div className="flex items-center gap-2">
                            <KeyRound className="h-5 w-5 text-muted-foreground" />
                            <h3 className="font-medium text-foreground">
                            Acesso ao Sistema
                            </h3>
                        </div>
                        <Separator />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="usuario">Usuário</Label>
                        <Input id="usuario" defaultValue={clientData.usuario} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="new-password">Nova Senha</Label>
                        <Input
                            id="new-password"
                            type="password"
                            placeholder="Deixe em branco para não alterar"
                            value={newPassword}
                            onChange={handlePasswordChange}
                            className={passwordError ? 'border-destructive' : ''}
                        />
                        {passwordError && (
                        <Alert variant="destructive" className="mt-2">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>
                                {passwordError}
                            </AlertDescription>
                        </Alert>
                        )}
                    </div>


                    <div className="flex justify-end gap-2 md:col-span-2">
                      <Button type="button" variant="destructive">Inativar Empresa</Button>
                      <Button type="submit">Salvar Alterações</Button>
                    </div>
                </form>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="docs">
            <Card>
                <CardContent className="pt-6 space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-medium">Documentos do Cliente</h3>
                        <Button>
                            <Upload className="mr-2 h-4 w-4" />
                            Adicionar Documento
                        </Button>
                    </div>
                    <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead>Nome do Documento</TableHead>
                            <TableHead>Data de Envio</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {documents.map((doc) => (
                            <TableRow key={doc.id} className="hover:bg-muted/50">
                            <TableCell className="font-medium">
                                <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-muted-foreground" />
                                <span>{doc.name}</span>
                                </div>
                            </TableCell>
                            <TableCell>{doc.date}</TableCell>
                            <TableCell className="text-right space-x-2">
                                <Button variant="outline" size="icon">
                                    <Download className="h-4 w-4" />
                                    <span className="sr-only">Baixar</span>
                                </Button>
                                <Button variant="destructive" size="icon">
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">Remover</span>
                                </Button>
                            </TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="invoices">
            <Card>
                <CardContent className="pt-6 space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-medium">Boletos do Cliente</h3>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Adicionar Boleto
                        </Button>
                    </div>
                     <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead>Vencimento</TableHead>
                            <TableHead>Valor</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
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
                            <TableCell className="text-right space-x-2">
                                 <Button
                                    variant={invoice.status === "Pendente" ? "default" : "outline"}
                                    size="sm"
                                    disabled={invoice.status === "Pago"}
                                    className="w-24"
                                >
                                    <CreditCard className="mr-2 h-4 w-4" />
                                    {invoice.status === "Pago" ? "Visualizar" : "Pagar"}
                                </Button>
                                <Button variant="destructive" size="icon">
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">Remover</span>
                                </Button>
                            </TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
