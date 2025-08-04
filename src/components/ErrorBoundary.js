import React, { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { hasError: false, error: null };
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error Boundary caught:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="alert alert-danger m-3">
          <h3>Something went wrong!</h3>
          <p>{this.state.error.message}</p>
          <button onClick={this.handleReset} className="btn btn-warning">
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}