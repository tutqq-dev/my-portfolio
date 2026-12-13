import { CalendarErrorBoundary } from "./CalendarErrorBoundary";
import { GitHubCalendar } from "react-github-calendar";
import { site } from "../../config/site";

/** Five-step scale that ends at the recorded color `#c084f5` (R6.9, design.md "Third-party wrappers"). */
const CALENDAR_THEME = {
  dark: ["#1e122a", "#422b57", "#6f4b8f", "#9868c3", "#c084f5"],
};

/** The contribution calendar for the owner, with its own error boundary. */
export function GithubCalendar() {
  return (
    <CalendarErrorBoundary>
      <GitHubCalendar
        username={site.githubUsername}
        blockSize={15}
        blockMargin={5}
        fontSize={16}
        colorScheme="dark"
        theme={CALENDAR_THEME}
        throwOnError
      />
    </CalendarErrorBoundary>
  );
}
