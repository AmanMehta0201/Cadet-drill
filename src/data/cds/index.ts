import type { CdsChapter, CdsManifest } from "./types";
import manifestData from "./manifest.json";

export const cdsManifest = manifestData as CdsManifest;
export const cdsChapters = cdsManifest.chapters;

const loaders: Record<string, () => Promise<{ default: CdsChapter }>> = {
  "algebraic-operations": () => import("./algebraic-operations.json"),
  "angles-trigonometric-ratios": () => import("./angles-trigonometric-ratios.json"),
  "area-perimeter-plane-figures": () => import("./area-perimeter-plane-figures.json"),
  "circle": () => import("./circle.json"),
  "compound-interest": () => import("./compound-interest.json"),
  "decimal-fractions": () => import("./decimal-fractions.json"),
  "hcf-lcm-of-numbers": () => import("./hcf-lcm-of-numbers.json"),
  "hcf-lcm-of-polynomials": () => import("./hcf-lcm-of-polynomials.json"),
  "height-and-distance": () => import("./height-and-distance.json"),
  "linear-equations": () => import("./linear-equations.json"),
  "lines-and-angles": () => import("./lines-and-angles.json"),
  "logarithm": () => import("./logarithm.json"),
  "number-system": () => import("./number-system.json"),
  "percentage": () => import("./percentage.json"),
  "profit-and-loss": () => import("./profit-and-loss.json"),
  "quadratic-equations-inequalities": () => import("./quadratic-equations-inequalities.json"),
  "quadrilateral-polygon": () => import("./quadrilateral-polygon.json"),
  "ratio-and-proportion": () => import("./ratio-and-proportion.json"),
  "rational-expressions": () => import("./rational-expressions.json"),
  "sequence-and-series": () => import("./sequence-and-series.json"),
  "set-theory": () => import("./set-theory.json"),
  "simple-interest": () => import("./simple-interest.json"),
  "square-roots-cube-roots": () => import("./square-roots-cube-roots.json"),
  "statistics": () => import("./statistics.json"),
  "surface-area-volume-solids": () => import("./surface-area-volume-solids.json"),
  "time-and-distance": () => import("./time-and-distance.json"),
  "time-and-work": () => import("./time-and-work.json"),
  "triangles": () => import("./triangles.json"),
};

export async function loadCdsChapter(slug: string): Promise<CdsChapter | null> {
  const load = loaders[slug];
  if (!load) return null;
  const module = await load();
  return module.default as CdsChapter;
}
