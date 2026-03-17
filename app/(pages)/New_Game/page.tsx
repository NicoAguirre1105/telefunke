'use client'

import { useState } from "react"
import Button from "@/app/_components/Button"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function NewGame() {


  const router = useRouter()

  // Form states

  const [gameMode, setGameMode] = useState<'bet' | 'no-bet'>("no-bet")
  const [roundSequence, setRoundSequence] = useState<'normal' | 'random' | 'player-choice'>("player-choice")
  const [betAmmount, setBetAmmount] = useState(0)

  const onGameModeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.currentTarget.value
    if (v === "bet") {
      setGameMode("bet")
      setBetAmmount(1)
      return
    }

    if (v === "no-bet") {
      setGameMode("no-bet")
      setBetAmmount(0)
      return
    }

    console.error("ERROR: Wrong value set to gameMode state")
  }

  const onRoundSequenceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.currentTarget.value
    if (v === "normal") {
      setRoundSequence("normal")
      return
    }

    if (v === "random") {
      setRoundSequence("random")
      return
    }

    if (v === "player-choice") {
      setRoundSequence("player-choice")
      return
    }
    
    console.error("ERROR: Wrong value set to roundSequence state")
  }

  const handleNextStep = () => {

    // Send form to DB. Put 'create mode' to know that the game hasn't started yet

    router.push("/Game_Players")
  }

  return(
  <main 
    className="
      flex flex-col
      w-full h-screen
      gap-5
      px-5 py-10">
    <div 
      className="
        flex self-start"
    >
      <Image 
        src="/icons/arrow_back_dark.svg"
        alt="return"
        width={24}
        height={24}
        className="icon"
        onClick={() => router.back()}
      />
      <h1 className="w-full text-3xl">
        Nueva Partida
      </h1>
    </div>
    <form 
      className="text-(--secondary) flex flex-col"
      >
      <h2 className="text-2xl font-semibold mb-2">
        Modo de juego
      </h2>
      <div className="flex ml-3 gap-2 text-xl mb-4 flex-col">
        <label>
          <input
            type="radio"
            name="game-mode"
            value="bet"
            checked={gameMode === "bet"}
            onChange={(e) => onGameModeChange(e)}
            className="mr-1 cursor-pointer"
          />
          Con apuesta
        </label>

        <label>
          <input
            type="radio"
            name="game-mode"
            value="no-bet"
            checked={gameMode === "no-bet"}
            onChange={(e) => onGameModeChange(e)}
            className="mr-1 cursor-pointer"
          />
          Sin apuesta
        </label>
        </div>
        {gameMode === "bet" && 
        <>
          <label 
            htmlFor="bet-ammount" 
            className="text-2xl font-semibold"
          >
            Apuesta por jugador
          </label>
          <div className="flex ml-3 mt-2 gap-1 text-xl border-b-3 border-(--primary) w-25 mb-5">
            <span className="">
              $
            </span>
            <input 
              type="number" 
              name="bet-ammount" 
              id="bet-ammount" 
              min={0}
              value={betAmmount}
              onChange={(e) => setBetAmmount(Number(e.target.value))}
              className="focus:outline-none"
            />
          </div>
        </>
        }
        <h2 className="text-2xl font-semibold mb-2">Orden de juego</h2>
        <div className="flex flex-col pl-3 text-xl">
          <label>
            <input
              type="radio"
              name="round-sequence"
              value="normal"
              checked={roundSequence === "normal"}
              onChange={(e) => onGameModeChange(e)}
              className="mr-1 cursor-pointer"
            />
            En orden
          </label>

          <label>
            <input
              type="radio"
              name="round-sequence"
              value="player-choice"
              checked={roundSequence === "random"}
              onChange={(e) => onRoundSequenceChange(e)}
              className="mr-1 cursor-pointer"
            />
            Aleatorio
          </label>

          <label>
            <input
              type="radio"
              name="round-sequence"
              value="player-choice"
              checked={roundSequence === "player-choice"}
              onChange={(e) => onRoundSequenceChange(e)}
              className="mr-1 cursor-pointer"
            />
            Selección por jugador
          </label>
        </div>
        <Button 
          variant="primary" 
          className="mt-10 text-2xl px-4 py-1 rounded-md w-fit self-center"
          onClick={handleNextStep} 
          type="button" 
        >
          Siguiente
        </Button>
    </form>
  </main>
  )
}