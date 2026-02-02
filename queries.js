const pool = require("./db");

const ORDERABLE_COLUMNS = new Set(["id", "nombre", "categoria", "metal", "precio", "stock"]);
const ORDER_DIRECTIONS = new Set(["ASC", "DESC"]);

function parseOrderBy(order_by = "id_ASC") {
  const [colRaw, dirRaw] = String(order_by).split("_");
  const col = colRaw?.toLowerCase();
  const dir = dirRaw?.toUpperCase();

  if (!ORDERABLE_COLUMNS.has(col)) return { col: "id", dir: "ASC" };
  if (!ORDER_DIRECTIONS.has(dir)) return { col: "id", dir: "ASC" };

  return { col, dir };
}

// Función para obtener joyas
async function getJoyas({ limits = 10, page = 1, order_by = "id_ASC" }) {
  const limit = Math.max(1, Number(limits) || 10);
  const currentPage = Math.max(1, Number(page) || 1);
  const offset = (currentPage - 1) * limit;

  const { col, dir } = parseOrderBy(order_by);

  const sql = `
    SELECT id, nombre, categoria, metal, precio, stock
    FROM inventario
    ORDER BY ${col} ${dir}
    LIMIT $1 OFFSET $2;
  `;

  const { rows } = await pool.query(sql, [limit, offset]);
  return rows;
}

// Función para obtener joyas con filtros
async function getJoyasFiltradas({ precio_min, precio_max, categoria, metal }) {
  const where = [];
  const values = [];

  if (precio_min !== undefined) {
    values.push(Number(precio_min));
    where.push(`precio >= $${values.length}`);
  }

  if (precio_max !== undefined) {
    values.push(Number(precio_max));
    where.push(`precio <= $${values.length}`);
  }

  if (categoria) {
    values.push(String(categoria));
    where.push(`categoria = $${values.length}`);
  }

  if (metal) {
    values.push(String(metal));
    where.push(`metal = $${values.length}`);
  }

  const sql = `
    SELECT id, nombre, categoria, metal, precio, stock
    FROM inventario
    ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
    ORDER BY id ASC;
  `;

  const { rows } = await pool.query(sql, values);
  return rows;
}

module.exports = { getJoyas, getJoyasFiltradas };