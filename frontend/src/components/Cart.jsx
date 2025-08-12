import React from 'react'

export default function Cart({cart, onRemove, onCheckout}){
  const total = cart.reduce((s,i)=>s + Number(i.price||0),0)
  return (
    <div className="cart">
      <h2>Carrinho</h2>
      {cart.length===0 && <p>Seu carrinho está vazio.</p>}
      <ul>
        {cart.map((item,idx)=> (
          <li key={idx}>
            {item.name} ({item.size}) - R$ {Number(item.price).toFixed(2)}
            <button onClick={()=>onRemove(idx)}>Remover</button>
          </li>
        ))}
      </ul>
      <p>Total: R$ {total.toFixed(2)}</p>
      <button disabled={cart.length===0} onClick={onCheckout}>Finalizar Pedido</button>
    </div>
  )
}
