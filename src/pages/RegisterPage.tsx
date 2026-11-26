import { isAxiosError } from 'axios'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { FormField } from '../components/FormField'
import { Notice } from '../components/Notice'
import { Page } from '../components/Page'
import { TextLink } from '../components/TextLink'
import { registerUser } from '../lib/authService'
import { hasErrors, validateEmail, validateName, validatePassword } from '../lib/validation'
import type { FieldErrors } from '../lib/validation'

function registerErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (!error.response) return 'No se pudo conectar con el servidor.'
    if (error.response.status === 409) return 'El correo ya está registrado.'
  }
  return 'No se pudo completar el registro.'
}
export function RegisterPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const newErrors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
    }
    setErrors(newErrors)
    setFormError('')
    if (hasErrors(newErrors)) return

    setSubmitting(true)
    try {
      await registerUser({ name: name.trim(), email: email.trim(), password })
      navigate('/login', { state: { registered: true } })
    } catch (error) {
      setFormError(registerErrorMessage(error))
      setSubmitting(false)
    }
  }

  return (
    <Page title="Registro" narrow>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
        {formError && <Notice variant="alert">{formError}</Notice>}
        <FormField
          label="Nombre"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />
        <FormField
          label="Correo"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <FormField
          label="Contraseña"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Enviando…' : 'Registrarse'}
        </Button>
      </form>
      <p>
        ¿Ya tienes cuenta? <TextLink to="/login">Inicia sesión</TextLink>
      </p>
    </Page>
  )
}
