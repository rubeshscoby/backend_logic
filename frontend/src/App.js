import logo from './logo.svg';
import {useEffect, useState} from 'react'
import './App.css';

function App() {
   const [details,SetDetails] = useState([])

   useEffect( () => {
    fetch("http://localhost:5000/detail")
    .then(res => res.json())
    .then(data => SetDetails(data))
   },[])

  return (
   <div>
   <h1>Get data from backend</h1>
   <pre>{JSON.stringify(details,null,2)}</pre>
   </div>

  );
}

export default App;
