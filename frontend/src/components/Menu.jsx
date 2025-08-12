import React from 'react'

export default function Menu({menu, onAdd}){
  return (
    <div className="menu">
      <h2>Cardápio</h2>
      {menu.map(item=> (
        <div key={item.id} className="menu-item">
          <h3>{item.name}</h3>
          <div className="prices">
            <PriceButton label="P" value={item.prices.P} onClick={()=>onAdd({ ...item, size:'P', price:item.prices.P })} />
            <PriceButton label="G" value={item.prices.G} onClick={()=>onAdd({ ...item, size:'G', price:item.prices.G })} />
            <PriceButton label="F" value={item.prices.F} onClick={()=>onAdd({ ...item, size:'F', price:item.prices.F })} />
          </div>
        </div>
      ))}
    </div>
  )
}

function PriceButton({label, value, onClick}){
  return (
    <button className="price-btn" onClick={onClick}>{label} R$ {value.toFixed(2)}</button>
  )
}
