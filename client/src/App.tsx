import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "@/pages/landing";
import AuthPage from "@/pages/Auth"; // the login/signup page

function AppContent() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return <AppContent />;
}

export default App;
