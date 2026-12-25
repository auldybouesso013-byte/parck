import Link from "next/link";
import { ArrowLeft, CarFront, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f5f7] px-5 py-10">
      <section className="w-full max-w-md rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm sm:p-9">
        <Link href="/connexion" className="mb-8 inline-flex items-center gap-3">
          <span className="gold-gradient flex h-10 w-10 items-center justify-center rounded-xl text-[#111827]"><CarFront size={22}/></span>
          <span className="text-base font-bold">MopilaGest</span>
        </Link>
        <h1 className="text-2xl font-bold">Mot de passe oublié ?</h1>
        <p className="mt-2 text-sm leading-6 text-gray-500">La récupération de compte sera disponible avec l’authentification réelle. Pour cette démonstration, utilisez un profil de test depuis la connexion.</p>
        <div className="mt-6 flex items-start gap-3 rounded-lg bg-[#fff9e6] p-3 text-xs leading-5 text-[#68520d]"><Mail size={16} className="mt-0.5 shrink-0"/>Aucun e-mail de réinitialisation n’est envoyé en mode démonstration.</div>
        <Link href="/connexion" className="mt-6 flex h-11 items-center justify-center gap-2 rounded-lg bg-[#111827] text-xs font-bold text-white"><ArrowLeft size={15}/>Retour à la connexion</Link>
      </section>
    </main>
  );
}
