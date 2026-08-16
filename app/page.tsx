export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800 text-white px-6">
      <div className="max-w-xl text-center space-y-4">
        <h1 className="text-4xl font-bold">🚧 SPO Transfer</h1>
        <p className="text-lg text-slate-300">
          Сервис для поиска вузов с бюджетными местами и путями перевода
          для студентов СПО — в активной разработке.
        </p>
        <p className="text-sm text-slate-400">
          Проект в рамках Vibeathon 2026 · следите за обновлениями
        </p>
      </div>
    </main>
  );
}