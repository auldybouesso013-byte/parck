export type DemoRole = "proprietaire" | "admin" | "chauffeur";

export type DemoSession = {
  name: string;
  email: string;
  role: DemoRole;
};

export const demoAccounts: Array<DemoSession & { password: string }> = [
  {
    name: "Jean Mbongo",
    email: "proprietaire@demo.mopilagest.com",
    password: "Mopila2026!",
    role: "proprietaire",
  },
  {
    name: "Marie Nguesso",
    email: "admin@demo.mopilagest.com",
    password: "Mopila2026!",
    role: "admin",
  },
  {
    name: "Patrick Mbemba",
    email: "chauffeur@demo.mopilagest.com",
    password: "Mopila2026!",
    role: "chauffeur",
  },
];

export const demoSessionKey = "mopilagest-demo-session";

export function homeForRole(role: DemoRole) {
  return `/${role}/dashboard`;
}
