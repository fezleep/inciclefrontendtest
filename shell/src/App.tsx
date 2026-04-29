import React, { Suspense } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const RemoteApp = React.lazy(() => import('remote_workflow/App'))

export default function App() {
  return (
    <div>
      <h1>Shell</h1>

      <ErrorBoundary>
        <Suspense fallback={<div>Carregando...</div>}>
          <RemoteApp />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}