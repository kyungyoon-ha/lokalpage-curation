import { NextApiRequest, NextApiResponse } from "next";
import { curationService } from "../../../lib/curationService";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<Curation>>
) {
  const { id } = req.query;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ success: false, error: "Invalid ID" });
  }

  try {
    switch (req.method) {
      case "GET":
        const curation = await curationService.getCurationById(id);
        if (!curation) {
          return res
            .status(404)
            .json({ success: false, error: "Curation not found" });
        }
        res.status(200).json({ success: true, data: curation });
        break;

      case "PUT":
        const updatedCuration = await curationService.updateCuration(
          id,
          req.body
        );
        res.status(200).json({ success: true, data: updatedCuration });
        break;

      case "DELETE":
        const deleted = await curationService.deleteCuration(id);
        if (!deleted) {
          return res
            .status(404)
            .json({ success: false, error: "Curation not found" });
        }
        res.status(200).json({ success: true });
        break;

      default:
        res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
        res.status(405).json({ success: false, error: "Method not allowed" });
    }
  } catch (error) {
    console.error("API Error:", error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Internal server error",
    });
  }
}
