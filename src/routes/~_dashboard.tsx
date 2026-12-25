//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { ErrorState } from "@schmiedmayerlab/grove-design-system/components/ErrorState";
import { Spinner } from "@schmiedmayerlab/grove-design-system/components/Spinner";
import { StateContainer } from "@schmiedmayerlab/grove-design-system/components/StateContainer";
import { PageTitle } from "@schmiedmayerlab/grove-design-system/molecules/DashboardLayout";
import { createFileRoute } from "@tanstack/react-router";
import { ShieldX } from "lucide-react";
import { currentUserQueryOptions } from "@/modules/firebase/UserProvider";
import { queryClient } from "@/modules/query/queryClient";
import { DashboardLayout } from "@/routes/~_dashboard/DashboardLayout";

export const Route = createFileRoute("/_dashboard")({
  loader: () =>
    queryClient.query({ ...currentUserQueryOptions(), staleTime: "static" }),
  pendingComponent: () => (
    <DashboardLayout>
      <StateContainer grow className="min-h-screen">
        <Spinner />
      </StateContainer>
    </DashboardLayout>
  ),
  errorComponent: ({ error }) => (
    <DashboardLayout title={<PageTitle title="Error" icon={<ShieldX />} />}>
      <StateContainer grow>
        <ErrorState>
          Unhandled error happened. Please try again later.
          <br />
          Message: {error instanceof Error ? error.message : String(error)}
        </ErrorState>
      </StateContainer>
    </DashboardLayout>
  ),
});
