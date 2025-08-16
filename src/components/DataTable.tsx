import React from 'react'

export type Column<T> = {
  key: keyof T | string
  header: string
  accessor?: (row: T) => React.ReactNode
  sortable?: boolean
  width?: string
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  selectable?: boolean
  onRowSelect?: (selectedRows: T[]) => void
  emptyMessage?: string
  className?: string
}

type SortState<T> = { key: keyof T | string; direction: 'asc' | 'desc' } | null

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  emptyMessage = 'No data',
  className = ''
}: DataTableProps<T>) {
  const [selected, setSelected] = React.useState<Set<number>>(new Set())
  const [sort, setSort] = React.useState<SortState<T>>(null)

  const toggleRow = (idx: number) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      onRowSelect?.(Array.from(next).map(i => data[i]))
      return next
    })
  }

  const toggleAll = () => {
    setSelected(prev => {
      if (prev.size === data.length) {
        onRowSelect?.([])
        return new Set()
      } else {
        const all = new Set<number>(data.map((_, i) => i))
        onRowSelect?.(Array.from(all).map(i => data[i]))
        return all
      }
    })
  }

  const sorted = React.useMemo(() => {
    if (!sort) return data
    const col = sort.key
    const dir = sort.direction === 'asc' ? 1 : -1
    return [...data].sort((a, b) => {
      const va = (typeof col === 'string' ? a[col] : a[col as keyof T]) as any
      const vb = (typeof col === 'string' ? b[col] : b[col as keyof T]) as any
      if (va == null && vb == null) return 0
      if (va == null) return -1 * dir
      if (vb == null) return 1 * dir
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
      return String(va).localeCompare(String(vb)) * dir
    })
  }, [data, sort])

  const onSortClick = (key: keyof T | string, sortable?: boolean) => {
    if (!sortable) return
    setSort(prev => {
      if (!prev || prev.key !== key) return { key, direction: 'asc' }
      return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
    })
  }

  return (
    <div className={`overflow-x-auto rounded-2xl border bg-white dark:bg-gray-900 dark:border-gray-800 ${className}`}>
      <table className="min-w-full text-left text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
          <tr>
            {selectable && (
              <th className="px-4 py-3 w-10">
                <input
                  type="checkbox"
                  aria-label="Select all rows"
                  checked={selected.size === data.length && data.length > 0}
                  onChange={toggleAll}
                />
              </th>
            )}
            {columns.map((c, i) => (
              <th key={i} style={{ width: c.width }} className="px-4 py-3 font-semibold select-none">
                <button
                  type="button"
                  className={`inline-flex items-center gap-1 ${c.sortable ? 'hover:underline' : ''}`}
                  onClick={() => onSortClick(c.key, c.sortable)}
                  aria-label={c.sortable ? `Sort by ${c.header}` : undefined}
                >
                  {c.header}
                  {sort && sort.key === c.key && (
                    <span aria-hidden>{sort.direction === 'asc' ? '▲' : '▼'}</span>
                  )}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y dark:divide-gray-800">
          {loading ? (
            <tr>
              <td className="px-4 py-6 text-center text-gray-500" colSpan={columns.length + (selectable ? 1 : 0)}>
                Loading...
              </td>
            </tr>
          ) : sorted.length === 0 ? (
            <tr>
              <td className="px-4 py-6 text-center text-gray-500" colSpan={columns.length + (selectable ? 1 : 0)}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sorted.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50/60 dark:hover:bg-gray-800/60">
                {selectable && (
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      aria-label={`Select row ${idx + 1}`}
                      checked={selected.has(idx)}
                      onChange={() => toggleRow(idx)}
                    />
                  </td>
                )}
                {columns.map((c, i) => (
                  <td key={i} className="px-4 py-3 whitespace-nowrap text-gray-800 dark:text-gray-100">
                    {c.accessor ? c.accessor(row) : String(row[c.key as keyof T] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
