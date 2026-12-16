/** Decimales con coma, como se escriben en Argentina: 2.5 → "2,5". Con el punto
 *  como separador de miles, "2.5" se podría leer mal al lado de "2.500". */
export const decimal = (n: string | number): string => String(n).replace(".", ",");
