import PracticalShell from '../../components/PracticalShell'

const setupSteps = [
  { title: 'Install Node.js LTS', detail: 'Verify installations using node -v and npm -v.' },
  { title: 'Scaffold project', detail: 'Use Vite React template for modern build tooling.' },
  { title: 'Install dependencies', detail: 'Install React Router and Tailwind packages.' },
  { title: 'Configure Tailwind', detail: 'Set content paths and include directives in index.css.' },
  { title: 'Run development server', detail: 'Start app with npm run dev and open local URL.' },
]

const commands = [
  'npm create vite@latest react-practicals -- --template react',
  'cd react-practicals',
  'npm install',
  'npm install react-router-dom',
  'npm install -D tailwindcss postcss autoprefixer',
  'npx tailwindcss init -p',
  'npm run dev',
]

function Practical1Setup() {
  return (
    <PracticalShell
      id={1}
      title="Environment Setup for React"
      description="S1 CO1: Setup workflow and foundational commands."
    >
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/70">
          <h2 className="mb-4 text-lg font-semibold">Production Setup Checklist</h2>
          <ol className="space-y-3">
            {setupSteps.map((step, index) => (
              <li key={step.title} className="flex gap-3 rounded-xl bg-white p-3 shadow-sm dark:bg-slate-900">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-100">{step.title}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl bg-slate-950 p-5 font-mono text-sm text-emerald-300">
          <p className="mb-3 text-xs uppercase tracking-widest text-emerald-500">Terminal Commands</p>
          <div className="space-y-2">
            {commands.map((command) => (
              <p key={command} className="rounded bg-slate-900 px-3 py-2 text-emerald-300">
                $ {command}
              </p>
            ))}
          </div>
        </div>
      </div>
    </PracticalShell>
  )
}

export default Practical1Setup
