/** Los precios se guardan en centavos. El plugin llama `priceInARS` al campo. */
export const ARS = { code: 'ARS', decimals: 2, label: 'Pesos', symbol: '$' }
export const MONEDAS = { defaultCurrency: 'ARS', supportedCurrencies: [ARS] }

/** 4500000 → "$ 45.000"; los centavos sólo aparecen si los hay. */
export function precio(centavos: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: centavos % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(centavos / 100)
}
