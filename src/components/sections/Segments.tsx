import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { segments } from "@/content/segments";

/** Blocos editoriais com imagem — composição assimétrica. */
export function Segments() {
  return (
    <section className="section segments" id="publico" aria-labelledby="segments-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <span className="eyebrow reveal">Para quem atendemos</span>
            <h2 id="segments-title" className="section-title reveal" style={{ marginTop: "1rem" }}>
              Entendemos a realidade de cada negócio.
            </h2>
          </div>
          <p className="section-lead reveal">
            Soluções contábeis adaptadas às necessidades de diferentes perfis empresariais.
          </p>
        </div>

        <ul className="seg-grid">
          {segments.map((s, i) => (
            <li key={s.slug} className={`seg-grid__item seg-grid__item--${i + 1} reveal`} style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}>
              <Link href={`/para-quem-atendemos/${s.slug}`} className="seg-card">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  sizes="(min-width: 1000px) 600px, (min-width: 640px) 50vw, 100vw"
                  className="seg-card__img"
                />
                <span className="seg-card__shade" aria-hidden="true" />
                <span className="seg-card__body">
                  <span className="seg-card__label">{s.label}</span>
                  <span className="seg-card__title">{s.title}</span>
                  <span className="seg-card__text">{s.short}</span>
                </span>
                <span className="seg-card__arrow" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
