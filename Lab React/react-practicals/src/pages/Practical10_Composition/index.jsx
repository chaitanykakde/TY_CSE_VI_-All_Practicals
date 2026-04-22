import PracticalShell from '../../components/PracticalShell'

function InfoCard({ title, badge, children, footer }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">{badge}</p>
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <div className="text-sm text-slate-700 dark:text-slate-300">{children}</div>
      <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">{footer}</div>
    </article>
  )
}

function Practical10Composition() {
  return (
    <PracticalShell id={10} title="Composition in React" description="S2 CO4: Build reusable component structures.">
      <div className="grid gap-4 md:grid-cols-2">
        <InfoCard title="Google-style Search Module" badge="Search UX" footer="Reusable card with custom content">
          Compose reusable UI blocks by injecting specific content through props and children.
        </InfoCard>
        <InfoCard title="Amazon-style Product Module" badge="Commerce UX" footer="Same wrapper, different use case">
          Parent layout stays stable while each card body customizes itself through composition.
        </InfoCard>
      </div>
    </PracticalShell>
  )
}

export default Practical10Composition
