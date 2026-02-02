function buildHATEOAS(joyas) {
  const results = joyas.map((j) => ({
    name: j.nombre,
    href: `/joyas/joya/${j.id}`,
  }));

  const totalJoyas = joyas.length;
  const stockTotal = joyas.reduce((acc, j) => acc + (Number(j.stock) || 0), 0);

  return { totalJoyas, stockTotal, results };
}

module.exports = { buildHATEOAS };
