// lib/shared/validate-cuit.ts — Argentine CUIT/CUIL check-digit validation.
//
// This is the ONLY "pure" (Nivel 1) tool in the demo: it runs the real,
// standard AFIP/ARCA modulo-11 check-digit algorithm against whatever the
// caller passes in. The algorithm and prefix table are public AFIP rules
// (RG 3.795 and related), not proprietary Velora business logic — reimplemented
// here from scratch (not copy-pasted) since this repo has no dependency on
// the private velora-track3-repo codebase.

const PREFIX_TO_PERSON_TYPE: Record<string, string> = {
  "20": "fisica_masculina",
  "21": "fisica",
  "22": "fisica",
  "27": "fisica_femenina",
  "23": "fisica_extranjera",
  "24": "fisica_extranjera",
  "30": "juridica",
  "33": "juridica_alternativa",
  "34": "juridica_alternativa",
};

const CHECK_WEIGHTS = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];

function computeCheckDigit(first10: string): number | null {
  if (!/^\d{10}$/.test(first10)) return null;
  const sum = first10
    .split("")
    .reduce((acc, digit, i) => acc + CHECK_WEIGHTS[i] * Number(digit), 0);
  const remainder = sum % 11;
  if (remainder === 0) return 0;
  if (remainder === 1) return 9;
  return 11 - remainder;
}

function describePersonType(type: string): string {
  switch (type) {
    case "fisica_masculina":
      return "Persona física (masculino).";
    case "fisica_femenina":
      return "Persona física (femenino).";
    case "fisica_extranjera":
      return "Persona física (extranjero o caso especial).";
    case "fisica":
      return "Persona física (CUIL prefijo 21/22).";
    case "juridica":
      return "Persona jurídica.";
    case "juridica_alternativa":
      return "Persona jurídica (prefijo alternativo).";
    default:
      return "Tipo de persona desconocido.";
  }
}

export function validateCuit(rawInput: string) {
  const normalized = (rawInput ?? "").replace(/\D/g, "");

  if (normalized.length !== 11) {
    return {
      valid: false,
      normalized,
      formatted: null,
      prefix: null,
      body: null,
      checkDigit: null,
      personType: "desconocida",
      personTypeDescription: "Tipo de persona desconocido.",
      error: `Debe tener 11 dígitos; recibí ${normalized.length}.`,
    };
  }

  const prefix = normalized.slice(0, 2);
  const body = normalized.slice(2, 10);
  const checkDigit = normalized.slice(10);
  const personType = PREFIX_TO_PERSON_TYPE[prefix] ?? "desconocida";
  const formatted = `${prefix}-${body}-${checkDigit}`;

  if (personType === "desconocida") {
    return {
      valid: false,
      normalized,
      formatted,
      prefix,
      body,
      checkDigit,
      personType,
      personTypeDescription: describePersonType(personType),
      error: `Prefijo ${prefix} no reconocido. Esperado 20/21/22/23/24/27 (persona física) o 30/33/34 (persona jurídica).`,
    };
  }

  const expected = computeCheckDigit(normalized.slice(0, 10));
  const valid = expected !== null && Number(checkDigit) === expected;

  return {
    valid,
    normalized,
    formatted,
    prefix,
    body,
    checkDigit,
    personType,
    personTypeDescription: describePersonType(personType),
    ...(valid ? {} : { error: `Dígito verificador inválido. Esperado ${expected}, recibido ${checkDigit}.` }),
  };
}
