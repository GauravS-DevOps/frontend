// Simple encryption utilities for storing sensitive data in cookies
// Note: For production, use a more robust encryption library

const ENCRYPTION_KEY = 'app-secret-key-2024'; // In production, use env variable

// Simple XOR encryption (for demo - use AES in production)
export const encrypt = (text: string): string => {
  try {
    const encoded = btoa(
      text
        .split('')
        .map((char, i) =>
          String.fromCharCode(
            char.charCodeAt(0) ^ ENCRYPTION_KEY.charCodeAt(i % ENCRYPTION_KEY.length)
          )
        )
        .join('')
    );
    return encoded;
  } catch {
    return '';
  }
};

export const decrypt = (encoded: string): string => {
  try {
    const decoded = atob(encoded);
    return decoded
      .split('')
      .map((char, i) =>
        String.fromCharCode(
          char.charCodeAt(0) ^ ENCRYPTION_KEY.charCodeAt(i % ENCRYPTION_KEY.length)
        )
      )
      .join('');
  } catch {
    return '';
  }
};

// Secure cookie operations
export const setSecureCookie = (name: string, value: string, days: number = 7): void => {
  const encrypted = encrypt(value);
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encrypted}; expires=${expires}; path=/; SameSite=Strict; Secure`;
};

export const getSecureCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const encrypted = parts.pop()?.split(';').shift() || '';
    return decrypt(encrypted);
  }
  return null;
};

export const removeSecureCookie = (name: string): void => {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

// Store login credentials (remember me feature)
export interface StoredCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export const saveLoginCredentials = (credentials: StoredCredentials): void => {
  if (credentials.rememberMe) {
    setSecureCookie('saved_credentials', JSON.stringify(credentials), 30);
  } else {
    removeSecureCookie('saved_credentials');
  }
};

export const getStoredCredentials = (): StoredCredentials | null => {
  const stored = getSecureCookie('saved_credentials');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return null;
};

export const clearStoredCredentials = (): void => {
  removeSecureCookie('saved_credentials');
};
