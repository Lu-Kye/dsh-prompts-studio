import { validateUsage } from "./usage.mjs";

const fields = ["model", "effort", "skills", "size", "output", "usage"];
const hashes = ["inputHash", "previewHash", "videoHash"];
const slug = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/;

function checkKeys(value, allowed, label, id) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    Object.keys(value).some((key) => !allowed.includes(key))
  )
    throw Error(`Unexpected ${label} fields: ${id}`);
}

// Validate both at ingestion and before bundling hand-edited JSON. Never
// echo rejected values or field names, which may themselves be private.
export function validateMetadata(meta, id, { recorded = false } = {}) {
  checkKeys(meta, recorded ? [...fields, ...hashes] : fields, "metadata", id);
  const { model, effort, skills, size, output, usage } = meta;
  const validName = (value) => typeof value === "string" && slug.test(value);
  if (
    !validName(model) ||
    !validName(effort) ||
    !(skills === null || (Array.isArray(skills) && skills.every(validName))) ||
    typeof size !== "string" ||
    !/^[1-9]\d{0,4} × [1-9]\d{0,4}$/.test(size) ||
    typeof output !== "string" ||
    !output.trim() ||
    output.length > 120 ||
    /[\p{C}@\\]|:\/\/|(?:^|\s)\/[\w.]/u.test(output)
  )
    throw Error("Invalid public metadata: " + id);
  validateUsage(usage, id);
  if (recorded) {
    for (const key of hashes) {
      if (key === "videoHash" && !Object.hasOwn(meta, key)) continue;
      if (typeof meta[key] !== "string" || !/^[a-f0-9]{64}$/.test(meta[key]))
        throw Error("Invalid media or input hash: " + id);
    }
  }
}

export function validateItem(item) {
  checkKeys(
    item,
    ["id", "title", "category", "tags", "source", "brief"],
    "catalog",
    "item",
  );
  if (
    typeof item.id !== "string" ||
    !/^[a-z][a-z0-9-]*$/.test(item.id) ||
    ![item.title, item.category, item.brief].every(
      (v) => typeof v === "string",
    ) ||
    !(
      item.source === null ||
      (typeof item.source === "string" && /^https:\/\//.test(item.source))
    ) ||
    !Array.isArray(item.tags) ||
    !item.tags.every((tag) => typeof tag === "string")
  )
    throw Error("Invalid catalog entry");
}
