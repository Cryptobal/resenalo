export const OrgSegment = {
  ONLINE: "ONLINE",
  PHYSICAL: "PHYSICAL",
  BOTH: "BOTH",
} as const;

export type OrgSegment = (typeof OrgSegment)[keyof typeof OrgSegment];

export const ORG_SEGMENTS = [
  {
    value: OrgSegment.ONLINE,
    label: "Tienda online",
    description: "Invitaciones automáticas después de cada venta.",
  },
  {
    value: OrgSegment.PHYSICAL,
    label: "Local físico",
    description: "Placa NFC/QR para que el cliente deje reseña en el local.",
  },
  {
    value: OrgSegment.BOTH,
    label: "Ambos",
    description: "Tienda online y local físico en el mismo comercio.",
  },
] as const;

export function parseOrgSegment(value: string): OrgSegment {
  if (value === OrgSegment.ONLINE || value === OrgSegment.PHYSICAL || value === OrgSegment.BOTH) {
    return value;
  }
  throw new Error("Segmento inválido");
}
