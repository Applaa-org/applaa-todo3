// Generate a unique encryption key for each browser/user
// This provides better security than hardcoded keys

const KEY_STORAGE_NAME = 'todo_app_secure_key';

function generateRandomKey(length: number = 32): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function getBrowserFingerprint(): string {
  // Create a basic fingerprint from browser properties
  const fingerprint = [
    navigator.userAgent,
    navigator.language,
    screen.width + 'x' + screen.height,
    new Date().getTimezoneOffset(),
    navigator.hardwareConcurrency || 0,
    navigator.platform || '',
  ].join('|');
  
  return btoa(fingerprint).slice(0, 16); // Use first 16 chars
}

export function getOrCreateSecureKey(): string {
  try {
    // Try to get existing key from sessionStorage (more secure than localStorage)
    let key = sessionStorage.getItem(KEY_STORAGE_NAME);
    
    if (!key) {
      // Generate a new unique key combining random data with browser fingerprint
      const randomPart = generateRandomKey(16);
      const fingerprint = getBrowserFingerprint();
      key = randomPart + fingerprint;
      
      // Store in sessionStorage (cleared when tab closes)
      sessionStorage.setItem(KEY_STORAGE_NAME, key);
    }
    
    return key;
  } catch (error) {
    // Fallback to a generated key if storage is not available
    console.warn('Could not access sessionStorage, using generated key');
    return generateRandomKey(32) + getBrowserFingerprint();
  }
}

export function clearSecureKey(): void {
  try {
    sessionStorage.removeItem(KEY_STORAGE_NAME);
  } catch (error) {
    console.warn('Could not clear secure key');
  }
}

// Get a user-specific identifier for key derivation
export function getUserId(): string {
  // Combine secure key with additional browser info for key derivation
  const secureKey = getOrCreateSecureKey();
  const fingerprint = getBrowserFingerprint();
  return secureKey + fingerprint;
}