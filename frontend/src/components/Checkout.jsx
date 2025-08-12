import React, {useState} from 'react'
import axios from 'axios'

export default function Checkout({cart, onBack}){
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [file, setFile] = useState(null)
  const [sending, setSending] = useState(false)

  const total = cart.reduce((s,i)=>s + Number(i.price||0),0)

  function buildWhatsAppText(){
    let text = `*Pedido Pizzaria Di Casa*%0A`;
    text += `Nome: ${name}%0ATelefone: ${phone}%0AEndereço: ${address}%0A%0A`;
    text += `Itens:%0A`;
    cart.forEach((it,idx)=>{
      text += `${idx+1}. ${it.name} (${it.size}) - R$ ${Number(it.price).toFixed(2)}%0A`
    })
    text += `%0ATotal: R$ ${total.toFixed(2)}%0A`;
    text += `%0A*Pagamento*: PIX%0AChave: 99 991056556 - Francisco Araujo Mesquita (Mercado Pago)%0A`;
    return text
  }

  async function submit(e){
    e.preventDefault()
    setSending(true)
    try{
      const form = new FormData()
      form.append('name', name)
      form.append('address', address)
      form.append('phone', phone)
      form.append('cart', JSON.stringify(cart))
      if(file) form.append('comprovante', file)

      await axios.post('/api/orders', form, { headers: {'Content-Type':'multipart/form-data'} })

      const wa = `https://wa.me/5599982786800?text=${buildWhatsAppText()}`
      window.open(wa, '_blank')

      alert('Pedido enviado! Abra o WhatsApp para confirmar. Obrigado!')
    }catch(err){
      console.error(err)
      alert('Erro ao enviar. Tente novamente.')
    }finally{ setSending(false) }
  }

  return (
    <div className="checkout">
      <h2>Finalizar Pedido</h2>
      <form onSubmit={submit}>
        <label>Nome</label>
        <input required value={name} onChange={e=>setName(e.target.value)} />
        <label>Telefone</label>
        <input required value={phone} onChange={e=>setPhone(e.target.value)} />
        <label>Endereço</label>
        <input required value={address} onChange={e=>setAddress(e.target.value)} />

        <label>Comprovante PIX (opcional)</label>
        <input type="file" accept="image/*,application/pdf" onChange={e=>setFile(e.target.files[0])} />

        <p>Total a pagar: R$ {total.toFixed(2)}</p>

        <div className="actions">
          <button type="button" onClick={onBack}>Voltar</button>
          <button type="submit" disabled={sending}>Enviar Pedido</button>
        </div>
      </form>
    </div>
  )
}
