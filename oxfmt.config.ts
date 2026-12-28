//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
import { oxfmtConfig } from "@schmiedmayerlab/grove-configurations/oxfmt";
import { defineConfig } from "oxfmt";

export default defineConfig({
  ...oxfmtConfig,
  // The backend submodule formats itself with its own configuration, and the route tree is generated.
  ignorePatterns: ["/ENGAGE-HF-Firebase", "/src/routeTree.gen.ts"],
});
