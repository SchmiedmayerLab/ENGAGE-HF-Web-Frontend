//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { PageTitle } from "@schmiedmayerlab/grove-design-system/molecules/DashboardLayout";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import {
  currentUserQueryOptions,
  useUser,
} from "@/modules/firebase/UserProvider";
import { NotificationsTable } from "@/modules/notifications/NotificationsTable";
import { notificationQueries } from "@/modules/notifications/queries";
import { queryClient } from "@/modules/query/queryClient";
import { getTitle } from "@/utils/head";
import { DashboardLayout } from "../DashboardLayout";

const NotificationsPage = () => {
  const { auth } = useUser();
  const { data: notifications } = useSuspenseQuery(
    notificationQueries.list({ userId: auth.uid }),
  );

  return (
    <DashboardLayout
      title={<PageTitle title="Notifications" icon={<Bell />} />}
    >
      <title>{getTitle("Notifications")}</title>
      <NotificationsTable notifications={notifications} />
    </DashboardLayout>
  );
};

export const Route = createFileRoute("/_dashboard/notifications/")({
  component: NotificationsPage,
  loader: async () => {
    const user = await queryClient.query({
      ...currentUserQueryOptions(),
      staleTime: "static",
    });
    await queryClient.query({
      ...notificationQueries.list({ userId: user.auth.uid }),
      staleTime: "static",
    });
  },
});
