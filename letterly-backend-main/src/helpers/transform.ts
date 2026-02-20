export const transformArrayFromString = ({
  value,
}: {
  value: unknown;
}): number[] | any => {
  const flatten = (input: unknown): unknown[] => {
    if (Array.isArray(input)) {
      return input.reduce<unknown[]>(
        (acc, item) => acc.concat(flatten(item)),
        [],
      );
    }
    return [input];
  };

  const toNumberArray = (input: unknown[]): number[] =>
    input
      .map((v) => (typeof v === 'string' ? v.trim() : v))
      .map((v) => Number(v))
      .filter((n) => !Number.isNaN(n));

  // Handle string values that might be JSON (e.g., "[1,2]" or "[[8]]")
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      return toNumberArray(flatten(parsed));
    } catch {
      const single = Number(value);
      return Number.isNaN(single) ? [] : [single];
    }
  }

  // Handle arrays, including nested arrays (e.g., [["8"]])
  if (Array.isArray(value)) {
    return toNumberArray(flatten(value));
  }

  // Fallback: return as-is
  return value;
};
