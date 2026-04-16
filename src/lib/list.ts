export function splitLines(value: string) {
  return value
    .split(/\r?\n/g)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function joinLines(value: string[]) {
  return value.join('\n');
}
