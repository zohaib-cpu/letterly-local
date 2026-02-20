import { Transform } from 'class-transformer';

export function EncryptedField() {
  return Transform(({ value }) => {
    if (!value) return value;

    return '*'.repeat(Math.floor(Math.random() * 4) + 5);
  });
}
