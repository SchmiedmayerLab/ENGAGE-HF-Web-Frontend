//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { type UserMessage } from "@/modules/firebase/models";
import { routes } from "@/modules/routes";
import { type PatientPageTab } from "@/routes/~_dashboard/~patients/~$id/~index";

export const isMessageRead = (message: UserMessage) => !!message.completionDate;

export const filterUnreadNotifications = (messages: UserMessage[]) =>
  messages.filter((notification) => !isMessageRead(notification));

export const parseMessageToLink = (message: UserMessage) => {
  const action = message.action;
  if (!action) return undefined;
  const actionParts = action.split("/");
  if (actionParts.at(0) === "users") {
    const userId = actionParts.at(1);
    const tab = actionParts.at(2);
    if (userId) {
      return routes.patients.patient(userId, "user", {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-assignment -- The patient route validates the tab and ignores unknown values.
        tab: tab as PatientPageTab,
      });
    }
  }
  return undefined;
};

export const getNotificationPatientId = (message: UserMessage) => {
  const action = message.action;
  if (!action) return null;
  const actionParts = action.split("/");
  if (actionParts.at(0) === "users") {
    return actionParts.at(1);
  }
  return null;
};
