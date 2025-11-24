// Kopfbereich links – deine Firmendaten
export interface CompanyInfo {
    name: string;
    address: string;
    phone: string;
    email: string;
    logo?: string; // optional Base64-Bild
}

// Kopfbereich rechts – Kundendaten
export interface ClientInfo {
    name: string;
    city: string;
    phone: string;
    email: string;
    image?: string; // optional Base64-Bild
}

// Eine Tabellenzeile für den Excel-Export
export interface ExportRow {
    index: number;
    image?: string; // Base64-Bild des Produkts
    productName: string;
    productQty: number;    // количество в упаковке
    price: number;
}

// Gesamtstruktur für den Excel-Export
export interface ExportXlsxData {
    company: CompanyInfo;
    client: ClientInfo;
    items: ExportRow[];
}
