import React from 'react'
import { InputField } from './components/InputField'
import { DataTable, Column } from './components/DataTable'

type User = { id: number; name: string; email: string; role: string }

const sample: User[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@compute.io', role: 'Admin' },
  { id: 2, name: 'Grace Hopper', email: 'grace@navy.mil', role: 'Maintainer' },
  { id: 3, name: 'Alan Turing', email: 'alan@bletchley.uk', role: 'Reviewer' },
]

const columns: Column<User>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email', sortable: true },
  { key: 'role', header: 'Role', sortable: true }
]

export default function App() {
  const [value, setValue] = React.useState('')
  const [selected, setSelected] = React.useState<User[]>([])

  return (
    <div className="mx-auto max-w-5xl p-6 space-y-8">
      <h1 className="text-2xl font-bold">Frontend Assignment Demo</h1>

      <div className="card p-6 space-y-4">
        <h2 className="text-xl font-semibold">InputField</h2>
        <InputField
          label="Search"
          placeholder="Type to search..."
          helperText="Press Enter to submit"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          variant="outlined"
          size="md"
          clearable
        />
        <div className="text-sm text-gray-500">Value: {value || '—'}</div>
      </div>

      <div className="card p-6 space-y-4">
        <h2 className="text-xl font-semibold">DataTable</h2>
        <DataTable<User>
          data={sample}
          columns={columns}
          selectable
          onRowSelect={setSelected}
        />
        <div className="text-sm text-gray-500">
          Selected: {selected.map(s => s.name).join(', ') || 'None'}
        </div>
      </div>
    </div>
  )
}
