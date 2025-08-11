import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Leads from "./pages/Leads";
import Settings from "./pages/Settings";

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route index element={<Navigate to="/leads" replace/>}/>
          <Route path="/leads" element={<Leads/>}/>
          <Route path="/settings" element={<Settings/>}/>
          <Route path="*" element={<Navigate to="/leads" replace/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}