import "./App.css";
import { ChaiCard } from "./components/ChaiCard";
import { Counter } from "./components/Counter";

import type { Chai } from "./types";

import ChaiList from "./components/ChaiList";

const menu: Chai[] = [
  {id: 1, name: "masala", price:25},
  {id: 2, name: "ginger", price:30},
  {id: 3, name: "earl grey", price:35}
]
function App() {
  return(
    <>
      <div>
        <h1>React TypeScript App</h1>
        <ChaiCard 
        name="Masala Chai" 
        price={5000} 
        />

        <ChaiCard 
          name = "iphone"
          price = {100000}
        />
      </div>

      <div>
        <Counter />
      </div>

      <div>
        <ChaiList items={menu} />
      </div>
    </>
  )
};

export default App;
