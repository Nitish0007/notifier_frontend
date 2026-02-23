import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { Column } from "./data-table"
import { DataTable } from "./data-table"

interface ResourceIndexPageProps<T extends { id: string | number }> {
  title: string
  description?: string
  createLabel?: string
  onCreate?: () => void
  data: T[]
  columns: Column<T>[]
  pageSize?: number
  onEdit?: (item: T) => void
  onDelete?: (item: T) => void
  onRowClick?: (item: T) => void
  isLoading?: boolean
}

export function ResourceIndexPage<T extends { id: string | number }>({
  title,
  description,
  createLabel = "New",
  onCreate,
  data,
  columns,
  pageSize = 10,
  onEdit,
  onDelete,
  onRowClick,
  isLoading,
}: ResourceIndexPageProps<T>) {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
        {onCreate && (
          <Button onClick={onCreate} className="gap-2">
            <Plus className="size-4" />
            {createLabel}
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="flex h-[400px] items-center justify-center rounded-md border bg-card/50">
          <p className="text-sm text-muted-foreground animate-pulse">Loading data...</p>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={data}
          pageSize={pageSize}
          onEdit={onEdit}
          onDelete={onDelete}
          onRowClick={onRowClick}
        />
      )}
    </div>
  )
}
