import Button from "./_components/Button";

export default function Home() {
  return (
    <main 
      className="
        flex flex-col items-center justify-center 
        w-full h-screen
        gap-5"
    >
      <h1 className="text-7xl text-(--secondary) font-bold mb-10 cursor-default">Telefunke</h1>
      <Button variant="primary" className="text-4xl px-4 py-3 rounded-xl font-medium">
        Crear Partida
      </Button>
      <Button variant="secondary" className="text-2xl px-3 py-2 rounded-xl min-w-45 font-medium">
        Historial
      </Button>
      <Button variant="secondary" className="text-2xl px-3 py-2 rounded-xl min-w-45 font-medium">
        Configuración
      </Button>
    </main>
  );
}