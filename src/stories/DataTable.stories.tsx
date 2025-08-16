import type { Meta, StoryObj } from '@storybook/react'
import React from 'react'
import { DataTable, Column } from '../components/DataTable'

type User = { id: number; name: string; email: string; role: string }

const data: User[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@compute.io', role: 'Admin' },
  { id: 2, name: 'Grace Hopper', email: 'grace@navy.mil', role: 'Maintainer' },
  { id: 3, name: 'Alan Turing', email: 'alan@bletchley.uk', role: 'Reviewer' },
]

const columns: Column<User>[] = [
  { key: 'id', header: 'ID', sortable: true, width: '5rem' },
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email', sortable: true },
  { key: 'role', header: 'Role', sortable: true },
]

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable<User>,
  parameters: {
    docs: {
      description: {
        component:
          'Generic DataTable with sorting, optional row selection, and loading/empty states. Keyboard and screen reader friendly.'
      }
    }
  }
}
export default meta
type Story = StoryObj<typeof DataTable<User>>

export const Basic: Story = {
  args: {
    data,
    columns
  }
}

export const Selectable: Story = {
  render: (args) => {
    const [selected, setSelected] = React.useState<User[]>([])
    return (
      <div className="space-y-2">
        <DataTable<User> {...args} onRowSelect={setSelected} />
        <div>Selected: {selected.map(s => s.name).join(', ') || 'None'}</div>
      </div>
    )
  },
  args: {
    data,
    columns,
    selectable: true
  }
}

export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true
  }
}

export const Empty: Story = {
  args: {
    data: [],
    columns,
    emptyMessage: 'Nothing to show here.'
  }
}
