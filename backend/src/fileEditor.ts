import { promises as fs } from "fs";
import path from "path";
import type { ColorChange } from "./types.js";

export class FileEditor {
  private cssFilePath: string;

  constructor(cssFilePath: string) {
    this.cssFilePath = path.resolve(cssFilePath);
    console.log("FileEditor initialized with path:", this.cssFilePath);
  }

  async applyColorChange(change: ColorChange): Promise<void> {
    try {
      // Read the current CSS file
      const content = await fs.readFile(this.cssFilePath, "utf-8");

      // Create regex to find and replace the CSS variable
      // Matches: --variable-name: #value; or --variable-name: value;
      const cssVarPattern = new RegExp(
        `(${change.component}:\\s*)([^;]+)(;)`,
        "g",
      );

      // Replace the value
      const updated = content.replace(cssVarPattern, `$1${change.value}$3`);

      // Write back to file
      await fs.writeFile(this.cssFilePath, updated, "utf-8");

      console.log(`✅ Updated ${change.component} to ${change.value}`);
    } catch (error) {
      console.error("Error editing file:", error);
      throw new Error("Failed to edit CSS file");
    }
  }

  async getCurrentColors(): Promise<Record<string, string>> {
    try {
      const content = await fs.readFile(this.cssFilePath, "utf-8");

      // Extract all CSS variables from :root
      const rootMatch = content.match(/:root\s*\{([^}]+)\}/s);
      if (!rootMatch) {
        return {};
      }

      const colors: Record<string, string> = {};
      const varPattern = /--([\w-]+):\s*([^;]+);/g;
      let match;

      while ((match = varPattern.exec(rootMatch[1])) !== null) {
        colors[`--${match[1]}`] = match[2].trim();
      }

      return colors;
    } catch (error) {
      console.error("Error reading file:", error);
      return {};
    }
  }
}
