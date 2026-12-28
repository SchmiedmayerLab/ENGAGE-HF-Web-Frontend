//
// This source file is part of the ENGAGE-HF Web Frontend open-source project
//
// SPDX-FileCopyrightText: 2023 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { DataTableFeatures } from "@schmiedmayerlab/grove-design-system/components/DataTable";
import { SideLabel } from "@schmiedmayerlab/grove-design-system/components/SideLabel";
import { Switch } from "@schmiedmayerlab/grove-design-system/components/Switch";
import type { Table } from "@tanstack/table-core";
import type { UserMessage } from "@/modules/firebase/models";
import { columnIds } from "./helpers";

interface ShowUnreadOnlySwitchProps {
  table: Table<DataTableFeatures, UserMessage>;
}

export const ShowUnreadOnlySwitch = ({ table }: ShowUnreadOnlySwitchProps) => {
  const showsUnreadOnly = table.store.state.columnFilters.some(
    (filter) => filter.id === columnIds.isRead && filter.value === false,
  );

  return (
    <SideLabel label="Show unread only">
      <Switch
        checked={showsUnreadOnly}
        onCheckedChange={() =>
          table.setColumnFilters((filters) =>
            showsUnreadOnly
              ? filters.filter((filter) => filter.id !== columnIds.isRead)
              : [...filters, { id: columnIds.isRead, value: false }],
          )
        }
      />
    </SideLabel>
  );
};
