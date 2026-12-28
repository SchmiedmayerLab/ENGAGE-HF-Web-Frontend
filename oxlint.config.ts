//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
import { oxlintReactConfig } from "@schmiedmayerlab/grove-configurations/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [oxlintReactConfig],
  // The backend submodule lints itself with its own configuration, and the route tree is generated.
  ignorePatterns: ["/ENGAGE-HF-Firebase", "/src/routeTree.gen.ts"],
  rules: {
    // TanStack Router redirects and not-found results are thrown by design.
    "typescript/only-throw-error": "off",
  },
  overrides: [
    {
      files: [
        "src/routes/~_dashboard/~patients/actions.tsx",
        "src/routes/~_dashboard/~patients/clientUtils.ts",
      ],
      rules: {
        // These values are canonical FHIR system identifiers, not network requests.
        "sonarjs/no-clear-text-protocols": "off",
      },
    },
  ],
});
