import PracticalShell from '../../components/PracticalShell'

const deploymentSteps = [
  'Build production files using npm run build.',
  'Open IIS Manager and create a new website for the dist folder.',
  'Enable static content and configure default document.',
  'Use FileZilla to connect to remote server via SFTP/FTP.',
  'Upload dist contents to the server web root folder.',
  'Restart website and verify route fallback configuration.',
]

function Practical15Deployment() {
  return (
    <PracticalShell id={15} title="Deploying on IIS and FileZilla" description="S2 CO4: Deployment process demonstration.">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <h2 className="mb-3 text-lg font-semibold">Deployment Checklist</h2>
          <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {deploymentSteps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-lg bg-white p-3 dark:bg-slate-900">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl bg-slate-950 p-4 font-mono text-sm text-emerald-300">
          <p className="mb-2 text-xs uppercase tracking-widest text-emerald-500">Deployment Commands</p>
          <p className="rounded bg-slate-900 px-3 py-2">npm run build</p>
          <p className="mt-2 rounded bg-slate-900 px-3 py-2"># IIS: point site path to dist/</p>
          <p className="mt-2 rounded bg-slate-900 px-3 py-2"># FileZilla: upload build output</p>
          <p className="mt-2 rounded bg-slate-900 px-3 py-2"># Verify https://your-domain</p>
        </div>
      </div>
    </PracticalShell>
  )
}

export default Practical15Deployment
