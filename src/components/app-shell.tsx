"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell, ChevronDown, CircleGauge, CarFront, Users, ArrowLeftRight,
  WalletCards, ReceiptText, Wrench, FileText, MapPinned,
  ChartNoAxesCombined, UserCog, CreditCard, Settings, Menu, X, Search,
  Moon, Sun, LogOut, Siren, UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { DemoRole, DemoSession, demoSessionKey, homeForRole } from "@/lib/demo-auth";

type NavItem = { label: string; href: string; icon: typeof CircleGauge };

const ownerItems: NavItem[] = [
  { label: "Tableau de bord", href: "/dashboard", icon: CircleGauge },
  { label: "Véhicules", href: "/vehicles", icon: CarFront },
  { label: "Chauffeurs", href: "/drivers", icon: Users },
  { label: "Affectations", href: "/assignments", icon: ArrowLeftRight },
  { label: "Recettes", href: "/receipts", icon: WalletCards },
  { label: "Versements", href: "/payments", icon: ReceiptText },
  { label: "Dépenses", href: "/expenses", icon: CreditCard },
  { label: "Maintenance", href: "/maintenance", icon: Wrench },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Carte GPS", href: "/gps", icon: MapPinned },
  { label: "Rapports", href: "/reports", icon: ChartNoAxesCombined },
  { label: "Utilisateurs", href: "/users", icon: UserCog },
  { label: "Abonnement", href: "/subscription", icon: CreditCard },
  { label: "Paramètres", href: "/settings", icon: Settings },
];

const adminItems: NavItem[] = ownerItems.filter((item) =>
  ["/dashboard", "/vehicles", "/drivers", "/assignments", "/receipts", "/payments", "/expenses", "/maintenance", "/documents", "/reports"].includes(item.href),
);

const driverItems: NavItem[] = [
  { label: "Mon tableau de bord", href: "/dashboard", icon: CircleGauge },
  { label: "Mon véhicule", href: "/vehicule", icon: CarFront },
  { label: "Mes versements", href: "/versements", icon: WalletCards },
  { label: "Signaler un incident", href: "/incident", icon: Siren },
  { label: "Mon profil", href: "/profil", icon: UserRound },
];

function itemsForRole(role: DemoRole): NavItem[] {
  return role === "proprietaire" ? ownerItems : role === "admin" ? adminItems : driverItems;
}

function roleBase(role: DemoRole) {
  return `/${role}`;
}

function readDemoSession(): DemoSession | null {
  const stored = localStorage.getItem(demoSessionKey);
  if (!stored) return null;
  try {
    const value: unknown = JSON.parse(stored);
    if (
      typeof value === "object" &&
      value !== null &&
      "role" in value &&
      "name" in value &&
      "email" in value &&
      (value.role === "proprietaire" || value.role === "admin" || value.role === "chauffeur") &&
      typeof value.name === "string" &&
      typeof value.email === "string"
    ) {
      return value as DemoSession;
    }
  } catch {
    localStorage.removeItem(demoSessionKey);
  }
  return null;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [session, setSession] = useState<DemoSession | null>(null);
  const [sessionReady, setSessionReady] = useState(false);

  const isPublic = pathname === "/connexion" || pathname === "/mot-de-passe-oublie";

  useEffect(() => {
    if (isPublic) {
      setSessionReady(true);
      return;
    }

    const currentSession = readDemoSession();
    setSession(currentSession);
    setSessionReady(true);
    if (!currentSession) {
      router.replace("/connexion");
      return;
    }

    const roleRoot = roleBase(currentSession.role);
    if (pathname === "/" || pathname === "/dashboard" || pathname === "/vehicles" || pathname === "/drivers" || pathname === "/payments") {
      router.replace(homeForRole(currentSession.role));
      return;
    }
    if (!pathname.startsWith(`${roleRoot}/`)) {
      router.replace(homeForRole(currentSession.role));
      return;
    }

    const permittedPaths = itemsForRole(currentSession.role).map((item) => `${roleRoot}${item.href}`);
    if (!permittedPaths.includes(pathname)) {
      router.replace(homeForRole(currentSession.role));
    }
  }, [isPublic, pathname, router]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  if (isPublic) return <>{children}</>;
  if (!sessionReady || !session) return <div className="min-h-screen bg-[#f4f5f7]" />;

  const items = itemsForRole(session.role);
  const prefix = roleBase(session.role);
  const activeHref = pathname.slice(prefix.length);

  function signOut() {
    localStorage.removeItem(demoSessionKey);
    setSession(null);
    router.replace("/connexion");
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-[#f4f5f7] text-[#171a21] dark:bg-[#111318] dark:text-white">
        {open && <button aria-label="Fermer le menu" className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
        <aside className={`fixed inset-y-0 left-0 z-50 flex w-[252px] flex-col bg-[#111827] text-white transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex h-[72px] items-center justify-between px-5">
            <Link href={homeForRole(session.role)} className="flex items-center gap-3" onClick={() => setOpen(false)}>
              <div className="gold-gradient flex h-10 w-10 items-center justify-center rounded-xl text-[#111827] shadow-lg shadow-yellow-900/20"><CarFront size={22} strokeWidth={2.4}/></div>
              <div><div className="text-[17px] font-bold tracking-tight">MopilaGest</div><div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#d4af37]">Votre flotte</div></div>
            </Link>
            <button className="rounded-lg p-2 text-gray-400 lg:hidden" onClick={() => setOpen(false)} aria-label="Fermer"><X size={20}/></button>
          </div>

          <div className="mx-3 mb-3 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2">
            <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-gray-500">Espace connecté</p>
            <p className="mt-1 text-[11px] font-semibold">{session.role === "proprietaire" ? "Propriétaire" : session.role === "admin" ? "Administrateur" : "Chauffeur"}</p>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-2">
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-500">{session.role === "chauffeur" ? "Mon espace" : "Gestion"}</p>
            <div className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                const active = activeHref === item.href;
                return <Link key={item.href} href={`${prefix}${item.href}`} onClick={() => setOpen(false)} className={`flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition ${active ? "bg-[#d4af37] text-[#111827]" : "text-gray-300 hover:bg-white/[0.06] hover:text-white"}`}><Icon size={18} strokeWidth={active ? 2.4 : 1.8}/><span>{item.label}</span></Link>;
              })}
            </div>
          </nav>

          <div className="border-t border-white/[0.07] p-3">
            <div className="flex items-center gap-3 rounded-lg p-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d4af37] text-xs font-bold text-[#111827]">{session.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
              <div className="min-w-0 flex-1"><div className="truncate text-[12px] font-semibold">{session.name}</div><div className="text-[10px] text-gray-500">{session.role === "chauffeur" ? "Espace chauffeur" : session.role === "admin" ? "Administrateur" : "Propriétaire"}</div></div>
              <button onClick={signOut} className="text-gray-500 hover:text-white" aria-label="Se déconnecter"><LogOut size={17}/></button>
            </div>
            <p className="px-2 pb-1 text-[9px] text-gray-600">Session de démonstration</p>
          </div>
        </aside>

        <div className="lg:pl-[252px]">
          <header className="sticky top-0 z-30 flex h-[72px] items-center border-b border-[#e5e7eb] bg-white/95 px-4 backdrop-blur-md dark:border-white/[0.07] dark:bg-[#171a21]/95 sm:px-6">
            <button className="mr-3 rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden" onClick={() => setOpen(true)} aria-label="Ouvrir le menu"><Menu size={21}/></button>
            {session.role !== "chauffeur" && <div className="hidden max-w-[310px] flex-1 items-center gap-2 rounded-lg border border-[#e5e7eb] bg-[#f8f9fb] px-3 py-2 md:flex dark:border-white/[0.08] dark:bg-white/[0.04]"><Search size={16} className="text-gray-400"/><input className="w-full border-0 bg-transparent text-xs outline-none placeholder:text-gray-400" placeholder="Rechercher un véhicule, un chauffeur..."/></div>}
            <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
              <button onClick={() => setDark((value) => !value)} className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/[0.07]" aria-label="Changer de thème">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
              <div className="relative"><button onClick={() => setNotificationsOpen((value) => !value)} className="relative flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/[0.07]" aria-label="Notifications"><Bell size={18}/><span className="absolute right-[7px] top-[7px] h-1.5 w-1.5 rounded-full bg-[#d4af37] ring-2 ring-white"/></button>
                {notificationsOpen && <div className="absolute right-0 top-12 w-[300px] rounded-xl border border-gray-200 bg-white p-3 shadow-xl dark:border-white/10 dark:bg-[#1d2028]"><div className="mb-2 text-xs font-bold">Notifications</div><div className="rounded-lg bg-[#fff9e6] p-3 text-xs text-[#68520d]">{session.role === "chauffeur" ? "Rappel : votre versement journalier est attendu aujourd’hui." : "3 documents arrivent à expiration dans les 30 jours."}</div></div>}
              </div>
              <button onClick={signOut} className="ml-1 flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold hover:bg-gray-100 dark:hover:bg-white/[0.07]"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e7c85d] text-[11px] font-bold text-[#3d310f]">{session.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span><span className="hidden sm:block">Déconnexion</span><ChevronDown size={14} className="hidden text-gray-400 sm:block"/></button>
            </div>
          </header>
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
