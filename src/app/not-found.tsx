import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="page-hero on-dark not-found">
      <div className="container">
        <span className="eyebrow">Erro 404</span>
        <h1>Esta página não foi encontrada.</h1>
        <p className="page-hero__lead">O endereço pode ter mudado ou não existir mais. Que tal recomeçar pela página inicial?</p>
        <div className="page-hero__actions">
          <Link href="/" className="btn btn--primary">
            Ir para o início <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
          </Link>
          <Link href="/contato" className="btn btn--ghost-light">
            Falar com a NEXUM
          </Link>
        </div>
      </div>
    </section>
  );
}
