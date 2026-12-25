//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, screen } from "@testing-library/react";
import { signInWithPopup } from "firebase/auth";
import { vitest } from "vitest";
import { renderWithProviders } from "@/modules/tests/helpers";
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
  const renderSignIn = () => {
    const SignIn = Route.options.component;
    if (!SignIn) throw new Error("The sign-in route has no component");
    renderWithProviders(<SignIn />);
  };

  it("provides the sign-in messages itself", async () => {
    renderSignIn();

    expect(
      await screen.findByRole("button", { name: /Sign in with Stanford$/ }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("logs a failed single sign-on before the form reports it", async () => {
    const error = new Error("popup closed");
    vitest.mocked(signInWithPopup).mockRejectedValue(error);
    const consoleError = vitest
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    renderSignIn();

    fireEvent.click(
      await screen.findByRole("button", { name: /Sign in with Stanford$/ }),
    );

    expect(
      await screen.findByText("Unknown error. Please try again."),
    ).toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith("SSO sign-in failed", error);
    consoleError.mockRestore();
  });
});
