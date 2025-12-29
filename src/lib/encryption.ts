// Simple XOR encryption for local storage data
// This provides basic obfuscation - not suitable for highly sensitive data

const ENCRYPTION_KEY = 'todo-app-encryption-key-2024';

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
  const jsonString = JSON.stringify(data);
  return xorEncrypt(jsonString, ENCRYPTION_KEY);
}

export function decryptData(encryptedData: string): any {
  if (!encryptedData) return null;
  
  try {
    const decrypted = xorDecrypt(encryptedData, ENCRYPTION_KEY);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('Failed to decrypt data:', error);
    return null;
  }
}