import 'react-loading-skeleton/dist/skeleton.css'
import Skeleton from 'react-loading-skeleton'

import { useInsight } from '@/hooks/useInsight'
import { Content } from '../Insights/Content'
import { Error } from '../Insights/Error'

interface InsightCardProps {
  consultationId: string
}

// Função que é Exportada InsightsCardAi
export function InsightsCardAi({ consultationId }: InsightCardProps) {
  const { insight, isLoading, error, fetchInsight } = useInsight(consultationId)
  console.log(insight) // Remover

  return (
    <div className="bg-card order-2 rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
      <div className="mb-3 flex items-center gap-1.5">
        <span>✨</span>
        <span className="text-primary text-xs font-semibold tracking-widest uppercase">
          Insight Financeiro Personalizado
        </span>
      </div>
      {/* Estado de carregamento */}
      {isLoading && (
        <div className="flex">
          <Skeleton
            count={10.5}
            baseColor="var(--color-skeleton-base)"
            highlightColor="var(--color-skeleton-highlight)"
            className="mb-3 flex rounded-lg"
            containerClassName="flex-1"
            inline
          />
        </div>
      )}
      {/* Estado de Erro/Falha na Consulta */}
      {!isLoading && error && (
        <Error
          consultationId={consultationId}
          message={error}
          onRetry={() => {
            fetchInsight(consultationId)
          }}
        />
      )}
      {/* Estado De Sucesso na Consulta */}
      {!isLoading && insight && !error && <Content insight={insight} />}
    </div>
  )
}
