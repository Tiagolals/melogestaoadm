
'use client';

import { Button } from "@/components/ui/button";
import { Download, FileText, Upload } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const documents = [
  { id: "doc001", name: "Contrato de Serviço 2024", date: "10/01/2024", category: "Contratos" },
  { id: "doc002", name: "Relatório Anual 2023", date: "15/02/2024", category: "Relatórios" },
  { id: "doc003", name: "Política de Privacidade (Atualizada)", date: "01/03/2024", category: "Políticas" },
  { id: "doc004", name: "Termo de Uso", date: "01/03/2024", category: "Políticas" },
  { id: "doc005", name: "Relatório Q1 2024", date: "15/04/2024", category: "Relatórios" },
];

// This is a mock. In a real app, you'd get this from user authentication.
const userProfile = {
  role: "admin", // 'admin' or 'client'
};
const isAdmin = userProfile.role === 'admin';


export default function DocumentosPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-3xl font-bold">Documentos</h1>
          <p className="text-muted-foreground">Acesse e baixe seus documentos importantes.</p>
        </div>
        {isAdmin && (
           <Dialog>
            <DialogTrigger asChild>
                <Button>
                    <Upload className="mr-2 h-4 w-4" />
                    Adicionar Documento de Modelo
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                <DialogTitle>Adicionar Documento de Modelo</DialogTitle>
                <DialogDescription>
                    Faça o upload de um novo modelo de documento. Somente arquivos .doc e .docx são permitidos.
                </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="doc-name" className="text-right">
                            Nome
                        </Label>
                        <Input id="doc-name" placeholder="Ex: Contrato de Prestação de Serviços" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="doc-file" className="text-right">
                            Arquivo
                        </Label>
                        <Input id="doc-file" type="file" className="col-span-3" accept=".doc,.docx" />
                    </div>
                </div>
                <DialogFooter>
                <Button type="submit">Salvar Documento</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {documents.map((doc) => (
          <Card key={doc.id} className="flex flex-col">
            <CardHeader className="flex-row items-start gap-4 space-y-0">
                <FileText className="h-8 w-8 text-muted-foreground mt-1" />
                <div className="flex-1">
                    <CardTitle className="text-base font-semibold leading-snug tracking-normal">{doc.name}</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="flex-1 text-sm text-muted-foreground pt-0">
                <p>Data de Envio: {doc.date}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Baixar
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
