import logo from './logo.svg';
import './App.css';
import Login from './Login';
import Dashboard from './Dashboard';
import { useState } from 'react';

function App() {
  const [isLogin, setLogin] = useState(false);
  return (

    <div>
      {isLogin ? (
        <Dashboard />
      ) : (
        <Login onLogin={()=>setLogin(true)}/>
      )}
    </div>
  );
}

export default App;
