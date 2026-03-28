import React from "react";

interface ErrorBoundaryState {
  hasError: boolean,
  error: Error | null
}

interface ErrorBoundaryProps {
  children: React.ReactNode
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps,ErrorBoundaryState> {
  constructor(props:ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  static getDerivedStateFromError(error: Error):ErrorBoundaryState {
    return { hasError: true, error }
  }
  componentDidCatch(error: Error) { 
    console.error(error)
  }
  render(): React.ReactNode {
    const displayedError = this.state.error?.message || "something went wrong"
    if (this.state.hasError)
      return <h1>{ displayedError }</h1>
    return this.props.children
  }
}

export default ErrorBoundary