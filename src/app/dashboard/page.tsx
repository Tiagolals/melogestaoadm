import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { BellRing } from "lucide-react";

const announcements = [
  {
    id: 1,
    title: "Atualização Importante de Sistema",
    date: "15 de Julho, 2024",
    content:
      "No próximo final de semana, realizaremos uma manutenção programada em nossos sistemas. A plataforma poderá ficar instável entre 2h e 4h da manhã no domingo.",
  },
  {
    id: 2,
    title: "Novos Documentos Disponíveis",
    date: "10 de Julho, 2024",
    content:
      "Foram adicionados novos documentos referentes ao segundo trimestre na sua área de 'Documentos'. Por favor, verifique.",
  },
  {
    id: 3,
    title: "Vencimento de Fatura",
    date: "05 de Julho, 2024",
    content:
      "Lembrete: sua fatura do mês de Julho vence em 5 dias. Acesse a seção 'Boletos' para mais detalhes e opções de pagamento.",
  },
  {
    id: 4,
    title: "Boas-vindas à Nova Central do Cliente",
    date: "01 de Julho, 2024",
    content:
      "É com grande prazer que inauguramos nossa nova Central do Cliente! Explore as seções para encontrar seus documentos, faturas e avisos importantes em um só lugar.",
  },
];

export default function AvisosPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="font-headline text-3xl font-bold">Quadro de Avisos</h1>
        <p className="text-muted-foreground">
          Mantenha-se atualizado com as últimas notícias e comunicados.
        </p>
      </div>
      <div className="space-y-4">
        {announcements.map((announcement) => (
          <Card key={announcement.id} className="transition-all hover:shadow-md">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
              <BellRing className="h-6 w-6 text-accent" />
              <div className="grid gap-1">
                <CardTitle className="text-lg">{announcement.title}</CardTitle>
                <CardDescription>{announcement.date}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{announcement.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
