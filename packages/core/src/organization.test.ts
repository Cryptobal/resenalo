import { describe, expect, it, vi } from "vitest";
import { OrgNotFoundError } from "./errors";
import { trialEndsAt, TRIAL_DAYS, validateOrganizationInput } from "./organization";
import { OrgSegment } from "./segment";
import { getOrgOrThrow } from "./server";

describe("trialEndsAt", () => {
  it(`suma ${TRIAL_DAYS} días al trial`, () => {
    const from = new Date("2026-08-21T00:00:00.000Z");
    expect(trialEndsAt(from).toISOString()).toBe("2026-09-04T00:00:00.000Z");
  });
});

describe("validateOrganizationInput", () => {
  it("acepta un alta mínima válida", () => {
    expect(
      validateOrganizationInput({
        name: " Panadería López ",
        slug: "panaderia-lopez",
        segment: OrgSegment.PHYSICAL,
      }),
    ).toEqual({
      name: "Panadería López",
      slug: "panaderia-lopez",
      segment: OrgSegment.PHYSICAL,
    });
  });

  it("genera slug desde el nombre si viene vacío", () => {
    const result = validateOrganizationInput({
      name: "Café Central",
      slug: "  ",
      segment: "ONLINE",
    });
    expect(result.slug).toBe("cafe-central");
  });

  it("rechaza segmento o nombre inválidos", () => {
    expect(() =>
      validateOrganizationInput({ name: "A", slug: "abc", segment: "ONLINE" }),
    ).toThrow(/nombre/);
    expect(() =>
      validateOrganizationInput({
        name: "Tienda",
        slug: "login",
        segment: "ONLINE",
      }),
    ).toThrow(/slug/);
    expect(() =>
      validateOrganizationInput({
        name: "Tienda",
        slug: "mi-tienda",
        segment: "OTRO",
      }),
    ).toThrow(/Segmento/);
  });
});

describe("getOrgOrThrow", () => {
  it("devuelve la org si existe", async () => {
    const org = { id: "org_1", name: "Demo" };
    const db = {
      organization: {
        findUnique: vi.fn().mockResolvedValue(org),
      },
    };

    await expect(getOrgOrThrow(db as never, "org_1")).resolves.toEqual(org);
    expect(db.organization.findUnique).toHaveBeenCalledWith({
      where: { id: "org_1" },
    });
  });

  it("lanza OrgNotFoundError si no existe", async () => {
    const db = {
      organization: {
        findUnique: vi.fn().mockResolvedValue(null),
      },
    };

    await expect(getOrgOrThrow(db as never, "missing")).rejects.toBeInstanceOf(
      OrgNotFoundError,
    );
  });
});
