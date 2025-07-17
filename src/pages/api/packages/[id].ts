import { NextApiRequest, NextApiResponse } from "next";
import { packageService } from "../../../lib/packageService";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<Package>>
) {
  const { id } = req.query;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ success: false, error: "Invalid ID" });
  }

  try {
    switch (req.method) {
      case "GET":
        const package_ = await packageService.getPackageById(id);
        if (!package_) {
          return res
            .status(404)
            .json({ success: false, error: "Package not found" });
        }
        res.status(200).json({ success: true, data: package_ });
        break;

      case "PUT":
        const updatedPackage = await packageService.updatePackage(id, req.body);
        res.status(200).json({ success: true, data: updatedPackage });
        break;

      case "DELETE":
        const deleted = await packageService.deletePackage(id);
        if (!deleted) {
          return res
            .status(404)
            .json({ success: false, error: "Package not found" });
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
