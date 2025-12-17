import { Route, Routes } from "react-router";
import App from "./App";
import ThreeWaysSum from "./pages/ThreeWaysSum";
import FancyForm from "./pages/FancyForm";
import MessyReact from "./pages/MessyReact";
import NotFound from "./pages/NotFound";
import DefaultLayout from "./layouts/default";

export function AppRoutes() {
  return (
    <Routes>
      <Route index element={<App />} />

      <Route path="/" element={<DefaultLayout />}>
        <Route path="/three-ways-sum" element={<ThreeWaysSum />} />
        <Route path="/currency-exchange-form" element={<FancyForm />} />
        <Route path="/messy-react" element={<MessyReact />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
