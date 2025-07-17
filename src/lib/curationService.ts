import { GoogleSpreadsheet, GoogleSpreadsheetRow } from "google-spreadsheet";
import { JWT } from "google-auth-library";

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID!;
const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY!.replace(
  /\\n/gm,
  "\n"
);

const auth = new JWT({
  email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: GOOGLE_PRIVATE_KEY,
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const doc = new GoogleSpreadsheet(SPREADSHEET_ID, auth);

export class CurationService {
  private async initDoc() {
    await doc.loadInfo();
  }

  // Curations CRUD
  async getAllCurations(): Promise<Curation[]> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Curations"];
    if (!sheet) throw new Error("Curations sheet not found");
    const rows = await sheet.getRows();
    return rows.map((row) => this.rowToCuration(row));
  }

  async getCurationById(id: string): Promise<Curation | null> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Curations"];
    if (!sheet) throw new Error("Curations sheet not found");
    const rows = await sheet.getRows();
    const row = rows.find((row) => row.get("id") === id);
    return row ? this.rowToCuration(row) : null;
  }

  async createCuration(data: CreateCurationRequest): Promise<Curation> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Curations"];
    if (!sheet) throw new Error("Curations sheet not found");
    const id = this.generateId();
    const curation: Curation = { id, ...data };
    await sheet.addRow({
      id,
      customerName: data.customerName,
      amountAdult: data.amountAdult,
      amountKid: data.amountKid,
      startDate: data.startDate,
      duration: data.duration,
      packageIds: JSON.stringify(data.packageIds),
    });
    return curation;
  }

  async updateCuration(
    id: string,
    updateData: UpdateCurationRequest
  ): Promise<Curation> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Curations"];
    if (!sheet) throw new Error("Curations sheet not found");
    const rows = await sheet.getRows();
    const row = rows.find((row) => row.get("id") === id);
    if (!row) throw new Error("Curation not found");
    Object.entries(updateData).forEach(([key, value]) => {
      if (key === "packageIds" && value) {
        row.set("packageIds", JSON.stringify(value));
      } else if (value !== undefined) {
        row.set(key, value);
      }
    });
    await row.save();
    return this.rowToCuration(row);
  }

  async deleteCuration(id: string): Promise<boolean> {
    await this.initDoc();
    const sheet = doc.sheetsByTitle["Curations"];
    if (!sheet) throw new Error("Curations sheet not found");
    const rows = await sheet.getRows();
    const row = rows.find((row) => row.get("id") === id);
    if (!row) return false;
    await row.delete();
    return true;
  }

  private generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private rowToCuration(row: GoogleSpreadsheetRow): Curation {
    // JSON 파싱을 안전하게 처리
    let packageIds: string[] = [];
    try {
      const packageIdsStr = row.get("packageIds");
      if (packageIdsStr && packageIdsStr.trim() !== "") {
        packageIds = JSON.parse(packageIdsStr);
      }
    } catch (error) {
      console.warn("Failed to parse packageIds JSON:", error);
      packageIds = [];
    }

    return {
      id: row.get("id") || "",
      customerName: row.get("customerName") || "",
      amountAdult: parseInt(row.get("amountAdult") || "0"),
      amountKid: parseInt(row.get("amountKid") || "0"),
      startDate: row.get("startDate") || "",
      duration: row.get("duration") || "",
      packageIds,
    };
  }
}

export const curationService = new CurationService();
