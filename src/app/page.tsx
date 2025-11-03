import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const Logo = ( ) => (
    <div className="flex items-center justify-center gap-2" aria-label="Melo Gestão Administrativa">
        <Image src="/logo.png" alt="Melo Gestão Administrativa Logo" width={240} height={60} />
    </div>
  );

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center space-y-4">
            <Logo />
          <CardDescription>
            Bem-vindo de volta! Faça login para acessar sua conta.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action="/dashboard" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                required
                defaultValue="admin@email.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input id="password" type="password" required defaultValue="password" />
            </div>
            <Button type="submit" className="w-full">
              Entrar
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            A criação de novos perfis é restrita a administradores.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
