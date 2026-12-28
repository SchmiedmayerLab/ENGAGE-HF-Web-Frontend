//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  AsideBrandLayoutAside,
  AsideBrandLayoutMain,
  AsideBrandLayoutRoot,
} from "@schmiedmayerlab/grove-design-system/molecules/AsideBrandLayout";
import type { ReactNode } from "react";
import { Logo } from "@/components/icons/Logo";
import { LogoType } from "@/components/icons/LogoType";

interface AsideEngageLayoutProps {
  children?: ReactNode;
}

export const AsideEngageLayout = ({ children }: AsideEngageLayoutProps) => (
  <AsideBrandLayoutRoot>
    <AsideBrandLayoutAside>
      <div className="text-brand-text flex items-center justify-center gap-6">
        <div className="bg-brand-solid flex size-20 items-center justify-center rounded-lg">
          <Logo className="text-brand-on-solid w-10" />
        </div>
        <LogoType className="h-auto w-48" />
      </div>
      <img
        src="/stanfordmedicine-light.svg"
        alt="Stanford Medicine"
        className="theme-light-only w-48"
      />
      <img
        src="/stanfordmedicine-dark.svg"
        alt="Stanford Medicine"
        className="theme-dark-only w-48"
      />
    </AsideBrandLayoutAside>
    <AsideBrandLayoutMain>{children}</AsideBrandLayoutMain>
  </AsideBrandLayoutRoot>
);
