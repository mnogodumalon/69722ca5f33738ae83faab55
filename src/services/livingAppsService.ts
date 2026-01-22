// AUTOMATICALLY GENERATED SERVICE
import { APP_IDS } from '@/types/app';
import type { Testsubjekte, Testdefinitionen, Testergebnisse, Testdurchfuehrung } from '@/types/app';

// Base Configuration
const API_BASE_URL = 'https://my.living-apps.de/rest';

// --- HELPER FUNCTIONS ---
export function extractRecordId(url: string | null | undefined): string | null {
  if (!url) return null;
  // Extrahiere die letzten 24 Hex-Zeichen mit Regex
  const match = url.match(/([a-f0-9]{24})$/i);
  return match ? match[1] : null;
}

export function createRecordUrl(appId: string, recordId: string): string {
  return `https://my.living-apps.de/rest/apps/${appId}/records/${recordId}`;
}

async function callApi(method: string, endpoint: string, data?: any) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',  // Nutze Session Cookies für Auth
    body: data ? JSON.stringify(data) : undefined
  });
  if (!response.ok) throw new Error(await response.text());
  // DELETE returns often empty body or simple status
  if (method === 'DELETE') return true;
  return response.json();
}

export class LivingAppsService {
  // --- TESTSUBJEKTE ---
  static async getTestsubjekte(): Promise<Testsubjekte[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.TESTSUBJEKTE}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getTestsubjekteEntry(id: string): Promise<Testsubjekte | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.TESTSUBJEKTE}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createTestsubjekteEntry(fields: Testsubjekte['fields']) {
    return callApi('POST', `/apps/${APP_IDS.TESTSUBJEKTE}/records`, { fields });
  }
  static async updateTestsubjekteEntry(id: string, fields: Partial<Testsubjekte['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.TESTSUBJEKTE}/records/${id}`, { fields });
  }
  static async deleteTestsubjekteEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.TESTSUBJEKTE}/records/${id}`);
  }

  // --- TESTDEFINITIONEN ---
  static async getTestdefinitionen(): Promise<Testdefinitionen[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.TESTDEFINITIONEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getTestdefinitionenEntry(id: string): Promise<Testdefinitionen | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.TESTDEFINITIONEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createTestdefinitionenEntry(fields: Testdefinitionen['fields']) {
    return callApi('POST', `/apps/${APP_IDS.TESTDEFINITIONEN}/records`, { fields });
  }
  static async updateTestdefinitionenEntry(id: string, fields: Partial<Testdefinitionen['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.TESTDEFINITIONEN}/records/${id}`, { fields });
  }
  static async deleteTestdefinitionenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.TESTDEFINITIONEN}/records/${id}`);
  }

  // --- TESTERGEBNISSE ---
  static async getTestergebnisse(): Promise<Testergebnisse[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.TESTERGEBNISSE}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getTestergebnisseEntry(id: string): Promise<Testergebnisse | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.TESTERGEBNISSE}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createTestergebnisseEntry(fields: Testergebnisse['fields']) {
    return callApi('POST', `/apps/${APP_IDS.TESTERGEBNISSE}/records`, { fields });
  }
  static async updateTestergebnisseEntry(id: string, fields: Partial<Testergebnisse['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.TESTERGEBNISSE}/records/${id}`, { fields });
  }
  static async deleteTestergebnisseEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.TESTERGEBNISSE}/records/${id}`);
  }

  // --- TESTDURCHFUEHRUNG ---
  static async getTestdurchfuehrung(): Promise<Testdurchfuehrung[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.TESTDURCHFUEHRUNG}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getTestdurchfuehrungEntry(id: string): Promise<Testdurchfuehrung | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.TESTDURCHFUEHRUNG}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createTestdurchfuehrungEntry(fields: Testdurchfuehrung['fields']) {
    return callApi('POST', `/apps/${APP_IDS.TESTDURCHFUEHRUNG}/records`, { fields });
  }
  static async updateTestdurchfuehrungEntry(id: string, fields: Partial<Testdurchfuehrung['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.TESTDURCHFUEHRUNG}/records/${id}`, { fields });
  }
  static async deleteTestdurchfuehrungEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.TESTDURCHFUEHRUNG}/records/${id}`);
  }

}