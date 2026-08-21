export class OrgNotFoundError extends Error {
  readonly organizationId: string;

  constructor(organizationId: string) {
    super(`Organization no encontrada: ${organizationId}`);
    this.name = "OrgNotFoundError";
    this.organizationId = organizationId;
  }
}

export class SlugTakenError extends Error {
  readonly slug: string;

  constructor(slug: string) {
    super(`El slug "${slug}" ya está en uso`);
    this.name = "SlugTakenError";
    this.slug = slug;
  }
}

export class InvalidOrganizationInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidOrganizationInputError";
  }
}
