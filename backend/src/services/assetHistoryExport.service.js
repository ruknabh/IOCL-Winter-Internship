import getPool from "../config/db.js";
import PDFDocument from "pdfkit";

export const generateAssetHistoryPDFBuffer = async (assetTag) => {
  const pool = getPool();

  // 1️⃣ Asset basic info
  const [[asset]] = await pool.execute(
    `
    SELECT
      asset_tag_no,
      asset_category_id,
      asset_type_id,
      make,
      model,
      asset_status,
      issued_to_user_id,
      procurement_date,
      scrap_date,
      scrap_reason
    FROM asset_master
    WHERE asset_tag_no = ?
    `,
    [assetTag]
  );

  if (!asset) {
    throw new Error("Asset not found");
  }

  // 2️⃣ Maintenance history
  const [maintenance] = await pool.execute(
    `
    SELECT
      complaint_date,
      complaint_description,
      maintenance_status,
      resolved_date,
      resolution_remarks
    FROM maintenance_register
    WHERE asset_tag_no = ?
    ORDER BY complaint_date DESC
    `,
    [assetTag]
  );

  // 🔹 Generate PDF in memory
  const doc = new PDFDocument({ margin: 40 });
  const chunks = [];

  doc.on("data", (chunk) => chunks.push(chunk));

  // 🔷 TITLE
  doc.fontSize(18).text("Asset History Report", { align: "center" });
  doc.moveDown(1.5);

  // 🔷 ASSET DETAILS
  doc.fontSize(12).text("Asset Details", { underline: true });
  doc.moveDown(0.5);

  doc.fontSize(10);
  doc.text(`Asset Tag       : ${asset.asset_tag_no}`);
  doc.text(`Category        : ${asset.asset_category_id}`);
  doc.text(`Type            : ${asset.asset_type_id}`);
  doc.text(`Make / Model    : ${asset.make || "-"} / ${asset.model || "-"}`);
  doc.text(`Current Status  : ${asset.asset_status}`);
  doc.text(
    `Procurement Date: ${
      asset.procurement_date
        ? asset.procurement_date.toISOString().split("T")[0]
        : "-"
    }`
  );

  if (asset.scrap_date) {
    doc.text(
      `Scrap Date      : ${asset.scrap_date.toISOString().split("T")[0]}`
    );
    doc.text(`Scrap Reason    : ${asset.scrap_reason || "-"}`);
  }

  doc.moveDown(1.2);

  // 🔷 MAINTENANCE HISTORY
  doc.fontSize(12).text("Maintenance History", { underline: true });
  doc.moveDown(0.5);

  if (maintenance.length === 0) {
    doc.fontSize(10).text("No maintenance records found.");
  } else {
    maintenance.forEach((m, index) => {
      doc.fontSize(10).text(`Record ${index + 1}`, { bold: true });
      doc.text(
        `Complaint Date : ${
          m.complaint_date
            ? m.complaint_date.toISOString().split("T")[0]
            : "-"
        }`
      );
      doc.text(`Issue          : ${m.complaint_description || "-"}`);
      doc.text(`Status         : ${m.maintenance_status}`);
      doc.text(
        `Resolved Date  : ${
          m.resolved_date
            ? m.resolved_date.toISOString().split("T")[0]
            : "-"
        }`
      );
      doc.text(`Remarks        : ${m.resolution_remarks || "-"}`);
      doc.moveDown(0.8);
    });
  }

  doc.end();

  return await new Promise((resolve) => {
    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });
  });
};
