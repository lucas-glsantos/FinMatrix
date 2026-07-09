import { useCallback, useEffect, useRef, useState } from 'react'
import { buildAIPrompt } from '@/data/aiPrompt'
import type { ConsultationRecord } from '@/data/consultation'
import { useConsultationStorage } from '@/hooks/useConsultationStorage'
import { getInsight, type InsightData } from '@/services/aiService'

export const useInsight = (id: string) => {
  const isRequestPending = useRef(false)
  const { getFormData, updateConsultation } = useConsultationStorage()

  const [insight, setInsight] = useState<InsightData | null>(() => {
    const consultation = getFormData(id)

    if (consultation?.insight) {
      return consultation.insight
    }

    return null
  })

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Faz o uso de callback utilizando está função como array de dependências no useEffect
  const fetchInsight = useCallback(
    async (consultationId: string) => {
      const consultation = getFormData(consultationId)

      if (!consultation) {
        setError('Consulta não encontrada.')
        return
      }

      isRequestPending.current = true
      setIsLoading(true)
      setError(null)

      try {
        const prompt = buildAIPrompt(consultation)
        const data = await getInsight(prompt)
        setInsight(data)

        updateConsultation(consultationId, {
          ...consultation,
          insight: data,
        } as ConsultationRecord)
      } catch {
        setError('Erro ao gerar consulta. Tente novamente.')
      } finally {
        isRequestPending.current = false
        setIsLoading(false)
      }
    },
    [getFormData, updateConsultation],
  )

  useEffect(() => {
    // Evita loop de requisições para API do ChatBot
    if (insight || isLoading || error || isRequestPending.current) {
      return
    }

    fetchInsight(id)
  }, [id, insight, isLoading, error, fetchInsight])

  return { insight, isLoading, error, fetchInsight }
}
