import { secureEncrypt, secureDecrypt, isCryptoAvailable } from './secureEncryption';
import { getUserId } from './secureKey';
import { encryptData as legacyEncrypt, decryptData as legacyDecrypt } from './legacyEncryption';

// Main encryption function with automatic fallback
export async function encryptData(data: any): Promise<string> {
  try {
    if (isCryptoAvailable()) {
      const userId = getUserId();
      return await secureEncrypt(data, userId);
    } else {
      console.warn('Web Crypto API not available, using legacy encryption');
      return legacyEncrypt(data);
    }
  } catch (error) {
    console.error('Encryption failed, falling back to legacy:', error);
    return legacyEncrypt(data);
  }
}

// Main decryption function with automatic fallback
export async function decryptData(encryptedData: string): Promise<any> {
  if (!encryptedData) return null;
  
  try {
    // Try to detect if this is secure encrypted data (JSON format)
    const parsed = JSON.parse(encryptedData);
    if (parsed.iv && parsed.data) {
      // This is secure encrypted data
      if (isCryptoAvailable()) {
        const userId = getUserId();
        return await secureDecrypt(encryptedData, userId);
      }
    }
  } catch (error) {
    // Not JSON format, likely legacy encrypted
  }
  
  // Fall back to legacy decryption
  return legacyDecrypt(encryptedData);
}