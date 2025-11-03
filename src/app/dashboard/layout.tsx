"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Briefcase, FileText, LogOut, Receipt, User, UserPlus, Users, Home } from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const Logo = () => (
    <Link href="/dashboard" className="flex items-center gap-2 px-2" aria-label="Melo Gestão Administrativa">
      <Image src="/logo.png" alt="Melo Gestão Administrativa Logo" width={180} height={40} />
    </Link>
  );

// This is a mock. In a real app, you'd get this from user authentication.
const userProfile = {
  name: "Administrador",
  email: "admin@email.com",
  role: "admin", // 'admin' or 'client'
};

const isAdmin = userProfile.role === 'admin';


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find((p) => p.id === "user-avatar");

  let menuItems: { href: string; label: string; icon: React.ElementType }[] = [];

  if (isAdmin) {
    menuItems = [
        { href: "/dashboard/inicio", label: "Início", icon: Home },
        { href: "/dashboard/documentos", label: "Documentos", icon: FileText },
        { href: "/dashboard/clientes", label: "Clientes", icon: Users },
        { href: "/dashboard/colegas", label: "Colegas", icon: Briefcase },
        { href: "/dashboard/novo-perfil", label: "Novo Perfil", icon: UserPlus }
    ];
  } else {
    menuItems = [
        { href: "/dashboard", label: "Avisos", icon: Bell },
        { href: "/dashboard/documentos", label: "Documentos", icon: FileText },
        { href: "/dashboard/boletos", label: "Boletos", icon: Receipt }
    ];
  }

  // Set a default page for admins if they land on the root dashboard
  const defaultAdminHref = isAdmin ? '/dashboard/inicio' : '/dashboard';

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex h-16 items-center justify-between">
            <Logo />
            <SidebarTrigger className="hidden group-data-[collapsible=icon]:flex" />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href || (pathname === '/dashboard' && item.href === defaultAdminHref)}
                  tooltip={item.label}
                >
                  <Link href={item.href === '/dashboard' ? defaultAdminHref : item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="group/menu-item relative flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={userAvatar?.imageUrl} alt="User avatar" />
                  <AvatarFallback>C</AvatarFallback>
                </Avatar>
                <div className="flex flex-col truncate">
                  <span className="font-medium">{userProfile.name}</span>
                  <span className="text-xs text-sidebar-foreground/70">
                    {userProfile.email}
                  </span>
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" className="w-56">
              <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sair</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-6 md:justify-end">
          <SidebarTrigger className="md:hidden" />
          <h1 className="font-headline text-2xl font-semibold md:hidden">
            {menuItems.find((item) => item.href === pathname)?.label ||
              "Dashboard"}
          </h1>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
