//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { FirebaseError } from "firebase/app";
import type { Auth } from "firebase/auth";
import { vitest } from "vitest";
import { renderWithMessages } from "@/modules/tests/helpers";
import { messages } from "../SignInForm";
import { EmailPasswordForm } from "./EmailPasswordForm";

const authMock = {} as Auth;
const signInWithEmailAndPasswordMock = vitest.fn();

vitest.mock("firebase/auth");

const getEmailField = () => screen.getByLabelText("Email");
const getPasswordField = () => screen.getByLabelText("Password");
const getSubmitButton = () => screen.getByRole("button");

const validCreds = {
  email: "example@example.com",
  // eslint-disable-next-line sonarjs/no-hardcoded-passwords -- test fixture for a mocked sign-in
  password: "example1234",
};

const signIn = async () => {
  const user = userEvent.setup();
  await user.type(getEmailField(), validCreds.email);
  await user.type(getPasswordField(), validCreds.password);
  await user.click(getSubmitButton());
};

describe("EmailPasswordForm", () => {
  beforeEach(() => {
    vitest.resetAllMocks();
  });

  it("calls signIn function", async () => {
    renderWithMessages(
      <EmailPasswordForm
        signInWithEmailAndPassword={signInWithEmailAndPasswordMock}
        auth={authMock}
      />,
      messages,
    );
    await signIn();

    expect(signInWithEmailAndPasswordMock).toHaveBeenLastCalledWith(
      expect.anything(),
      validCreds.email,
      validCreds.password,
    );
  });

  it("validates against empty values", async () => {
    const user = userEvent.setup();
    renderWithMessages(
      <EmailPasswordForm
        signInWithEmailAndPassword={signInWithEmailAndPasswordMock}
        auth={authMock}
      />,
      messages,
    );

    await user.type(getPasswordField(), "something");
    await user.click(getSubmitButton());

    expect(getEmailField()).toHaveAccessibleErrorMessage();
    expect(signInWithEmailAndPasswordMock).not.toHaveBeenCalled();
  });

  it("handles invalid creds error", async () => {
    signInWithEmailAndPasswordMock.mockImplementation(() => {
      throw new FirebaseError("auth/invalid-credential", "invalidcreds");
    });
    renderWithMessages(
      <EmailPasswordForm
        signInWithEmailAndPassword={signInWithEmailAndPasswordMock}
        auth={authMock}
      />,
      messages,
    );

    await signIn();

    expect(
      screen.getByText("Provided credentials are wrong. Please try again."),
    ).toBeInTheDocument();
  });

  it("names other Firebase errors by their code", async () => {
    signInWithEmailAndPasswordMock.mockImplementation(() => {
      throw new FirebaseError("auth/too-many-requests", "throttled");
    });
    renderWithMessages(
      <EmailPasswordForm
        signInWithEmailAndPassword={signInWithEmailAndPasswordMock}
        auth={authMock}
      />,
      messages,
    );

    await signIn();

    expect(
      screen.getByText(
        "Sign in error: auth/too-many-requests. Please try again.",
      ),
    ).toBeInTheDocument();
  });

  it("reports errors that are not from Firebase as unknown", async () => {
    signInWithEmailAndPasswordMock.mockImplementation(() => {
      throw new Error("offline");
    });
    renderWithMessages(
      <EmailPasswordForm
        signInWithEmailAndPassword={signInWithEmailAndPasswordMock}
        auth={authMock}
      />,
      messages,
    );

    await signIn();

    expect(
      screen.getByText("Unknown error. Please try again."),
    ).toBeInTheDocument();
  });
});
