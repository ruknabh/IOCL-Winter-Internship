import { generateAssetListPDFBuffer } from "../services/assetListExport.service.js";

export const exportAssetListPdf = async (req, res) => {
  const buffer = await generateAssetListPDFBuffer(req.query);

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    "attachment; filename=asset_list.pdf"
  );

  res.send(buffer);
};
