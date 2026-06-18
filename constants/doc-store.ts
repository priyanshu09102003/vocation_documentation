import { SEED_DOCS } from "./seed-docs";
import type{ DocRow } from "./doc-types";

export function getAllDocs(): DocRow[] {
  return SEED_DOCS;
}

export function getDocBySlug(slug: string): DocRow | undefined {
  return SEED_DOCS.find((d) => d.slug === slug);
}
