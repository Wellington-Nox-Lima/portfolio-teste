import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="not-found-page">
      <header className="header">
        <div className="wrap header-inner">
          <Link className="brand" href="/" aria-label="Wellington Lima, início">
            <span className="brand-mark">w.</span><span>Wellington Lima</span>
          </Link>
        </div>
      </header>
      <main className="not-found wrap">
        <p className="eyebrow">ERRO 404</p>
        <h1>Essa página não foi encontrada.</h1>
        <p>O endereço pode ter mudado ou não existir. Você pode voltar ao início e continuar explorando.</p>
        <Link className="button not-found-link" href="/">Voltar ao início <ArrowRight size={18} aria-hidden="true" /></Link>
      </main>
    </div>
  );
}
