import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import * as authService from '../services/authService'
import AuthContext from '../context/AuthContext'
import { useContext as useCtx } from 'react'
import ToastContext from '../context/ToastContext'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const { login } = useContext(AuthContext)
  const { showToast } = useCtx(ToastContext)
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await authService.login(form)
      login(res.data.token, res.data.user)
      showToast('Logged in', 'success')
      nav('/')
    } catch (err) { setError(err.response?.data?.message || 'Error') }
  }

  return (
    <div className="card mx-auto" style={{maxWidth:600}}>
      <div className="card-body">
        <h3>Login</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={submit}>
          <input className="form-control my-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <input className="form-control my-2" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          <button className="btn btn-primary">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
