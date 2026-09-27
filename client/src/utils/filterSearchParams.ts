import type { LayerFilters } from "./buildLayerDefinitionExpression";

export function parseFilters(p: URLSearchParams): LayerFilters {
  const list = (k: string) => p.get(k)?.split(",").filter(Boolean);
  const nums = (k: string) =>
    list(k)
      ?.map(Number)
      .filter((n) => Number.isFinite(n));
  const cbsa = Number(p.get("cbsa"));

  return {
    name: p.get("name"),
    city: p.get("city"),
    state: list("state"),
    control: nums("control"),
    highestLevelOffering: nums("hl"),
    beaRegion: nums("bea"),
    instSize: nums("size"),
    cbsaType: Number.isFinite(cbsa) && cbsa > 0 ? cbsa : null,
    locale: nums("locale"),
  };
}

export function serializeFilters(f: LayerFilters): URLSearchParams {
  const p = new URLSearchParams();

  if (f.name) p.set("name", f.name);
  if (f.city) p.set("city", f.city);
  if (f.state?.length) p.set("state", f.state.join(","));
  if (f.control?.length) p.set("control", f.control.join(","));
  if (f.highestLevelOffering?.length)
    p.set("hl", f.highestLevelOffering.join(","));
  if (f.beaRegion?.length) p.set("bea", f.beaRegion.join(","));
  if (f.instSize?.length) p.set("size", f.instSize.join(","));
  if (f.cbsaType) p.set("cbsa", String(f.cbsaType));
  if (f.locale?.length) p.set("locale", f.locale.join(","));

  return p;
}
