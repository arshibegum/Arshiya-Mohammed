import { Component, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

class RootErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-[#F6F4EF] text-[#141413] flex items-center justify-center p-6">
          <div className="max-w-md rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-6">
            <h1 className="text-lg font-bold">Unable to render page</h1>
            <p className="mt-2 text-sm text-[#4E4D47]">
              {this.state.error?.message || 'Unexpected application error.'}
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </StrictMode>,
);
