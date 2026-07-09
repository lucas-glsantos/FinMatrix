import { Button } from '@/components/shared/Button'
import { RefreshCw, TriangleAlert } from 'lucide-react'

interface ErrorProps {
  consultationId: string
  message: string
  onRetry: () => void
}

export function Error({ consultationId, message, onRetry }: ErrorProps) {
  if (!consultationId || !message) {
    return null
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-6">
      <TriangleAlert className="text-red-500" />
      <p className="text-sm text-red-500">{message}</p>

      <Button variant="primary" className="px-6" icon={RefreshCw} onClick={onRetry}>
        Tentar Novamente
      </Button>
    </div>
  )
}
