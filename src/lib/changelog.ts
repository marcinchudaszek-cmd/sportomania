// Lista nowości pokazywana w okienku „Co nowego” po aktualizacji aplikacji.
// Przy każdym wydaniu dopisz wpis NA POCZĄTKU (wersja = versionName z android/app/build.gradle).
export interface ChangelogEntry {
  version: string;
  date: string;
  items: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.4',
    date: 'listopad 2026',
    items: [
      'Powiadomienie o nowej wersji — aktualizację pobierzesz prosto z aplikacji',
      'Okienko „Co nowego” po każdej aktualizacji',
    ],
  },
  {
    version: '1.3',
    date: 'listopad 2026',
    items: [
      'Historia sportu w rozdziałach i quiz z historii',
      'Legendy: 69 sylwetek zawodników',
      'Udostępnianie ciekawostki jako obrazka',
      'Powiadomienie „Ciekawostka dnia”',
    ],
  },
];

const KEY = 'sm_lastSeenVersion';

// Poprzednie wersje zapisywały dzień odwiedzin (sm_days) przy każdym uruchomieniu,
// więc jego obecność przed startem tej wersji oznacza dotychczasowego użytkownika.
// Liczone przy wczytaniu modułu — zanim App zapisze 'sm_days' na nowej instalacji.
const EXISTING_USER = (() => {
  try { return localStorage.getItem('sm_days') !== null || localStorage.getItem('sm_seen') !== null; } catch { return false; }
})();

function cmp(a: string, b: string): number {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

function read(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

export function markVersionSeen(version: string) {
  try { localStorage.setItem(KEY, version); } catch { /* bez pamięci */ }
}

/**
 * Wpisy do pokazania po aktualizacji. Pusta lista = nic nie pokazujemy.
 * Nowa instalacja tylko zapamiętuje wersję. Użytkownik sprzed 1.4 nie ma
 * zapisanej wersji — pokazujemy mu najnowsze wydanie.
 */
export function pendingChangelog(current: string): ChangelogEntry[] {
  const seen = read();
  if (seen === current) return [];
  if (!seen && !EXISTING_USER) {
    markVersionSeen(current);
    return [];
  }
  const upToCurrent = CHANGELOG.filter((e) => cmp(e.version, current) <= 0);
  if (!seen) return upToCurrent.slice(0, 1);
  return upToCurrent.filter((e) => cmp(e.version, seen) > 0).slice(0, 4);
}
