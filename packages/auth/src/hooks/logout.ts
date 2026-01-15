export function createLogout(clearSession: () => void, clearPersisted: () => void) {
  return () => {
    clearPersisted();
    clearSession();
  };
}
