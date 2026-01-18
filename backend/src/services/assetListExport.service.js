import getPool from "../config/db.js";
import PDFDocument from "pdfkit";

export const generateAssetListPDFBuffer = async (filters) => {
  const pool = getPool();
  const { categoryId, status } = filters;

  let query = `
    SELECT
      asset_tag_no,
      asset_category_id,
      asset_type_id,
      make,
      model,
      asset_status
    FROM asset_master
    WHERE 1=1
  `;
  const params = [];

  if (categoryId) {
    query += " AND asset_category_id = ?";
    params.push(categoryId);
  }

  if (status) {
    query += " AND asset_status = ?";
    params.push(status);
  }

  query += " ORDER BY asset_tag_no";

  const [assets] = await pool.execute(query, params);

  const doc = new PDFDocument({ margin: 40, size: "A4" });
  const chunks = [];

  doc.on("data", (chunk) => chunks.push(chunk));

  // 🔷 TITLE
  doc.fontSize(18).text("Asset Inventory List", { align: "center" });
  doc.moveDown(1.2);

  // 🔷 TABLE HEADER
  doc.fontSize(10).text(
    "Asset Tag        Category    Type       Make       Model       Status"
  );
  doc.moveDown(0.3);
  doc.text(
    "--------------------------------------------------------------------------"
  );
  doc.moveDown(0.3);

  // 🔷 TABLE ROWS
  assets.forEach((a) => {
    doc.text(
      `${a.asset_tag_no.padEnd(16)} ${a.asset_category_id.padEnd(
        11
      )} ${a.asset_type_id.padEnd(10)} ${(a.make || "-").padEnd(10)} ${(
        a.model || "-"
      ).padEnd(10)} ${a.asset_status}`
    );
  });

  if (assets.length === 0) {
    doc.moveDown();
    doc.text("No assets found for selected filters.");
  }

  doc.end();

  return await new Promise((resolve) => {
    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });
  });
};
