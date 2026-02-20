export const PASSWORDS = {
  minLength: 8,
  minSymbols: 1,
  minNumbers: 1,
  minUppercase: 1,
};

export const ACCESS_CODES = {
  minLength: 6,
  maxLength: 15,
};

export const DATE_REGEX = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

export const COLOR_REGEX = /^#([A-Fa-f0-9]{8}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
