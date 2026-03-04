export function getToken(): string | null {
  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const parts = cookie.trim().split('=');
    if (parts[0] === 'token') {
      return parts[1] ?? null;
    }
  }
  return null;
}

export function setToken(userId: string): void {
  document.cookie = `token=${userId}; path=/`;
}

export function logout(): void {
  document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
}
