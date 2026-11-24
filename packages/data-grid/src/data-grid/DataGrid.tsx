import { memo } from "react";
import { type RowData } from "@tanstack/react-table";

import { BaseUITable } from "@org/ui";

import { useDataGrid } from "../hooks/useDataGrid";
import type { DataGridProps } from "../types/data-grid-props";
import { DataGridFooter } from "./DataGridFooter/DataGridFooter";

function DataGridComponent<TData extends RowData>(props: DataGridProps<TData>) {
  const table = useDataGrid(props);

  const leafColumnCount =
    table.getVisibleLeafColumns?.().length ?? table.getAllLeafColumns().length;

  return (
    <div>
      <BaseUITable>
        <BaseUITable.Header>
          {table.getHeaderGroups().map((headerGroup) => (
            <BaseUITable.Row key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <BaseUITable.Head
                    key={header.id}
                    colSpan={header.colSpan}
                    scope={header.colSpan > 1 ? "colgroup" : "col"}
                  >
                    {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                  </BaseUITable.Head>
                );
              })}
            </BaseUITable.Row>
          ))}
        </BaseUITable.Header>
        <BaseUITable.Body>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <BaseUITable.Row
                key={row.id}
                data-state={row.getIsSelected?.() ? "selected" : undefined}
              >
                {(row.getVisibleCells?.() ?? row.getAllCells()).map((cell) => (
                  <BaseUITable.Cell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </BaseUITable.Cell>
                ))}
              </BaseUITable.Row>
            ))
          ) : (
            <BaseUITable.Row>
              <BaseUITable.Cell colSpan={leafColumnCount} className="h-24 text-center">
                No results.
              </BaseUITable.Cell>
            </BaseUITable.Row>
          )}
        </BaseUITable.Body>
        <DataGridFooter table={table} />
      </BaseUITable>
    </div>
  );
}

export const DataGrid = memo(DataGridComponent) as typeof DataGridComponent;
