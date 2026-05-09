const plural = (
  count: number,
  { one, few, many }: { one: string; few: string; many: string },
) => {
  const mod10 = count % 10;
  const mod100 = count % 100;

  // jedna/jedno/jeden
  if (count === 1) return one;

  // dwa/dwie
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) {
    return few;
  }

  // pięć
  return many;
};

export { plural };
