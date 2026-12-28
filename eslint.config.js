//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
import { getEslintTypeAwareReactConfig } from "@schmiedmayerlab/grove-configurations/eslint-type-aware";

// oxlint checks everything else, see oxlint.config.ts.
export default [
  // The backend submodule lints itself with its own configuration.
  { ignores: ["ENGAGE-HF-Firebase/**"] },
  ...getEslintTypeAwareReactConfig({ tsconfigRootDir: import.meta.dirname }),
];
