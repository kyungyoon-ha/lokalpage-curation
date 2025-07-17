import { GoogleSpreadsheet, GoogleSpreadsheetRow } from "google-spreadsheet";
import { JWT } from "google-auth-library";

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID!;
const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY!.replace(
  /\\n/g,
  "\n"
);

const auth = new JWT({
  email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: GOOGLE_PRIVATE_KEY,
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const doc = new GoogleSpreadsheet(SPREADSHEET_ID, auth);

export class PackageService {
  private async initDoc() {
    await doc.loadInfo();
  }

  // Packages CRUD
  async getAllPackages(): Promise<Package[]> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Packages"];
    if (!sheet) throw new Error("Packages sheet not found");
    const rows = await sheet.getRows();
    return rows.map((row) => this.rowToPackage(row));
  }

  async getPackageById(id: string): Promise<Package | null> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Packages"];
    if (!sheet) throw new Error("Packages sheet not found");
    const rows = await sheet.getRows();
    const row = rows.find((row) => row.get("id") === id);
    return row ? this.rowToPackage(row) : null;
  }

  async createPackage(data: CreatePackageRequest): Promise<Package> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Packages"];
    if (!sheet) throw new Error("Packages sheet not found");
    const id = this.generateId();

    await sheet.addRow({
      id,
      title: data.title,
      description: data.description,
      state: data.state,
      recommendReason: data.recommendReason,
      thumbnailUrl: data.thumbnailUrl || "",
      productIds: JSON.stringify(data.productIds),
      couponIds: JSON.stringify(data.couponIds),
      category: data.category,
      duration: data.duration,
      balance: data.balance,
      deposit: data.deposit,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    return {
      id,
      ...data,
      couponIds: [],
      productIds: [],
      createdAt: "",
      updatedAt: "",
      createdBy: "",
    };
  }

  async updatePackage(
    id: string,
    updateData: UpdatePackageRequest
  ): Promise<Package> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Packages"];
    if (!sheet) throw new Error("Packages sheet not found");
    const rows = await sheet.getRows();
    const row = rows.find((row) => row.get("id") === id);
    if (!row) throw new Error("Package not found");
    Object.entries(updateData).forEach(([key, value]) => {
      if (key === "productIds" && value) {
        row.set("productIds", JSON.stringify(value));
      } else if (key === "coupons" && value) {
        row.set("coupons", JSON.stringify(value));
      } else if (value !== undefined) {
        row.set(key, value);
      }
    });
    await row.save();
    return this.rowToPackage(row);
  }

  async deletePackage(id: string): Promise<boolean> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Packages"];
    if (!sheet) throw new Error("Packages sheet not found");
    const rows = await sheet.getRows();
    const row = rows.find((row) => row.get("id") === id);
    if (!row) return false;
    await row.delete();
    return true;
  }

  private generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private rowToPackage(row: GoogleSpreadsheetRow): Package {
    // JSON 파싱을 안전하게 처리
    let productIds: string[] = [];
    let couponIds: string[] = [];

    const productIdsStr = row.get("productIds");
    const couponIdsStr = row.get("couponIds");

    if (productIdsStr.startsWith("[") && productIdsStr.endsWith("]")) {
      productIds = JSON.parse(productIdsStr);
    } else {
      // 쉼표로 구분된 문자열인 경우
      productIds = productIdsStr
        .split(",")
        .map((id: string) => id.trim())
        .filter((id: string) => id !== "");
    }

    if (couponIdsStr.startsWith("[") && couponIdsStr.endsWith("]")) {
      couponIds = JSON.parse(couponIdsStr);
    } else {
      couponIds = couponIdsStr
        .split(",")
        .map((id: string) => id.trim())
        .filter((id: string) => id !== "");
    }

    return {
      id: row.get("id") || "",
      title: row.get("title") || "",
      description: row.get("description") || "",
      state: (row.get("state") as "active" | "inactive" | "draft") || "draft",
      recommendReason: row.get("recommendReason") || "",
      thumbnailUrl: row.get("thumbnailUrl") || "",
      productIds,
      couponIds,
      category: row.get("category") || "",
      duration: row.get("duration") || 0,
      balance: row.get("balance") || 0,
      deposit: row.get("deposit") || 0,
      createdAt: row.get("createdAt") || "",
      updatedAt: row.get("updatedAt") || "",
      createdBy: row.get("createdBy") || "",
    };
  }
}

export const packageService = new PackageService();
