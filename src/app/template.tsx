/** Re-monta a cada navegação: aplica uma transição suave entre páginas. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
