import CryptoJS from "crypto-js";

export function encryption(data: any, secret: string) {
  const text = JSON.stringify(data);
  return CryptoJS.AES.encrypt(text, secret).toString();
}

export function decryption(text: string, secret: string) {
  const bytes = CryptoJS.AES.decrypt(text, secret);
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
}

export function generateSalt(length: number = 128) {
  return CryptoJS.lib.WordArray.random(length / 8);
}

export function generateKey(
  password: string,
  salt: string,
  iterations: number = 1000,
  hasher = CryptoJS.algo.SHA256
) {
  return CryptoJS.PBKDF2(password, salt, {
    keySize: 256 / 32,
    iterations,
    hasher,
  });
}

/**
 * Generate a SHA256 hash for a string
 * 
 * @param message 
 * @returns string
 */
export function hashSHA256(message: string): string {
  return CryptoJS.SHA256(message).toString();
}
