import { ConsultationForm } from '@/components/features/Consultation/Form'
import { ConsultationHero } from '@/components/features/Consultation/Hero'

export function ConsultsFormPage() {
  return (
    <main className="mx-auto max-w-xl px-4 py-10 sm:py-14">
      <ConsultationHero />
      <ConsultationForm />
    </main>
  )
}
