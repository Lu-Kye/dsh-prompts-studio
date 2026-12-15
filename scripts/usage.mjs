// A shared generation reports one total. Keep the batch size with the counts
// so a batch can never be presented as measured per-item usage.
export function validateUsage(usage, id) {
  if (usage == null) return;
  const allowed = [
    "inputTokens",
    "cachedInputTokens",
    "outputTokens",
    "batchSize",
  ];
  if (
    typeof usage !== "object" ||
    Array.isArray(usage) ||
    Object.keys(usage).some((key) => !allowed.includes(key))
  )
    throw Error("Unexpected usage fields: " + id);
  const { inputTokens, cachedInputTokens, outputTokens, batchSize } = usage;
  const validCount = (n) => Number.isSafeInteger(n) && n >= 0;
  if (
    !validCount(inputTokens) ||
    !validCount(outputTokens) ||
    !validCount(inputTokens + outputTokens) ||
    !validCount(batchSize) ||
    batchSize === 0 ||
    (cachedInputTokens != null &&
      (!validCount(cachedInputTokens) || cachedInputTokens > inputTokens))
  )
    throw new Error("Invalid generation usage: " + id);
}
