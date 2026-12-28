//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { GroveProvider } from "@schmiedmayerlab/grove-design-system";
import { Toaster } from "@schmiedmayerlab/grove-design-system/components/Toaster";
import {
  createRootRoute,
  Link,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import type { ComponentProps } from "react";
import { auth } from "@/modules/firebase/app";
import {
  AuthProvider,
  isRouteProtected,
} from "@/modules/firebase/AuthProvider";
import { ReactQueryClientProvider } from "@/modules/query/ReactQueryClientProvider";
import { routes } from "@/modules/routes";
import "../modules/globals.css";

const routerProps: ComponentProps<typeof GroveProvider>["router"] = {
  Link: ({ href, ...props }) => <Link to={href} {...props} />,
};

// The green of ENGAGE-HF, dark enough for white text on it in the light theme.
const themes: ComponentProps<typeof GroveProvider>["themes"] = {
  light: {
    "color-brand-solid": "rgb(35 122 59)",
    "color-brand-text": "rgb(35 122 59)",
    "color-focus": "rgb(35 122 59)",
  },
  dark: {
    "color-brand-solid": "rgb(74 222 128)",
    "color-brand-on-solid": "rgb(5 46 22)",
    "color-brand-text": "rgb(74 222 128)",
    "color-focus": "rgb(74 222 128)",
  },
};

const Root = () => (
  <AuthProvider>
    <GroveProvider
      router={routerProps}
      colorScheme="system"
      themes={themes}
      defaultIntent="brand"
    >
      <ReactQueryClientProvider>
        <Outlet />
        <Toaster />
      </ReactQueryClientProvider>
    </GroveProvider>
  </AuthProvider>
);

export const Route = createRootRoute({
  component: Root,
  beforeLoad: async ({ location }) => {
    await auth.authStateReady();
    const user = auth.currentUser;
    if (location.pathname === routes.signIn && user) {
      throw redirect({ to: routes.home });
    } else if (isRouteProtected(location.pathname) && !user) {
      throw redirect({ to: routes.signIn });
    }
  },
});
