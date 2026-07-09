import { Button } from '@/components/shared/Button'
import { PageHero } from '@/components/shared/PageHero'
import { useConsultationStorage } from '@/hooks/useConsultationStorage'
import { calcMonthlySavings } from '@/utils/consultation'
import { parseCurrency } from '@/utils/currency'
import { CalendarClock, CheckCircle, Clock, Eye, Goal, PiggyBank, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function formatCurrency(value: string) {
  return Number(parseCurrency(value)).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function formatDate(isoString?: string) {
  if (!isoString) return 'Data desconhecida'

  return new Date(isoString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export function ConsultsHistoryPage() {
  const navigate = useNavigate()
  const { getAllConsultations } = useConsultationStorage()
  const consultations = getAllConsultations()

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
      <PageHero title="Histórico de Consultas" subtitle="Suas consultas financeiras anteriores" />

      {/* Lista vazia -> mensagem + botão "Nova Consulta" */}
      {consultations.length === 0 ? (
        <div className="flex flex-col items-center gap-6 py-20">
          <Clock size={48} className="text-muted-foreground" />
          <p className="text-muted-foreground text-center text-lg">Nenhuma consulta encontrada.</p>
          <Button variant="primary" icon={Plus} onClick={() => navigate('/')}>
            Nova Consulta
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {consultations.map((record) => {
            const montlySavings = calcMonthlySavings(record)

            return (
              <div
                key={record.id}
                className="bg-card rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] transition-opacity hover:opacity-90"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  {/* Info principal */}
                  <div className="flex-1 space-y-2">
                    {/* Nome da meta */}
                    <div className="flex items-center gap-2">
                      <Goal size={10} className="text-primary" />
                      <h2 className="text-foreground text-lg font-semibold">{record.goalName}</h2>
                    </div>

                    {/* Métricas */}
                    <div className="text-muted-foreground flex flex-wrap gap-x-6 gap-y-1 text-sm">
                      <span className="flex items-center gap-1">
                        <Goal size={14} />
                        Meta: R$ {formatCurrency(record.goalAmount)}
                      </span>
                      <span className="flex items-center gap-1">
                        <CalendarClock size={14} />
                        Prazo: {record.goalDeadline} meses
                      </span>
                      <span className="flex items-center gap-1">
                        <PiggyBank size={14} />
                        Economia: R${' '}
                        {montlySavings.toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                        /mês
                      </span>
                    </div>

                    {/* Data e Status */}
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-muted-foreground">{formatDate(record.createdAt)}</span>
                      {record.insight ? (
                        <span className="text-primary flex items-center gap-1">
                          <CheckCircle size={12} />
                          Insight gerado
                        </span>
                      ) : (
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Clock size={12} />
                          Insight pendente
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Botão - Ação */}
                  <Button
                    variant="primary"
                    icon={Eye}
                    onClick={() => navigate(`/resultado/${record.id}`)}
                  >
                    Visualizar
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}
