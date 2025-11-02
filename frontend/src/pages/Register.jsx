import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [form,setForm] = useState({name:'',email:'',password:''})
  const [msg,setMsg] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try{
      await axios.post('/api/auth/register', form)
      setMsg('Registration successful. You can login now.')
      navigate('/login')
    }catch(err){
      setMsg('Error: '+(err.response?.data?.message || err.message))
    }
  }

  return (
    <div className="container">
      <h2>Register</h2>
      <div className="card" style={{maxWidth:420}}>
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Name</label>
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/>
          </div>
          <button className="btn" type="submit">Register</button>
        </form>
        {msg && <p style={{marginTop:12}}>{msg}</p>}
      </div>
    </div>
  )
}
