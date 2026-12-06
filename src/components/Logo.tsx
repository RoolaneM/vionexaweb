/**
 * Logótipo oficial BUDGETDEVELOP.
 * - logo.png: versão para fundos claros (wordmark azul-marinho)
 * - logo-light.png: versão para fundos escuros (wordmark branco)
 * Ambas são renderizadas; o CSS mostra a adequada ao contexto.
 */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <img className="logo__img--dark" src="/brand/logo.png" alt="BUDGETDEVELOP" width={596} height={132} />
      <img className="logo__img--light" src="/brand/logo-light.png" alt="BUDGETDEVELOP" width={596} height={132} />
    </span>
  );
}
