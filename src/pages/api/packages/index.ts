import { NextApiRequest, NextApiResponse } from "next";
import { packageService } from "../../../lib/packageService";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<Package | Package[]>>
) {
  try {
    switch (req.method) {
      case "GET":
        const packages = await packageService.getAllPackages();
        res.status(200).json({ success: true, data: packages });
        break;

      case "POST":
        const newPackage = await packageService.createPackage(req.body);
        res.status(201).json({ success: true, data: newPackage });
        break;

      default:
        res.setHeader("Allow", ["GET", "POST"]);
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
