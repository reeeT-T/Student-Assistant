import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

function Dashboard() {
  return (
    <div>
      <h1 className="text-4xl font-bold">
        Dashboard
      </h1>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}