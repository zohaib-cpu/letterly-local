import { InternalServerErrorException } from '@nestjs/common';
import * as crypto from 'crypto';

const ENCRYPTION_CONFIG = {
  ALGORITHM: 'aes-256-cbc',
  IV_LENGTH: 16,
  DEFAULT_KEY:
    '726d4903964081680ab620839f6dd809caad7053bf0803df2fd873fce4454798',
} as const;

const ENCRYPTION_KEY = Buffer.from(
  process.env.ENCRYPTION_KEY || ENCRYPTION_CONFIG.DEFAULT_KEY,
  'hex',
);

export function encrypt(text: string): string {
  const iv: Buffer = crypto.randomBytes(ENCRYPTION_CONFIG.IV_LENGTH);
  const cipher: crypto.Cipher = crypto.createCipheriv(
    ENCRYPTION_CONFIG.ALGORITHM,
    ENCRYPTION_KEY,
    iv,
  );

  const encryptedBuffer: Buffer = Buffer.concat([
    cipher.update(text),
    cipher.final(),
  ]);

  return `${iv.toString('hex')}:${encryptedBuffer.toString('hex')}`;
}

export function decrypt(encryptedText: string | null): string {
  if (!encryptedText) {
    return null;
  }

  try {
    const [ivHex, encryptedHex] = encryptedText.split(':');

    if (!ivHex || !encryptedHex) {
      throw new InternalServerErrorException('Invalid encrypted text format');
    }

    const iv: Buffer = Buffer.from(ivHex, 'hex');
    const encrypted: Buffer = Buffer.from(encryptedHex, 'hex');

    const decipher: crypto.Decipher = crypto.createDecipheriv(
      ENCRYPTION_CONFIG.ALGORITHM,
      ENCRYPTION_KEY,
      iv,
    );

    const decryptedBuffer: Buffer = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]);

    return decryptedBuffer.toString();
  } catch (error) {
    if (error instanceof InternalServerErrorException) {
      throw error;
    }
    // Log the actual error for debugging
    console.error('Decryption error details:', {
      message: error?.message,
      code: (error as any)?.code,
      errno: (error as any)?.errno,
      stack: (error as any)?.stack?.split('\n').slice(0, 3).join('\n'),
    });
    throw new InternalServerErrorException(
      `Invalid encrypted text format: ${error?.message || 'Unknown error'}`,
    );
  }
}

export function maskSensitiveValue(value: string): string {
  if (!value) return value;

  return value.length > 4
    ? `${value.slice(0, 4)}*****`
    : `${value.slice(0, 2)}*******`;
}
// decrypt based on object input
export function decryptObjectValues<
  T extends Record<string, any> | Array<Record<string, any>>,
>(input: T, mask: boolean = false): T {
  if (Array.isArray(input)) {
    return input.map((item) => {
      if (
        item &&
        typeof item === 'object' &&
        'value' in item &&
        'secret' in item
      ) {
        const result = { ...item };
        if (result.secret === true && typeof result.value === 'string') {
          try {
            result.value = mask
              ? maskSensitiveValue(result.value)
              : decrypt(result.value);
          } catch (error) {
            // Keep original value if decryption fails
          }
        }
        return result;
      }
      return decryptObjectValues(item, mask);
    }) as T;
  }

  if (typeof input !== 'object' || input === null) {
    return input;
  }

  const result = { ...input };

  for (const key in result) {
    if (Object.prototype.hasOwnProperty.call(result, key)) {
      const item = result[key];
      if (
        item &&
        typeof item === 'object' &&
        'value' in item &&
        'secret' in item
      ) {
        if (item.secret === true && typeof item.value === 'string') {
          try {
            item.value = mask
              ? maskSensitiveValue(item.value)
              : decrypt(item.value);
          } catch (error) {
            // Keep original value if decryption fails
          }
        }
      } else if (item && typeof item === 'object') {
        result[key] = decryptObjectValues(item, mask);
      }
    }
  }

  return result;
}
