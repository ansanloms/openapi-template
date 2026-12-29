// 接頭辞の群に入るのは、接頭辞の直後が ASCII の大文字 (A-Z) の名前だけ (EnumStatus 等)。
// Requester・Enum・Response200・Enum_b は、接頭辞なしの群 (-1) に入る。
export const schemaOrder = (prefixes: readonly string[]) => {
  const group = (name: string) =>
    prefixes.findIndex(
      (prefix) => name.startsWith(prefix) && /^[A-Z]/.test(name.slice(prefix.length)),
    );

  return (a: string, b: string) => group(a) - group(b) || (a < b ? -1 : a > b ? 1 : 0);
};
