
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Upload, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

type ProfileType = 'cliente' | 'admin';
type AdminRole = 'principal' | 'admin' | 'viewer';
type SecondaryActivity = { id: number; activity: string; cnae: string };

export default function NovoPerfilPage() {
  const [profileType, setProfileType] = useState<ProfileType>('cliente');
  const [adminRole, setAdminRole] = useState<AdminRole>('admin');
  const [secondaryActivities, setSecondaryActivities] = useState<SecondaryActivity[]>([
    { id: 1, activity: '', cnae: '' },
  ]);
  const [password, setPassword] = useState('');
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
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password);

    if (password.length < minLength) {
      return `A senha deve ter no mínimo ${minLength} caracteres.`;
    }
    if (!hasUpperCase) {
      return 'A senha deve conter pelo menos uma letra maiúscula.';
    }
    if (!hasLowerCase) {
      return 'A senha deve conter pelo menos uma letra minúscula.';
    }
    if (!hasNumber) {
      return 'A senha deve conter pelo menos um número.';
    }
    if (!hasSpecialChar) {
      return 'A senha deve conter pelo menos um caractere especial (ex: !@#$%).';
    }
    return '';
  };
  
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    if (passwordError) {
      setPasswordError(validatePassword(newPassword));
    }
  };
  
  const handlePasswordBlur = () => {
      setPasswordError(validatePassword(password));
  };


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validatePassword(password);
    if (validationError) {
      setPasswordError(validationError);
      return;
    }
    // TODO: Add actual form submission logic here
    console.log('Formulário enviado com sucesso!');
    // Reset form or navigate away
  };


  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">
          Criar Novo Perfil
        </h1>
        <p className="text-muted-foreground">
          Preencha os dados abaixo para cadastrar um novo perfil.
        </p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label>Tipo de Perfil</Label>
              <RadioGroup
                value={profileType}
                onValueChange={(value: string) => setProfileType(value as ProfileType)}
                className="flex items-center gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cliente" id="r-cliente" />
                  <Label htmlFor="r-cliente" className="font-normal">
                    Cliente
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="admin" id="r-admin" />
                  <Label htmlFor="r-admin" className="font-normal">
                    Administrador
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {profileType === 'cliente' ? (
              <>
                <div className='md:col-span-2 space-y-4'>
                    <Separator />
                    <h3 className='text-lg font-medium text-foreground'>Informações da Empresa</h3>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nome-fantasia">Nome Fantasia</Label>
                  <Input id="nome-fantasia" placeholder="Ex: Melo Gestão" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="razao-social">Razão Social</Label>
                  <Input
                    id="razao-social"
                    placeholder="Ex: Melo Gestão Administrativa LTDA"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cnpj">CNPJ</Label>
                  <Input id="cnpj" placeholder="00.000.000/0001-00" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="telefone">Telefone</Label>
                  <Input id="telefone" type="tel" placeholder="(00) 00000-0000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="data-fundacao">Data de Fundação</Label>
                  <Input id="data-fundacao" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="contato@empresa.com"
                  />
                </div>

                <div className='md:col-span-2 space-y-4'>
                    <Separator />
                    <h3 className='text-lg font-medium text-foreground'>Endereço</h3>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="logradouro">Logradouro</Label>
                  <Input
                    id="logradouro"
                    placeholder="Rua, Avenida, Praça..."
                  />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="numero">Número</Label>
                  <Input id="numero" placeholder="Ex: 123" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="cep">CEP</Label>
                  <Input id="cep" placeholder="00000-000" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="complemento">Complemento</Label>
                  <Input id="complemento" placeholder="Apto, Bloco, etc." />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="cidade">Cidade</Label>
                  <Input id="cidade" placeholder="Ex: São Paulo" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="estado">Estado</Label>
                  <Input id="estado" placeholder="Ex: SP" />
                </div>

                <div className='md:col-span-2 space-y-4'>
                    <Separator />
                    <h3 className='text-lg font-medium text-foreground'>Atividades</h3>
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="atividade">Atividade</Label>
                  <Textarea id="atividade" placeholder="Descreva as principais atividades da empresa..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="principal">Principal</Label>
                  <Input id="principal" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cnae">CNAE</Label>
                  <Input id="cnae" />
                </div>
                
                <div className="md:col-span-2 space-y-4">
                  <Label className='text-base font-medium text-foreground'>Secundária</Label>
                  {secondaryActivities.map((activity, index) => (
                    <div key={activity.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-2 items-end">
                       <div className="space-y-2">
                         {index === 0 && <Label htmlFor={`secundaria-atividade-${activity.id}`} className='text-xs text-muted-foreground'>Atividade</Label>}
                         <Input id={`secundaria-atividade-${activity.id}`} />
                       </div>
                       <div className="space-y-2">
                         {index === 0 && <Label htmlFor={`secundaria-cnae-${activity.id}`} className='text-xs text-muted-foreground'>CNAE</Label>}
                         <Input id={`secundaria-cnae-${activity.id}`} />
                       </div>
                       <div className="flex gap-2">
                        {index === secondaryActivities.length - 1 && (
                            <Button type="button" size="icon" variant="outline" onClick={addSecondaryActivity}>
                                <Plus className="h-4 w-4" />
                                <span className="sr-only">Adicionar atividade secundária</span>
                            </Button>
                        )}
                        {secondaryActivities.length > 1 && (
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
                    <Separator />
                    <h3 className='text-lg font-medium text-foreground'>Representante Legal</h3>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="representante-nome">
                    Nome
                  </Label>
                  <Input
                    id="representante-nome"
                    placeholder="Nome completo do representante"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="representante-cpf">CPF</Label>
                  <Input id="representante-cpf" placeholder="000.000.000-00" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="representante-email">
                    Email
                  </Label>
                  <Input
                    id="representante-email"
                    type="email"
                    placeholder="representante@email.com"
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
                  />
                </div>
                
                <div className='md:col-span-2 space-y-4'>
                    <Separator />
                    <h3 className='text-lg font-medium text-foreground'>Logo da Empresa</h3>
                </div>

                <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="logo">Arquivo da Logo</Label>
                    <div className="flex items-center gap-4">
                        <Input id="logo" type="file" className="flex-1" accept="image/jpeg,image/png,application/pdf,image/jpg" />
                        <Button type="button" variant="outline">
                            <Upload className="mr-2 h-4 w-4" />
                            Enviar
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Arquivos permitidos: JPEG, PNG, PDF, JPG.
                    </p>
                </div>
              </>
            ) : (
              <>
                <div className='md:col-span-2 space-y-4'>
                    <Separator />
                    <h3 className='text-lg font-medium text-foreground'>Informações do Administrador</h3>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="admin-nome">Nome</Label>
                  <Input id="admin-nome" placeholder="Nome completo" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Função</Label>
                  <RadioGroup
                    value={adminRole}
                    onValueChange={(value: string) => setAdminRole(value as AdminRole)}
                    className="flex items-center gap-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="principal" id="r-principal" />
                      <Label htmlFor="r-principal" className="font-normal">
                        Administrador Principal
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="admin" id="r-admin-role" />
                      <Label htmlFor="r-admin-role" className="font-normal">
                        Administrador
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="viewer" id="r-viewer" />
                      <Label htmlFor="r-viewer" className="font-normal">
                        Visualizador
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-cpf">CPF</Label>
                  <Input id="admin-cpf" placeholder="000.000.000-00" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="admin-nascimento">Data de Nascimento</Label>
                  <Input id="admin-nascimento" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Email</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="admin@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-telefone">Telefone</Label>
                  <Input
                    id="admin-telefone"
                    type="tel"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </>
            )}

            <div className='md:col-span-2 space-y-4'>
                <Separator />
                <h3 className='text-lg font-medium text-foreground'>Acesso ao Sistema</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="usuario">Usuário</Label>
              <Input id="usuario" placeholder="Nome de usuário para login" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="senha">Senha</Label>
              <Input 
                id="senha" 
                type="password" 
                placeholder="Crie uma senha forte" 
                value={password}
                onChange={handlePasswordChange}
                onBlur={handlePasswordBlur}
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


            <div className="flex justify-end md:col-span-2">
              <Button type="submit">Cadastrar Perfil</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

    