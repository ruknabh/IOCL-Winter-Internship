import { generateAssetHistoryPDFBuffer } from "../services/assetHistoryExport.service.js";

export const exportAssetHistoryPdf = async (req, res) => {
  const buffer = await generateAssetHistoryPDFBuffer(req.params.assetTag);

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=${req.params.assetTag}_history.pdf`
  );

  res.send(buffer);
};
