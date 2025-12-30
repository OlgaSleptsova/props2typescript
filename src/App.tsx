
import './App.css'
import Listing from './components/Listing/Listing'
import data from './data/etsy.json' with {type:"json"}

function App() {
  const jsonFail=data
  return (
    
    <Listing items={jsonFail}/>
 
    )
    
  
}

export default App
 