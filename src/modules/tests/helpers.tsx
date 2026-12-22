//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { render, type RenderOptions } from "@testing-library/react";
import { type AbstractIntlMessages, NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";

interface TestRouterProviderProps {
  children: ReactNode;
}

export const TestRouterProvider = ({ children }: TestRouterProviderProps) => {
  const rootRoute = createRootRoute({
    component: Outlet,
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => <>{children}</>,
  });

  const routeTree = rootRoute.addChildren([indexRoute]);
  const router = createRouter({ routeTree });

  return <RouterProvider router={router} />;
};

export const renderWithProviders = (node: ReactNode, options?: RenderOptions) =>
  render(<TestRouterProvider>{node}</TestRouterProvider>, options);

export const renderWithMessages = (
  node: ReactNode,
  messages: AbstractIntlMessages,
  options?: RenderOptions,
) =>
  render(node, {
    ...options,
    wrapper: ({ children }) => (
      <NextIntlClientProvider locale="en" messages={messages}>
        {children}
      </NextIntlClientProvider>
    ),
  });
