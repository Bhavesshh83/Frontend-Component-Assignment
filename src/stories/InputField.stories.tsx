import type { Meta, StoryObj } from '@storybook/react'
import React from 'react'
import { InputField, InputFieldProps } from '../components/InputField'

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    docs: {
      description: {
        component:
          'A flexible input component supporting variants, sizes, helper/error text, loading and optional clear/password toggle. Accessible by default.'
      }
    }
  },
  argTypes: {
    variant: { control: 'radio', options: ['filled', 'outlined', 'ghost'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    loading: { control: 'boolean' },
    invalid: { control: 'boolean' },
  }
}
export default meta
type Story = StoryObj<typeof InputField>

export const Playground: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    helperText: 'We’ll never share your email.',
    variant: 'outlined',
    size: 'md'
  }
}

export const ErrorState: Story = {
  args: {
    label: 'Username',
    placeholder: 'Choose a unique username',
    errorMessage: 'Username already taken',
    invalid: true
  }
}

export const PasswordWithToggle: Story = {
  render: (args: InputFieldProps) => {
    const [val, setVal] = React.useState('')
    return (
      <div className="max-w-md">
        <InputField {...args} value={val} onChange={(e)=>setVal(e.target.value)} />
      </div>
    )
  },
  args: {
    label: 'Password',
    type: 'password',
    passwordToggle: true,
    placeholder: '••••••••'
  }
}

export const Loading: Story = {
  args: {
    label: 'Search',
    placeholder: 'Type to search...',
    loading: true,
    clearable: true
  }
}
