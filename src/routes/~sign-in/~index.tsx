//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { createFirebaseSignIn } from "@schmiedmayerlab/grove-design-system/firebase";
import { SignInForm } from "@schmiedmayerlab/grove-design-system/molecules/SignInForm";
import { createFileRoute } from "@tanstack/react-router";
import { AsideEngageLayout } from "@/components/AsideEngageLayout";
import { env } from "@/env";
import { auth, authProvider } from "@/modules/firebase/app";
import { getTitle } from "@/utils/head";
import johnsHopkingsLogoImg from "./johnsHopkinsLogo.png";
import michiganLogoImg from "./michiganLogo.png";
import stanfordLogoImg from "./stanfordLogo.png";

const firebaseSignIn = createFirebaseSignIn({
  auth,
  providers: [
    {
      name: "Stanford",
      provider: authProvider.stanford,
      icon: (
        <img
          src={stanfordLogoImg}
          alt="Stanford University logo"
          className="w-[22px]"
        />
      ),
    },
    {
      name: "Johns Hopkins",
      provider: authProvider.johnsHopkins,
      icon: (
        <img
          src={johnsHopkingsLogoImg}
          alt="Johns Hopkins University logo"
          className="w-[32px]"
        />
      ),
    },
    {
      name: "Michigan",
      provider: authProvider.michigan,
      icon: (
        <img
          src={michiganLogoImg}
          alt="University of Michigan logo"
          className="w-[51px]"
        />
      ),
    },
  ],
  enableEmailPassword: env.VITE_PUBLIC_EMAIL_PASSWORD_SIGN_IN,
});

const SignIn = () => (
  <AsideEngageLayout>
    <title>{getTitle("Sign In")}</title>
    <SignInForm
      {...firebaseSignIn}
      className="mx-auto w-[350px]"
      buttonSize="lg"
      onError={(error) => console.error("Sign-in failed", error)}
    />
  </AsideEngageLayout>
);

export const Route = createFileRoute("/sign-in/")({
  component: SignIn,
});
