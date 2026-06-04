// [Week 3] React Hook Form — Angular equivalent: LoginComponent with ReactiveFormsModule
//
// Angular → React form mapping:
//   FormBuilder.group({ email: [...], password: [...] })  →  useForm()
//   formControlName="email"                               →  {...register('email', { ... })}
//   Validators.required, Validators.email                 →  { required, pattern } rules in register()
//   (ngSubmit)="onSubmit()"                               →  handleSubmit(onSubmit)
//   f['email'].invalid && f['email'].touched              →  errors.email (auto-tracked by RHF)
//   [disabled]="loginForm.invalid"                        →  submit is handled via handleSubmit

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../core/context/AuthContext'
import styles from './Login.module.css'

export default function Login() {
  // [Week 2] useAuth — Angular equivalent: constructor(private authService: AuthService)
  const { login } = useAuth()
  // [Week 3] useNavigate — Angular equivalent: constructor(private router: Router)
  const navigate = useNavigate()
  // [Week 1] useState — Angular equivalent: error = '' class property
  const [serverError, setServerError] = useState('')

  // [Week 3] useForm — Angular equivalent: this.fb.group({ email: [...], password: [...] })
  const { register, handleSubmit, formState: { errors } } = useForm()

  function onSubmit({ email, password }) {
    const success = login(email, password)
    if (success) {
      // [Week 3] navigate — Angular equivalent: this.router.navigate(['/products'])
      navigate('/products')
    } else {
      setServerError('Invalid credentials. Please try again.')
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1>Welcome back</h1>
        <p className={styles.subtitle}>Sign in to access your account</p>

        {/* handleSubmit — Angular equivalent: (ngSubmit)="onSubmit()" */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            {/* register() — Angular equivalent: formControlName="email" */}
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
              })}
            />
            {/* [Week 1] Conditional rendering — Angular: *ngIf="email?.invalid && email?.touched" */}
            {errors.email && <span className={styles.error}>{errors.email.message}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Min 4 characters"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 4, message: 'Password must be at least 4 characters' },
              })}
            />
            {errors.password && <span className={styles.error}>{errors.password.message}</span>}
          </div>

          {serverError && <span className={styles.error}>{serverError}</span>}

          <button type="submit" className={styles.btnSubmit}>Sign In</button>
        </form>

        <p className={styles.hint}>Use any email + any password (4+ chars) to log in.</p>
      </div>
    </div>
  )
}
