import { Component, type ReactNode } from "react";

interface CalendarBoundaryProps {
  children?: ReactNode;
}

interface CalendarBoundaryState {
  failed: boolean;
}

/** Renders nothing in place of the calendar when it throws (R6.10). */
export class CalendarErrorBoundary extends Component<
  CalendarBoundaryProps,
  CalendarBoundaryState
> {
  state: CalendarBoundaryState = { failed: false };

  static getDerivedStateFromError(): CalendarBoundaryState {
    return { failed: true };
  }

  render(): ReactNode {
    return this.state.failed ? null : this.props.children;
  }
}
