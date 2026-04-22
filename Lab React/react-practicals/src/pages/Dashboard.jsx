import PracticalCard from '../components/PracticalCard'
import { practicals } from '../data/practicals'

function Dashboard() {
  return (
    <section>
      <div className="mb-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-lg">
        <p className="text-sm uppercase tracking-widest text-blue-100">Central Dashboard</p>
        <h1 className="text-3xl font-bold">React Practical Lab System</h1>
        <p className="mt-2 max-w-3xl text-blue-100">
          Practical implementations inspired by modern product-grade UI patterns used in leading apps.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {practicals.map((practical) => (
          <PracticalCard key={practical.id} practical={practical} />
        ))}
      </div>
    </section>
  )
}

export default Dashboard
