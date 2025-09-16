import { Switch, Route } from "wouter";
import { queryClient } from "./components/lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import ChatApp from "./components/ChatApp";
import NotFound from "./components/NotFound";
import Prism from "./components/Prism";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ChatApp} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: -1,
        }}
      >
        <Prism
          animationType="rotate"
          timeScale={0.5}
          height={3.5}
          baseWidth={5.5}
          scale={3.6}
          hueShift={0}
          colorFrequency={1}
          noise={0.5}
          glow={0.6}
        />
      </div>
      <div className="dark">
        <Router />
      </div>
    </QueryClientProvider>
  );
}

export default App;