//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { act, renderHook } from "@testing-library/react";
import { type Auth, onAuthStateChanged, type User } from "firebase/auth";
import { vitest } from "vitest";
import { useAuthUser } from "./hooks";

vitest.mock("firebase/auth");

const authMock = {} as Auth;

describe("useAuthUser", () => {
  it("follows the authentication state and unsubscribes on unmount", () => {
    const unsubscribe = vitest.fn();
    let notify: ((user: User | null) => void) | undefined;
    vitest.mocked(onAuthStateChanged).mockImplementation((_auth, observer) => {
      notify = observer as (user: User | null) => void;
      return unsubscribe;
    });

    const { result, unmount } = renderHook(() => useAuthUser(authMock));
    expect(result.current).toBeUndefined();

    const user = { uid: "uid-1" } as User;
    act(() => notify?.(user));
    expect(result.current).toBe(user);

    act(() => notify?.(null));
    expect(result.current).toBeNull();

    unmount();
    expect(unsubscribe).toHaveBeenCalledOnce();
  });
});
