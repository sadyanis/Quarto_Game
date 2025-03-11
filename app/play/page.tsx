import QuartoGame from "@/components/quarto-game"

export default function PlayPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 py-16">
      <h1 className="text-3xl font-bold text-center mb-8 text-foreground">Jouer à Quarto</h1>
      <QuartoGame />
    </main>
  )
}

