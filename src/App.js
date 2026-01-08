
import { useEffect, useState } from 'react';
import './App.css';

function App() {

  let [fe, setFetch] = useState([])

  useEffect(()=>{
    fetch('https://dummyjson.com/quotes')
 .then((res) => res.json())
.then(out => setFetch(out.quotes.slice(0,10)))
  },[])

  return (
 
    
    <>
        <ul>
      
     {fe.map((x)=><li>{x.id}  {x.quote}</li>)}
      
   </ul>
   
    </>
  );
}

export default App;
