import fs from "node:fs";
import path from "node:path";

export interface CatalogTemplateItem {
  id: string;
  category: "onboarding" | "governance" | "operations" | "engineering";
  slaHours: number;
  steps: number;
  status: "active" | "draft";
  updatedAt: string;
  en: {
    name: string;
    categoryLabel: string;
    summary: string;
    ownerRole: string;
  };
  hi: {
    name: string;
    categoryLabel: string;
    summary: string;
    ownerRole: string;
  };
}

export interface WorkspaceCatalogSnapshot {
  catalogVersion: string;
  updatedAt: string;
  notice: string;
  templates: CatalogTemplateItem[];
  serverReadAtUtc: string;
}

const DEFAULT_CATALOG_PATH = path.join(process.cwd(), "src", "data", "workspaceCatalog.json");

/**
 * Reads live catalog data from disk on each SSR request (no module caching).
 * Updating workspaceCatalog.json is immediately reflected on the next HTTP request
 * without rebuilding the Next.js bundle.
 */
export function readLiveWorkspaceCatalog(): WorkspaceCatalogSnapshot {
  const targetPath = process.env.FLOWPILOT_CATALOG_PATH || DEFAULT_CATALOG_PATH;
  const raw = fs.readFileSync(/*turbopackIgnore: true*/ targetPath, "utf8");
  const parsed = JSON.parse(raw) as Omit<WorkspaceCatalogSnapshot, "serverReadAtUtc">;
  return {
    ...parsed,
    serverReadAtUtc: new Date().toISOString(),
  };
}
