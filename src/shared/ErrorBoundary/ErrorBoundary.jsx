// [Week 4] Error Boundary — catches render errors thrown by any child component
// Angular equivalent: ErrorHandler service (global error handler)
//
// Key difference: Error Boundaries must be CLASS components in React.
// Hooks cannot catch render errors — this is one case where class components are still needed.
// Wrap around any feature that might fail (e.g., a page that fetches data).

import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  // Called when a child throws — update state to show fallback UI
  // Angular equivalent: handleError(error: any) in ErrorHandler
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '3rem', textAlign: 'center' }}>
          <h2>Something went wrong</h2>
          <p style={{ color: '#6b7280', margin: '0.5rem 0 1.5rem' }}>
            {this.state.error?.message}
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              padding: '0.5rem 1.25rem',
              background: '#4f46e5',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
