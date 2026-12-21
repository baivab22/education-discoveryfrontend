'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'
import { FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa'
import Link from 'next/link'

const ResetPassword = () => {
  const { toast } = useToast()
  const router = useRouter()
  const searchParams = useSearchParams()
  const emailFromURL = searchParams.get('email') || ''

  const [formData, setFormData] = useState({
    email: emailFromURL,
    otp: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordError, setPasswordError] = useState('')

  const togglePassword = () => {
    setShowPassword((prev) => !prev)
  }

  useEffect(() => {
    setFormData((prev) => ({ ...prev, email: emailFromURL }))
  }, [emailFromURL])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })

    if (e.target.name === 'confirmPassword') {
      if (e.target.value !== formData.newPassword) {
        setPasswordError('Passwords do not match!')
      } else {
        setPasswordError('')
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.otp.length !== 6) {
      toast({
        title: 'Error',
        description: 'OTP must be 6 digits',
        variant: 'destructive'
      })
      return
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast({
        title: 'Error',
        description: 'Passwords do not match!',
        variant: 'destructive'
      })
      return
    }

    setLoading(true)
    try {
      const response = await fetch(
        `${process.env.baseUrl}/auth/reset-password`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            email: formData.email,
            otp: formData.otp,
            new_password: formData.newPassword
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Password reset successfully! You can now sign in.'
        })
        setTimeout(() => {
          router.push('/sign-in')
        }, 3000)
      } else {
        toast({
          title: 'Error',
          description: data.message || 'Failed to reset password',
          variant: 'destructive'
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  const inputBase = 'w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-[#1E7167] focus:ring-4 focus:ring-[#1E7167]/10 border-slate-200 hover:border-slate-300'

  return (
    <div className='relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f6faf9_0%,#f3f7f6_45%,#eef4f2_100%)] px-4 py-6 sm:px-6 sm:py-10'>
      <div className='pointer-events-none absolute inset-0'>
        <div className='absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#1E7167]/10 blur-3xl' />
        <div className='absolute top-1/3 -right-16 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl' />
        <div className='absolute inset-0 opacity-[0.35]' style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(30,113,103,0.10) 1px, transparent 0)', backgroundSize: '28px 28px' }} />
      </div>

      <div className='relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-lg flex-col justify-center'>
        <div className='mb-5 flex items-center justify-between'>
          <Link
            href='/sign-in'
            className='inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm backdrop-blur transition hover:border-[#1E7167]/30 hover:text-[#1E7167]'
          >
            <FaArrowLeft className='h-3 w-3' />
            <span>Back to sign in</span>
          </Link>
          <Link href='/' className='hidden sm:inline-flex items-baseline gap-1.5'>
            <span className='text-lg font-extrabold tracking-tight text-[#0f3f3a]'>College</span>
            <span className='text-lg font-extrabold tracking-tight text-[#1E7167]'>Paila</span>
          </Link>
        </div>

        <div className='rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-[0_20px_70px_-20px_rgba(15,63,58,0.30)] backdrop-blur-xl sm:p-8 md:p-10'>
          <div className='mb-7'>
            <div className='inline-flex items-center gap-2 rounded-full bg-[#1E7167]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1E7167]'>
              <span className='h-1.5 w-1.5 rounded-full bg-amber-400' />
              Account recovery
            </div>
            <h2 className='mt-4 text-3xl font-extrabold tracking-tight text-slate-900'>Set a new password</h2>
            <p className='mt-2 text-sm leading-relaxed text-slate-500'>Enter the code from your email and choose a new password for your account.</p>
          </div>

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-1.5'>
              <label className='block text-sm font-semibold text-slate-700'>Email address</label>
              <input
                type='email'
                name='email'
                value={formData.email}
                readOnly
                className='w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 outline-none cursor-not-allowed'
              />
            </div>

            <div className='space-y-1.5'>
              <label className='block text-sm font-semibold text-slate-700'>Verification code (OTP)</label>
              <input
                type='text'
                name='otp'
                value={formData.otp}
                onChange={handleChange}
                required
                maxLength={6}
                placeholder='Enter 6-digit code'
                className={inputBase}
              />
            </div>

            <div className='space-y-1.5'>
              <label className='block text-sm font-semibold text-slate-700'>New password</label>
              <div className='relative'>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name='newPassword'
                  placeholder='At least 8 characters'
                  value={formData.newPassword}
                  onChange={handleChange}
                  className={`${inputBase} pr-11`}
                />
                <button
                  type='button'
                  onClick={togglePassword}
                  className='absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700'
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FaEyeSlash className='h-4 w-4' /> : <FaEye className='h-4 w-4' />}
                </button>
              </div>
            </div>

            <div className='space-y-1.5'>
              <label className='block text-sm font-semibold text-slate-700'>Confirm new password</label>
              <div className='relative'>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name='confirmPassword'
                  placeholder='Re-enter your password'
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white/90 px-4 py-3 pr-11 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:ring-4 ${passwordError ? 'border-red-400 bg-red-50/40 focus:border-red-400 focus:ring-red-100' : 'border-slate-200 hover:border-slate-300 focus:border-[#1E7167] focus:ring-[#1E7167]/10'}`}
                />
                <button
                  type='button'
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className='absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700'
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <FaEyeSlash className='h-4 w-4' /> : <FaEye className='h-4 w-4' />}
                </button>
              </div>
              {passwordError && <p className='text-xs text-red-600'>{passwordError}</p>}
            </div>

            <button
              type='submit'
              disabled={loading}
              className='mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E7167] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(30,113,103,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#175f57] hover:shadow-[0_16px_30px_-12px_rgba(30,113,103,0.75)] focus:outline-none focus:ring-4 focus:ring-[#1E7167]/15 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60'
            >
              {loading ? 'Resetting password...' : 'Reset password'}
            </button>
          </form>

          <p className='mt-6 text-center text-sm text-slate-500'>
            Remembered your password?{' '}
            <Link href='/sign-in' className='font-semibold text-[#1E7167] underline decoration-[#1E7167]/30 underline-offset-4 hover:decoration-[#1E7167]'>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword
