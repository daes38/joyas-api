const { reportMiddleware } = require("./middleware/logger");
const express = require("express");
const { getJoyas, getJoyasFiltradas } = require("./queries");
const { buildHATEOAS } = require("./hateoas");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());
app.use(reportMiddleware);


// Ruta de prueba para confirmar que postgreSQL está funcionando
app.get("/test", async (_req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS ahora;");
    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Error en /test:", error);
    return res.status(500).json({ error: "No se pudo conectar a la DB" });
  }
});

// Ruta de prueba 2 para traer el inventario
app.get("/inventario", async (_req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM inventario ORDER BY id ASC;");
    return res.json(rows);
  } catch (error) {
    console.error("Error en /inventario:", error);
    return res.status(500).json({ error: "Error consultando inventario" });
  }
});

// try y catch
app.get("/joyas", async (req, res) => {
  try {
    const { limits, page, order_by } = req.query;

    const joyas = await getJoyas({ limits, page, order_by });
    const hateoas = buildHATEOAS(joyas);

    return res.json(hateoas);
  } catch (error) {
    console.error("Error en GET /joyas:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
});

// Ruta para obtener joyas con filtros
app.get("/joyas/filtros", async (req, res) => {
  try {
    const { precio_min, precio_max, categoria, metal } = req.query;

    const joyas = await getJoyasFiltradas({
      precio_min,
      precio_max,
      categoria,
      metal,
    });

    return res.json(joyas);
  } catch (error) {
    console.error("Error en GET /joyas/filtros:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
});



const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor ON: http://localhost:${PORT}`));
