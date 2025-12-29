// Legacy XOR encryption for backward compatibility
// This is used as a fallback when Web Crypto API is not available

import { getOrCreateSecureKey } from './secureKey';

function xorEncrypt(text: string, key: string): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(
      text.charCodeAt(i) ^ key.charCodeAt(i % key.length)
    );
  }
  return btoa(result); // Base64 encode to make it storage-safe
}

function xorDecrypt(encryptedText: string, key: string): string {
  try {
    const decoded = atob(encryptedText); // Base64 decode
    let result = '';
    for (let i = 0; i < decoded.length; i++) {
      result += String.fromCharCode(
        decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length)
      );
    }
    return result;
  } catch (error) {
    console.error('Decryption failed:', error);
    return '';
  }
}

export function encryptData(data: any): string {
  const encryptionKey = getOrCreateSecureKey();
  const jsonString = JSON.stringify(data);
  return xorEncrypt(jsonString, encryptionKey);
}

export function decryptData(encryptedData: string): any {
  if (!encryptedData) return null;
  
  try {
    const encryptionKey = getOrCreateSecureKey();
    const decrypted = xorDecrypt(encryptedData, encryptionKey);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('Failed to decrypt data:', error);
    return null;
  }
}