export const demoVehicles = [
  { id: "1", plate: "CG 1267 AB", brand: "Toyota", model: "Corolla", type: "Taxi", status: "En circulation", driver: "Jean Moukoko", mileage: "84 320 km", color: "Blanc" },
  { id: "2", plate: "CG 4512 CD", brand: "Hyundai", model: "Accent", type: "Taxi", status: "Disponible", driver: "Non affecté", mileage: "61 900 km", color: "Gris" },
  { id: "3", plate: "CG 7834 EF", brand: "Kia", model: "Rio", type: "Taxi", status: "En panne", driver: "Patrick Mbemba", mileage: "102 410 km", color: "Bleu" },
  { id: "4", plate: "CG 2098 GH", brand: "TVS", model: "HLX 125", type: "Taxi-moto", status: "En circulation", driver: "Aimé Kanga", mileage: "29 780 km", color: "Rouge" },
  { id: "5", plate: "CG 6621 IJ", brand: "Mercedes", model: "Sprinter", type: "Minibus", status: "Maintenance", driver: "Luc Obambi", mileage: "147 200 km", color: "Noir" },
];

export const demoDrivers = [
  { id: "1", name: "Jean Moukoko", phone: "+242 06 123 45 67", status: "Actif", vehicle: "CG 1267 AB", payments: "92%", initials: "JM" },
  { id: "2", name: "Patrick Mbemba", phone: "+242 05 789 11 22", status: "Actif", vehicle: "CG 7834 EF", payments: "68%", initials: "PM" },
  { id: "3", name: "Aimé Kanga", phone: "+242 06 555 30 14", status: "Actif", vehicle: "CG 2098 GH", payments: "100%", initials: "AK" },
  { id: "4", name: "Luc Obambi", phone: "+242 04 234 81 09", status: "En congé", vehicle: "CG 6621 IJ", payments: "84%", initials: "LO" },
];

export const financeRows = [
  { date: "25 déc. 2026", vehicle: "CG 1267 AB", driver: "Jean Moukoko", expected: 15000, received: 15000, balance: 0, status: "Réglé" },
  { date: "25 déc. 2026", vehicle: "CG 7834 EF", driver: "Patrick Mbemba", expected: 15000, received: 9000, balance: 6000, status: "Reliquat" },
  { date: "25 déc. 2026", vehicle: "CG 2098 GH", driver: "Aimé Kanga", expected: 10000, received: 10000, balance: 0, status: "Réglé" },
  { date: "25 déc. 2026", vehicle: "CG 4512 CD", driver: "Non affecté", expected: 15000, received: 0, balance: 15000, status: "En retard" },
];

export const chartData = [
  { name: "20 déc.", recettes: 118000, depenses: 42000 },
  { name: "21 déc.", recettes: 132000, depenses: 51000 },
  { name: "22 déc.", recettes: 126000, depenses: 39000 },
  { name: "23 déc.", recettes: 148000, depenses: 62000 },
  { name: "24 déc.", recettes: 141000, depenses: 47000 },
  { name: "25 déc.", recettes: 156000, depenses: 58000 },
  { name: "26 déc.", recettes: 163000, depenses: 45000 },
];
