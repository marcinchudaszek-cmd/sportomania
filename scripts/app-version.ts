import { readFileSync } from "fs";
import path from "path";

// Numer wersji z android/app/build.gradle (versionName) — jedno źródło prawdy dla okienka „Co nowego”.
export function readVersionName(root: string): string {
  try {
    const gradle = readFileSync(path.resolve(root, "android/app/build.gradle"), "utf8");
    return gradle.match(/versionName\s+"([^"]+)"/)?.[1] ?? "?";
  } catch {
    return "?";
  }
}
