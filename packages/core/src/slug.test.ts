import { describe, expect, it } from "vitest";
import { isReservedSlug, isValidSlug, slugify } from "./slug";

describe("slugify", () => {
  it("normaliza espacios y mayúsculas", () => {
    expect(slugify("Mi Tienda")).toBe("mi-tienda");
  });

  it("quita acentos y eñes", () => {
    expect(slugify("Café Ñuñoa")).toBe("cafe-nunoa");
  });

  it("colapsa caracteres no alfanuméricos", () => {
    expect(slugify("  Reseñalo!!! 2026  ")).toBe("resenalo-2026");
  });
});

describe("isValidSlug", () => {
  it("acepta slugs simples", () => {
    expect(isValidSlug("mi-tienda")).toBe(true);
    expect(isValidSlug("abc")).toBe(true);
  });

  it("rechaza reservados, cortos o con mayúsculas", () => {
    expect(isValidSlug("login")).toBe(false);
    expect(isValidSlug("r")).toBe(false);
    expect(isValidSlug("ab")).toBe(false);
    expect(isValidSlug("Mi-Tienda")).toBe(false);
    expect(isValidSlug("-hola")).toBe(false);
  });

  it("marca slugs reservados", () => {
    expect(isReservedSlug("dashboard")).toBe(true);
    expect(isReservedSlug("mi-local")).toBe(false);
  });
});
