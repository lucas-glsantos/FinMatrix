import type { ConsultationFormData } from '@/data/consultation'
import { parseCurrency } from './currency'

export function calcMonthlySavings(data: ConsultationFormData) {
  return parseCurrency(data.income) - parseCurrency(data.expenses) - parseCurrency(data.debts)
}
