import App from "./App";
import { AppRouter } from "./AppRouter";
import ErrorBoundary from "./ErrorBoundaries";

function AppContainer() {
  return (
    <ErrorBoundary>
      <App>
        <AppRouter />
      </App>
    </ErrorBoundary>
  );
}

export default AppContainer;
