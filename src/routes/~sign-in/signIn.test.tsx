//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { vitest } from "vitest";
import { Route } from "./~index";

vitest.mock("firebase/auth");
vitest.mock("@/env", () => ({
  env: { VITE_PUBLIC_EMAIL_PASSWORD_SIGN_IN: true },
}));
vitest.mock("@/modules/firebase/app", () => ({
  auth: {},
  authProvider: { stanford: {}, johnsHopkins: {}, michigan: {} },
}));

describe("sign-in route", () => {
  it("provides the sign-in messages itself", () => {
    const SignIn = Route.options.component;
    if (!SignIn) throw new Error("The sign-in route has no component");

    render(<SignIn />);

    expect(
      screen.getByRole("button", { name: /Sign in with Stanford$/ }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });
});
