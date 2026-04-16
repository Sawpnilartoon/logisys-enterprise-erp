import RoutesFile from "./routes/RoutesFile";
import { AppProviders } from "./providers/AppProviders";
import ErrorBoundary from "./components/common/ErrorBoundary";

const App = () => {
  return (
    <ErrorBoundary>
      <AppProviders>
        <RoutesFile />
      </AppProviders>
    </ErrorBoundary>
  );
};

export default App;
