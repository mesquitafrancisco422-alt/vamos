import React, { useEffect, useState } from 'react'
import Menu from './components/Menu'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import axios from 'axios'

export default function App(){
  const [menu, setMenu] = useState([])
  const [cart, setCart] = useState([])
  const [view, setView] = useState('menu')

  useEffect(()=>{
    axios.get('/api/menu').then(r=>setMenu(r.data)).catch(()=>{
      setMenu([
        { id:1, name:'Portuguesa', prices:{P:25, G:45, F:55} },
        { id:2, name:'Calabresa', prices:{P:25, G:45, F:55} },
        { id:3, name:'Frango Catupiry', prices:{P:25, G:45, F:55} },
        { id:4, name:'Muçarela', prices:{P:25, G:45, F:55} },
        { id:5, name:'Napolitana', prices:{P:25, G:45, F:55} },
        { id:6, name:'3 Queijos', prices:{P:25, G:45, F:55} }
      ])
    })
  },[])

  function addToCart(item){
    setCart(prev=>[...prev,item])
  }
  function removeFromCart(index){
    setCart(prev=>prev.filter((_,i)=>i!==index))
  }

  return (
    <div className="app">
      <header>
        <h1>Pizzaria Di Casa</h1>
        <nav>
          <button onClick={()=>setView('menu')}>Cardápio</button>
          <button onClick={()=>setView('cart')}>Carrinho ({cart.length})</button>
        </nav>
      </header>

      <main>
        {view==='menu' && <Menu menu={menu} onAdd={addToCart} />}
        {view==='cart' && <Cart cart={cart} onRemove={removeFromCart} onCheckout={()=>setView('checkout')} />}
        {view==='checkout' && <Checkout cart={cart} onBack={()=>setView('cart')} />}
      </main>

      <footer>
        <p>Contato: (99) 98278-6800</p>
      </footer>
    </div>
  )
}
