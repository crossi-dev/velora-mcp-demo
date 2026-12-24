import assert from "node:assert/strict";
import { test } from "node:test";
import { validateCuit } from "../lib/shared/validate-cuit.ts";

test("accepts a correct number in any format", () => {
  for (const input of ["20-12345678-6", "20 12345678 6", "20123456786"]) {
    const result = validateCuit(input);
    assert.equal(result.valid, true, input);
    assert.equal(result.formatted, "20-12345678-6");
  }
});

// Both numbers come from the doctest of python-stdnum's stdnum/ar/cuit.py.
test("agrees with python-stdnum's published examples", () => {
  assert.equal(validateCuit("20-05536168-2").valid, true);
  assert.equal(validateCuit("20267565392").valid, false);
  assert.match(validateCuit("20267565392").error, /Esperado 3, recibido 2/);
});

test("accepts exactly one check digit for each 10-digit base", () => {
  for (const prefix of ["20", "21", "22", "23", "24", "27", "30", "33", "34"]) {
    const accepted = [...Array(10).keys()].filter((d) => validateCuit(`${prefix}12345678${d}`).valid);
    assert.equal(accepted.length, 1, `prefix ${prefix}: ${accepted}`);
  }
});

test("maps 11 to 0 and 10 to 9", () => {
  // Weighted sum of 2000000001 is 5*2 + 2*1 = 12, remainder 1, so 11 - 1 = 10.
  assert.equal(validateCuit("20-00000001-9").valid, true);
  // Weighted sum of 2000000006 is 5*2 + 2*6 = 22, remainder 0, so 11 - 0 = 11.
  assert.equal(validateCuit("20-00000006-0").valid, true);
});

test("rejects every single-digit typo in a valid number", () => {
  const good = "20123456786";
  for (let i = 0; i < good.length; i++) {
    for (let d = 0; d <= 9; d++) {
      const typo = good.slice(0, i) + d + good.slice(i + 1);
      if (typo !== good) assert.equal(validateCuit(typo).valid, false, typo);
    }
  }
});

test("explains wrong length and unknown prefix", () => {
  assert.match(validateCuit("").error, /11 dígitos; recibí 0/);
  assert.match(validateCuit("2012345678").error, /11 dígitos; recibí 10/);
  assert.match(validateCuit("99-12345678-0").error, /Prefijo 99 no reconocido/);
});

test("prefixes 23 and 24 are natural persons, not foreigners", () => {
  assert.equal(validateCuit("23-12345678-0").personType, "fisica");
  assert.equal(validateCuit("24-12345678-0").personType, "fisica");
});
