import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import AppRoute from './Routes/AppRoute';
import './index.css'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
     <AppRoute></AppRoute>
  </BrowserRouter>,
)
