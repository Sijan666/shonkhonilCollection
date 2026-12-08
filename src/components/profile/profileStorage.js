export const ACCOUNT_STORAGE_KEY = "shonkhonil-account";
export const ADDRESS_STORAGE_KEY = "shonkhonil-addresses";

export function readAccount() {
  try {
    const storedAccount = window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
    return storedAccount ? JSON.parse(storedAccount) : null;
  } catch {
    return null;
  }
}

export function writeAccount(account) {
  try {
    window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
    return true;
  } catch {
    return false;
  }
}

export function readAddresses() {
  try {
    const storedAddresses = window.localStorage.getItem(ADDRESS_STORAGE_KEY);
    const addresses = storedAddresses ? JSON.parse(storedAddresses) : [];
    return Array.isArray(addresses) ? addresses : [];
  } catch {
    return [];
  }
}

export function writeAddresses(addresses) {
  try {
    window.localStorage.setItem(ADDRESS_STORAGE_KEY, JSON.stringify(addresses));
    return true;
  } catch {
    return false;
  }
}
