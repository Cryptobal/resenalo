import { InvalidOrganizationInputError } from "./errors";
import { parseOrgSegment, type OrgSegment } from "./segment";
import { isValidSlug, slugify } from "./slug";

export const TRIAL_DAYS = 14;

export type CreateOrganizationInput = {
  userId: string;
  name: string;
  slug: string;
  segment: OrgSegment;
};

export function trialEndsAt(from: Date = new Date()): Date {
  return new Date(from.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
}

export function validateOrganizationInput(input: {
  name: string;
  slug: string;
  segment: string;
}): Omit<CreateOrganizationInput, "userId"> {
  const name = input.name.trim();
  if (name.length < 2 || name.length > 80) {
    throw new InvalidOrganizationInputError("El nombre debe tener entre 2 y 80 caracteres");
  }

  const slug = slugify(input.slug.trim() || name);
  if (!isValidSlug(slug)) {
    throw new InvalidOrganizationInputError(
      "El slug debe tener 3–48 caracteres, solo letras minúsculas, números y guiones",
    );
  }

  try {
    return {
      name,
      slug,
      segment: parseOrgSegment(input.segment),
    };
  } catch {
    throw new InvalidOrganizationInputError("Segmento inválido");
  }
}
