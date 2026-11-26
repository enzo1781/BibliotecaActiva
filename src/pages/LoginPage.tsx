import { isAxiosError } from 'axios'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { FormField } from '../components/FormField'
import { Notice } from '../components/Notice'
import { Page } from '../components/Page'
import { TextLink } from '../components/TextLink'
import { useAuth } from '../lib/authContext'
import { hasErrors, validateEmail } from '../lib/validation'
import type { FieldErrors } from '../lib/validation'

function loginErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (!error.response) return 'No se pudo conectar con el servidor.'
    if ([400, 401, 403, 404].includes(error.response.status)) {
      return 'Correo o contraseña incorrectos.'
    }
  }
  return 'No se pudo iniciar sesión.'
}

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const registered = Boolean((location.state as { registered?: boolean } | null)?.registered)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const newErrors = {
      email: validateEmail(email),
      password: password ? '' : 'La contraseña es obligatoria.',
    }
    setErrors(newErrors)
    setFormError('')
    if (hasErrors(newErrors)) return

    setSubmitting(true)
    try {
      await login(email.trim(), password)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setFormError(loginErrorMessage(error))
      setSubmitting(false)
    }
  }

  return (
    <Page title="Iniciar sesión" narrow>
      {registered && <Notice>Registro exitoso. Ya puedes iniciar sesión.</Notice>}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
        {formError && <Notice variant="alert">{formError}</Notice>}
        <FormField
          label="Correo"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <FormField
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Enviando…' : 'Entrar'}
        </Button>
      </form>
      <p>
        ¿No tienes cuenta? <TextLink to="/register">Regístrate</TextLink>
      </p>
    </Page>
  )
}
