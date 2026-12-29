import { describe, expect, it } from "vitest";
import { dirhamsVersCentimes, formatPrix } from "./formatPrix";
import {
  estCodePostalValide,
  estTelephoneMarocValide,
  validerLuhn,
} from "./validation";

describe("utils/formatPrix", () => {
  it("convertit correctement les dirhams en centimes entiers", () => {
    expect(dirhamsVersCentimes("249,90")).toBe(24990);
    expect(dirhamsVersCentimes("35")).toBe(3500);
    expect(dirhamsVersCentimes("12.5")).toBe(1250);
    expect(Number.isNaN(dirhamsVersCentimes("abc"))).toBe(true);
  });

  it("formate un prix en centimes en MAD", () => {
    const formate = formatPrix(24900);
    expect(formate).toContain("249");
    expect(formate).toContain("MAD");
  });
});

describe("utils/validation", () => {
  it("valide les téléphones marocains", () => {
    expect(estTelephoneMarocValide("0612345678")).toBe(true);
    expect(estTelephoneMarocValide("0712345678")).toBe(true);
    expect(estTelephoneMarocValide("0512345678")).toBe(true);
    expect(estTelephoneMarocValide("0412345678")).toBe(false);
    expect(estTelephoneMarocValide("061234")).toBe(false);
  });

  it("valide les codes postaux 5 chiffres", () => {
    expect(estCodePostalValide("10000")).toBe(true);
    expect(estCodePostalValide("1000")).toBe(false);
  });

  it("valide les numéros de carte avec Luhn", () => {
    expect(validerLuhn("4242 4242 4242 4242")).toBe(true);
    expect(validerLuhn("4242 4242 4242 4243")).toBe(false);
  });
});
