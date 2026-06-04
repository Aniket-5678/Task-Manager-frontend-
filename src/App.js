
import './App.css';
import {Routes , Route} from "react-router-dom" ;
import Home from './components/Layout/Home';
import Login from './components/pages/Login';
import Dashboard from './components/pages/Dashboard';
import  { Toaster } from 'react-hot-toast';

function App() {
  return (
      <div>
         <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1f2937", // dark gray
            color: "#fff",
            padding: "12px 16px",
            borderRadius: "10px",
            fontSize: "14px",
          },

          success: {
            style: {
              background: "#16a34a", // green
              color: "#fff",
            },
          },

          error: {
            style: {
              background: "#dc2626", // red
              color: "#fff",
            },
          },
        }}
      />
<Routes>
  <Route path='/' element={<Home/> } />
  <Route path='/login' element={<Login/>}/>
  <Route path="/dashboard" element={<Dashboard />}  />
</Routes>
      </div>
  );
}

export default App;
