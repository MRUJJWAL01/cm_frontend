export const trimmed = (value) => String(value ?? '').trim();

export const optionalTrimmed = (value) => {
  const result = trimmed(value);
  return result || undefined;
};

export const finiteNumber = (value) => {
  if (value === '' || value === null || value === undefined) return null;
  const number = typeof value === 'number' ? value : Number(String(value).trim());
  return Number.isFinite(number) ? number : null;
};

export const positiveNumber = (value) => {
  const number = finiteNumber(value);
  return number !== null && number > 0 ? number : null;
};

export const nonNegativeNumber = (value) => {
  const number = finiteNumber(value);
  return number !== null && number >= 0 ? number : null;
};

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed(value));

export const compactPayload = (payload) => Object.fromEntries(
  Object.entries(payload).filter(([, value]) => value !== undefined),
);
