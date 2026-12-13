import { Component, type ErrorInfo, type ReactNode } from "react";
import { Link } from "react-router";
import { ROUTES } from "../routes";

interface PageErrorBoundaryProps {
  children?: ReactNode;
  resetKey: string;
}

interface PageErrorBoundaryState {
  failed: boolean;
}

export class PageErrorBoundary extends Component<
  PageErrorBoundaryProps,
  PageErrorBoundaryState
> {
  state: PageErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): PageErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(error, info.componentStack);
  }

  componentDidUpdate(prev: PageErrorBoundaryProps): void {
    if (this.state.failed && prev.resetKey !== this.props.resetKey) {
      this.setState({ failed: false });
    }
  }

  private reset = (): void => {
    this.setState({ failed: false });
  };

  render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="page-error">
        <h1>Something went wrong</h1>
        <p>This page could not be displayed. Try again, or go back to Home.</p>
        <button type="button" onClick={this.reset}>
          Try again
        </button>
        <Link to={ROUTES.home}>Go to Home</Link>
      </div>
    );
  }
}
