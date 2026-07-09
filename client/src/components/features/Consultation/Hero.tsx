// IMG Piggy - Substituir por uma aderente ao tema FinMatrix
// import PiggyBankImage from '@/assets/images/piggy-bank.png'

export function ConsultationHero() {
  return (
    <div className="mb-8 text-center">
      <div className="flex flex-col items-center sm:flex-row">
        <h1 className="text-foreground text-3xl font-semibold sm:text-4xl">
          Que tal planejarmos seu Futuro
        </h1>

        {/* Mudar para ícone SVG */}
        <img src="" alt="" aria-hidden="true" className="h-16 w-16 sm:-mt-2 sm:-ml-3" />
      </div>
      <p className="text-muted-foreground text-sm">
        Responda algumas questões para ter insights Financeiros Personalizados.
      </p>
    </div>
  )
}
