// AUTOMATICALLY GENERATED TYPES - DO NOT EDIT

export interface Testsubjekte {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    subjekt_name?: string;
    subjekt_beschreibung?: string;
    kategorie?: 'komponente' | 'system' | 'hardware' | 'software' | 'produkt' | 'sonstiges';
    status?: 'aktiv' | 'inaktiv' | 'in_vorbereitung' | 'archiviert';
  };
}

export interface Testdefinitionen {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    testverfahren?: string;
    erwartete_dauer?: number;
    benoetigte_ausruestung?: string;
    test_name?: string;
    test_beschreibung?: string;
  };
}

export interface Testergebnisse {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    durchfuehrungsdatum?: string; // Format: YYYY-MM-DD oder ISO String
    tester_vorname?: string;
    tester_nachname?: string;
    ergebnis_status?: 'bestanden' | 'nicht_bestanden' | 'teilweise_bestanden' | 'abgebrochen';
    beobachtungen?: string;
    messwerte?: string;
    testsubjekt_referenz?: string; // applookup -> URL zu 'Testsubjekte' Record
    testdefinition_referenz?: string; // applookup -> URL zu 'Testdefinitionen' Record
  };
}

export interface Testdurchfuehrung {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    subjekt_auswahl?: string; // applookup -> URL zu 'Testsubjekte' Record
    test_auswahl?: string; // applookup -> URL zu 'Testdefinitionen' Record
    datum_zeit?: string; // Format: YYYY-MM-DD oder ISO String
    durchfuehrender_vorname?: string;
    durchfuehrender_nachname?: string;
    resultat?: string;
    notizen?: string;
    messergebnisse?: string;
  };
}

export const APP_IDS = {
  TESTSUBJEKTE: '69722c88bd86f44890e7a123',
  TESTDEFINITIONEN: '69722c8d2b294a6e43c71088',
  TESTERGEBNISSE: '69722c8e283f1ad30d21a398',
  TESTDURCHFUEHRUNG: '69722c8ee3f9099feed7586b',
} as const;

// Helper Types for creating new records
export type CreateTestsubjekte = Testsubjekte['fields'];
export type CreateTestdefinitionen = Testdefinitionen['fields'];
export type CreateTestergebnisse = Testergebnisse['fields'];
export type CreateTestdurchfuehrung = Testdurchfuehrung['fields'];