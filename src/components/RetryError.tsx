import { Button } from './Button'
import { Notice } from './Notice'

interface Props {
  message: string
  onRetry: () => void
}

export function RetryError({ message, onRetry }: Props) {
  return (
    <div className="flex flex-col items-start gap-2">
      <Notice variant="alert">{message}</Notice>
      <Button onClick={onRetry}>Reintentar</Button>
    </div>
  )
}
