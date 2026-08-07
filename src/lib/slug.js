export function slugFor(promo) {
  // Товар из базы уже несёт slug; у запасного каталога из content.js его нет — берём из id.
  return promo.slug ?? promo.id.replace(/^promo-/, '');
}
