import TodoList from '@/components/TodoList'

export default function TodosPage() {
  return (
    <section className="grid gap-4">
      <div className="card-bright">
        <h1 className="text-2xl font-bold">Teendők</h1>
        <p className="mt-2 text-gray-700">Itt adhatod hozzá az új teendőket. A lista és a hangulat a böngészőben tárolódik, így frissítés után is megmarad.</p>
      </div>
      <TodoList />
    </section>
  )
}
