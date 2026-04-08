import { useState ,useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// import {data} from './api/data.js' 
function App() {
  const [count, setCount] = useState(0);
  
  
  return (
    <>
      <h1 className='header'>Inventory Management System</h1>
      <sub>To manage the Accesories and Products</sub>
      
    
      <table className='tab'>
        <tr classname='tab'>
          <th>Id</th>
          <th>Name</th>

          <th>Category</th>
          <th>Quantity</th>
          <th>Price</th>
          
        </tr>
        <tr>
         <td>1</td>
          <td>Sony TV</td>
          <td>Electronics</td>
          <td>2</td>
          <td>20000</td>
        </tr>
        <tr>
         <td>2</td>
          <td>SunX TV</td>
          <td>Electronics</td>
          <td>3</td>
          <td>20000</td>
        </tr>
        <tr>
         <td>3</td>
          <td>Paracetomol</td>
          <td>Medicine</td>
          <td>8</td>
          <td>20000</td>
        </tr>
        <tr>
         <td>4</td>
          <td>Bike</td>
          <td>Vehicles</td>
          <td>2</td>
          <td>40000</td>
        </tr>


      </table>
      
    </>
  )
}

export default App
