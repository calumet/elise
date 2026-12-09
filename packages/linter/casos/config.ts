import { elise } from "@calumet/elise-linter/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig(elise({ theme: "packages/ui/src/tailwind/elise.css" }));
