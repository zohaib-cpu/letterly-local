/**
 * Random string generator
 */
export const generateRandomString = (
  length = 10,
  {
    withLower = true,
    withNumbers = false,
    withCaps = true,
    withSymbols = false,
  }: {
    withLower?: boolean;
    withNumbers?: boolean;
    withCaps?: boolean;
    withSymbols?: boolean;
  } = {},
): string => {
  const all_caps_alpha = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const all_lower_alpha = [...'abcdefghijklmnopqrstuvwxyz'];
  const all_numbers = [...'0123456789'];
  const all_symbols = [...'!@#$%^&*()_+-={}[]:"|;\'<>?'];

  const base = [
    ...(withLower ? all_lower_alpha : []),
    ...(withNumbers ? all_numbers : []),
    ...(withCaps ? all_caps_alpha : []),
    ...(withSymbols ? all_symbols : []),
  ];

  return [...Array(length)]
    .map(() => base[(Math.random() * base.length) | 0])
    .join('');
};

export const generateCognitoPassword = (): string => {
  // Generate base password with lowercase letters
  let password = generateRandomString(6, {
    withLower: true,
    withNumbers: false,
    withSymbols: false,
    withCaps: false,
  });

  // Add required uppercase letter
  password += generateRandomString(2, {
    withLower: false,
    withNumbers: false,
    withSymbols: false,
    withCaps: true,
  });

  // Add required number
  password += generateRandomString(2, {
    withLower: false,
    withNumbers: true,
    withSymbols: false,
    withCaps: false,
  });

  // Add required symbol
  password += generateRandomString(2, {
    withLower: false,
    withNumbers: false,
    withSymbols: true,
    withCaps: false,
  });

  // Shuffle the password characters
  return password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
};

export const generateUniqueId = (
  minValue: number = 100000000000,
  maxValue: number = 999999999999,
): number => {
  return Math.floor(
    Number(minValue) +
      Math.random() * (Number(maxValue) - Number(minValue) + 1),
  );
};

export const generateCognitoUsername = (
  firstName: string,
  lastName: string,
): string => {
  const cleanName = firstName
    .toLowerCase()
    .trim()
    .replace(/[^A-Za-z0-9]/g, '');
  const cleanSurname = lastName
    .toLowerCase()
    .trim()
    .replace(/[^A-Za-z0-9]/g, '');
  const randomString = generateRandomString(3, {
    withLower: true,
    withNumbers: true,
  });
  return `${cleanName}-${cleanSurname}-${randomString}`;
};

export const toSnakeCase = (input: string): string => {
  return input
    .trim()
    .replace(/[^A-Za-z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .replace(/&/g, 'AND')
    .toUpperCase();
};
