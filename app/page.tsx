'use client'

import Button from "./_components/Button";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter()

  return (
    <main 
      className="
        flex flex-col items-center justify-center 
        w-full h-screen
        gap-5"
    >
      <h1 className="text-7xl text-(--secondary) font-bold mb-10 cursor-default">
        Telefunke
      </h1>
      <Button 
        variant="primary" 
        className="text-4xl px-4 py-3 rounded-xl font-medium" 
        onClick={() => {router.push("/New_Game")}}
      >
      Crear Partida
      </Button>
      <Button 
        variant="secondary" 
        className="text-2xl px-3 py-2 rounded-xl min-w-45 font-medium" 
        onClick={() => {router.push("/New_Game")}}
      >
      Historial
      </Button>
      <Button 
        variant="secondary" 
        className="text-2xl px-3 py-2 rounded-xl min-w-45 font-medium" 
        onClick={() => {router.push("/New_Game")}}
      >
      Configuración
      </Button>
    </main>
  );
}