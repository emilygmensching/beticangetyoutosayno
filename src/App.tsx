import { BrowserRouter, Route, Routes } from "react-router-dom";
import Game from "./pages/game";
import { ThemeProvider } from "@/components/theme-provider";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Game />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
