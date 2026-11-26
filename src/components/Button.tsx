import type { ButtonHTMLAttributes } from 'react'

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>

export function Button({ type = 'button', ...props }: Props) {
  return (
    <button
      {...props}
      type={type}
      className="cursor-pointer self-start rounded border border-gray-500 bg-gray-100 px-3 py-1.5 font-medium hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
    />
  )
}
