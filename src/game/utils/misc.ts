export function wait(seconds: number) {
  return new Promise<void>((res) => setTimeout(res, seconds * 1000));
}

export function getEntries<T extends object>(obj: T) {
  return Object.entries(obj) as Entries<T>;
}

// Mod for integers
export function mod(n: number, d: number) {
  return ((n % d) + d) % d;
}
