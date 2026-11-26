import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'

type Props = Omit<LinkProps, 'className'>

export function TextLink(props: Props) {
  return (
    <Link
      {...props}
      className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
    />
  )
}
