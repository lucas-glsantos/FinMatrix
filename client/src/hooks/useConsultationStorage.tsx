import { type ConsultationFormData, type ConsultationRecord } from '@/data/consultation'

const LOCAL_STORAGE_KEY = 'consultation-data'

export const useConsultationStorage = () => {
  const saveFormData = (formData: ConsultationFormData) => {
    const id = crypto.randomUUID()
    const record: ConsultationRecord = { ...formData, id, createdAt: new Date().toISOString() }

    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const savedData = storage ? (JSON.parse(storage) as ConsultationRecord[]) : []

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([...savedData, record]))

    return id
  }

  const getFormData = (id: string) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)

    if (!storage) {
      return null
    }

    const savedData = JSON.parse(storage) as ConsultationRecord[]
    return savedData.find((record) => record.id === id) || null
  }

  const updateConsultation = (id: string, data: ConsultationRecord) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const savedData = storage ? (JSON.parse(storage) as ConsultationRecord[]) : []

    const updated = savedData.map((record) => (record.id === id ? { ...data } : record))

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  const getAllConsultations = () => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)

    if (!storage) return []

    const savedData = JSON.parse(storage) as ConsultationRecord[]
    return savedData.sort((consultationA, consultationB) => {
      const dateA = consultationA.createdAt ? new Date(consultationA.createdAt).getTime() : 0
      const dateB = consultationB.createdAt ? new Date(consultationB.createdAt).getTime() : 0
      return dateB - dateA // Mais Recente Primeiro
    })
  }

  return { saveFormData, getFormData, updateConsultation, getAllConsultations }
}
