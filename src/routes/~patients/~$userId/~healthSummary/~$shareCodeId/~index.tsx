//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { ErrorState } from "@schmiedmayerlab/grove-design-system/components/ErrorState";
import { InputOTP } from "@schmiedmayerlab/grove-design-system/components/InputOTP";
import { Spinner } from "@schmiedmayerlab/grove-design-system/components/Spinner";
import { base64ToBlob } from "@schmiedmayerlab/grove-design-system/utils/file";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { AsideEngageLayout } from "@/components/AsideEngageLayout";
import { callables } from "@/modules/firebase/app";
import { getTitle } from "@/utils/head";

const ViewHealthSummary = () => {
  const { userId, shareCodeId } = Route.useParams();

  const exportHealthSummaryMutation = useMutation({
    mutationFn: callables.exportHealthSummary,
    onSuccess: ({ data }) => {
      const blob = base64ToBlob(data.content, "application/pdf");
      const url = URL.createObjectURL(blob);
      window.location.href = url;
    },
  });

  return (
    <AsideEngageLayout>
      <title>{getTitle("View Health Summary")}</title>
      <div className="relative flex flex-col items-center">
        {exportHealthSummaryMutation.isPending && (
          <div className="bg-page/60 animate-in fade-in zoom-in absolute top-0 left-0 z-10 flex size-full items-center justify-center">
            <Spinner />
          </div>
        )}
        <h1 className="mb-1 text-center text-2xl font-bold">
          View Health Summary
        </h1>
        <p className="text-foreground-muted mb-6 text-center text-sm">
          Enter one-time code to view the report
        </p>
        <InputOTP
          maxLength={4}
          inputMode="text"
          onComplete={(shareCode: string) =>
            exportHealthSummaryMutation.mutate({
              userId,
              shareCodeId,
              shareCode,
            })
          }
        />
        {exportHealthSummaryMutation.isError && (
          <ErrorState className="mt-8">
            Unable to view report. Your access code may be incorrect or expired.
            <br />
            Please try again.
          </ErrorState>
        )}
      </div>
    </AsideEngageLayout>
  );
};

export const Route = createFileRoute(
  "/patients/$userId/healthSummary/$shareCodeId/",
)({
  component: ViewHealthSummary,
});
