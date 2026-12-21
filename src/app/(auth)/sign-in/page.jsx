'use client'
import { useState } from 'react'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'
import { FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa'
import { v4 as uuidv4 } from 'uuid'
import { useDispatch } from 'react-redux'
import { addUser } from '../../utils/userSlice'
import { jwtDecode } from 'jwt-decode'
import Link from 'next/link'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'

const SignInPage = ({ defaultMode = 'login' }) => {
  const { toast } = useToast()
  const dispatch = useDispatch()
  const router = useRouter()


  const [isLogin, setIsLogin] = useState(() => {
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search)
      const mode = searchParams.get('mode')
      if (mode === 'signup') return false
      if (mode === 'login') return true
    }
    return defaultMode === 'login'
  })

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNo: '',
    password: '',
    role: 'student',
    agent_experience: '',
    education_level: '',
    further_education_plan: ''
  })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  const togglePassword = () => setShowPassword((prev) => !prev)

  const validateForm = () => {
    const newErrors = {}
    if (!isLogin) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
      if (!formData.phoneNo.trim()) {
        newErrors.phoneNo = 'Phone number is required'
      } else if (!/^\d{10}$/.test(formData.phoneNo)) {
        newErrors.phoneNo = 'Phone number must be 10 digits'
      }
      if (formData.role === 'agent' && !formData.agent_experience.trim()) {
        newErrors.agent_experience = 'Please tell us about yourself and your experiences'
      }
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const signInFormMutation = useMutation({
    mutationFn: async () => {
      const endpoint = isLogin ? '/auth/login' : '/auth/register'
      const filteredData = isLogin
        ? {
          email: formData.email,
          password: formData.password,
          deviceName: typeof navigator !== 'undefined' ? navigator.userAgent : 'Server'
        }
        : {
          firstName: formData.fullName.trim().split(' ')[0] || '',
          lastName: formData.fullName.trim().split(' ').slice(1).join(' ') || '',
          email: formData.email,
          phoneNo: formData.phoneNo,
          password: formData.password,
          role: formData.role,
          education_level: formData.education_level || undefined,
          further_education_plan: formData.further_education_plan || undefined,
          ...(formData.role === 'agent' && { agent_experience: formData.agent_experience })
        }

      const response = await axios.post(
        `${process.env.baseUrl}${endpoint}`,
        filteredData,
        {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true
        }
      )

      if (isLogin) {
        if (!response.data?.accessToken || !response.data?.refreshToken) {
          throw new Error('Authentication tokens missing')
        }
        localStorage.setItem('access_token', response.data.accessToken)
        localStorage.setItem('refreshToken', response.data.refreshToken)
        
        // Manually set session cookie for Server Actions
        document.cookie = `token=${response.data.accessToken}; path=/; max-age=${30 * 24 * 60 * 60}; SameSite=Lax`
      }

      return response.data
    },
    onSuccess: (data) => {
      if (isLogin) {
        try {
          const decodedToken = jwtDecode(data.accessToken)
          dispatch(addUser({ ...decodedToken }))
          toast({
            title: 'Success',
            description: 'Login successful!'
          })
          router.push('/dashboard')
        } catch (e) {
          toast({
            title: 'Error',
            description: 'Error signing in. Please try again.',
            variant: 'destructive'
          })
        }
      } else {
        toast({
          title: 'Success',
          description: formData.role === 'agent'
            ? 'Application submitted! Your agent request is pending admin approval. You will be notified once approved.'
            : 'Account created! Please sign in.'
        })
        setIsLogin(true)
        setFormData({
          fullName: '',
          email: formData.email,
          phoneNo: '',
          password: '',
          role: 'student',
          agent_experience: '',
          education_level: '',
          further_education_plan: ''
        })
      }
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Something went wrong. Please try again.'
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive'
      })
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) signInFormMutation.mutate()
  }

  const inputBase = 'w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-[#1E7167] focus:ring-4 focus:ring-[#1E7167]/10'
  const inputError = 'border-red-400 bg-red-50/40 focus:border-red-400 focus:ring-red-100'
  const inputOk = 'border-slate-200 hover:border-slate-300'

  return (
    <div className='relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f6faf9_0%,#f3f7f6_45%,#eef4f2_100%)] px-4 py-6 sm:px-6 sm:py-10'>
      <div className='pointer-events-none absolute inset-0'>
        <div className='absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#1E7167]/10 blur-3xl' />
        <div className='absolute top-1/3 -right-16 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl' />
        <div className='absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-teal-100/60 blur-3xl' />
        <div className='absolute inset-0 opacity-[0.35]' style={{backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(30,113,103,0.10) 1px, transparent 0)', backgroundSize: '28px 28px'}} />
      </div>

      <div className='relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl flex-col justify-center'>
        <div className='mb-5 flex items-center justify-between'>
          <Link
            href='/'
            className='inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm backdrop-blur transition hover:border-[#1E7167]/30 hover:text-[#1E7167]'
          >
            <FaArrowLeft className='h-3 w-3' />
            <span>Back to homepage</span>
          </Link>
          <Link href='/' className='hidden sm:inline-flex items-baseline gap-1.5'>
            <span className='text-lg font-extrabold tracking-tight text-[#0f3f3a]'>College</span>
            <span className='text-lg font-extrabold tracking-tight text-[#1E7167]'>Paila</span>
          </Link>
        </div>

        <div className='grid overflow-hidden rounded-[28px] border border-white/70 bg-white/70 shadow-[0_20px_70px_-20px_rgba(15,63,58,0.30)] backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr]'>
          {/* Brand panel */}
          <div className='relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,#0f3f3a_0%,#165c54_45%,#1E7167_100%)] p-10 text-white lg:flex xl:p-12'>
            <div className='absolute inset-0 opacity-20' style={{backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35) 0, transparent 35%), radial-gradient(circle at 80% 30%, rgba(251,191,36,0.35) 0, transparent 28%), radial-gradient(circle at 60% 80%, rgba(255,255,255,0.18) 0, transparent 30%)'}} />
            <div className='absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-white/15' />
            <div className='absolute -bottom-6 -right-6 h-56 w-56 rounded-full border border-white/10' />
            <div className='relative'>
              <div className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-50/90 backdrop-blur'>
                <span className='h-1.5 w-1.5 rounded-full bg-amber-300' />
                Your future, mapped
              </div>
              <h1 className='mt-8 max-w-md text-4xl font-extrabold leading-[1.1] tracking-tight xl:text-5xl'>
                {isLogin ? 'Welcome back to your next step.' : 'Start your college journey with confidence.'}
              </h1>
              <p className='mt-5 max-w-sm text-base leading-relaxed text-teal-50/80'>
                {isLogin
                  ? 'Sign in to explore colleges, track applications, and pick up right where you left off.'
                  : 'Create an account to discover programs, connect with the right colleges, and plan what comes next.'}
              </p>
            </div>

            <div className='relative mt-10 space-y-4'>
              {[
                ['Discover the right fit', 'Browse colleges and programs tailored to your goals.'],
                ['Apply with clarity', 'Keep your applications and progress in one place.'],
                ['Guidance that matters', 'Get support from a platform built for students.']
              ].map(([title, desc]) => (
                <div key={title} className='flex items-start gap-3'>
                  <div className='mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-amber-300/90 text-[#0f3f3a] shadow-sm'>
                    <svg viewBox='0 0 20 20' fill='currentColor' className='h-3.5 w-3.5'><path fillRule='evenodd' d='M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.19-3.19a1 1 0 111.42-1.42l2.48 2.48 6.79-6.79a1 1 0 011.42 0z' clipRule='evenodd'/></svg>
                  </div>
                  <div>
                    <p className='text-sm font-semibold text-white'>{title}</p>
                    <p className='text-sm text-teal-50/70'>{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className='relative mt-10 text-xs text-teal-50/55'>Trusted by students exploring their future across Nepal.</p>
          </div>

          {/* Form panel */}
          <div className='flex items-center justify-center bg-white/80 p-6 sm:p-8 md:p-10 xl:p-12'>
            <div className='w-full max-w-md'>
              <div className='mb-7'>
                <div className='mb-5 inline-flex items-center gap-2 rounded-full bg-[#1E7167]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1E7167] lg:hidden'>
                  <span className='h-1.5 w-1.5 rounded-full bg-amber-400' />
                  CollegePaila
                </div>
                <p className='text-sm font-semibold text-[#1E7167]'>{isLogin ? 'Welcome back' : 'Get started'}</p>
                <h2 className='mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-[2rem]'>
                  {isLogin ? 'Sign in to your account' : 'Create your account'}
                </h2>
                <p className='mt-2 text-sm leading-relaxed text-slate-500'>
                  {isLogin ? 'Enter your details to continue to CollegePaila.' : 'Join CollegePaila and take the next step in your education.'}
                </p>
              </div>

              {/* Mode switch */}
              <div className='mb-6 grid grid-cols-2 rounded-xl bg-slate-100/90 p-1'>
                <button
                  type='button'
                  onClick={() => setIsLogin(true)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${isLogin ? 'bg-white text-[#0f3f3a] shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Sign in
                </button>
                <button
                  type='button'
                  onClick={() => setIsLogin(false)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${!isLogin ? 'bg-white text-[#0f3f3a] shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Create account
                </button>
              </div>

              <form onSubmit={handleSubmit} className='space-y-4'>
                {!isLogin && (
                  <>
                    {/* Role */}
                    <div className='space-y-2'>
                      <label className='block text-sm font-semibold text-slate-700'>I want to join as</label>
                      <div className='grid grid-cols-2 gap-3'>
                        {[
                          { value: 'student', label: 'Student', desc: 'Explore & apply' },
                          { value: 'agent', label: 'Partner', desc: 'Guide students' }
                        ].map((opt) => {
                          const active = formData.role === opt.value
                          return (
                            <label
                              key={opt.value}
                              className={`relative flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition-all ${active ? 'border-[#1E7167] bg-[#1E7167]/[0.04] ring-2 ring-[#1E7167]/15' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'}`}
                            >
                              <input
                                type='radio'
                                name='role'
                                value={opt.value}
                                checked={active}
                                onChange={handleChange}
                                className='sr-only'
                              />
                              <span className={`mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full border ${active ? 'border-[#1E7167] bg-[#1E7167]' : 'border-slate-300 bg-white'}`}>
                                {active && <span className='h-1.5 w-1.5 rounded-full bg-white' />}
                              </span>
                              <span className='min-w-0'>
                                <span className={`block text-sm font-semibold ${active ? 'text-[#0f3f3a]' : 'text-slate-700'}`}>{opt.label}</span>
                                <span className='block text-[11px] text-slate-500'>{opt.desc}</span>
                              </span>
                            </label>
                          )
                        })}
                      </div>
                      <p className='text-xs text-slate-500'>
                        {formData.role === 'student' ? 'Student accounts are approved automatically.' : 'Partner accounts require admin approval before access.'}
                      </p>
                    </div>

                    {formData.role === 'agent' && (
                      <div className='space-y-1.5'>
                        <label className='block text-sm font-semibold text-slate-700'>
                          About you & your experience <span className='text-red-500'>*</span>
                        </label>
                        <textarea
                          name='agent_experience'
                          placeholder='Tell us about your background in education consulting and why you want to partner with us...'
                          value={formData.agent_experience}
                          onChange={handleChange}
                          rows={4}
                          className={`${inputBase} resize-none ${errors.agent_experience ? inputError : inputOk}`}
                        />
                        {errors.agent_experience && <p className='text-xs text-red-600'>{errors.agent_experience}</p>}
                      </div>
                    )}

                    <div className='space-y-1.5'>
                      <label className='block text-sm font-semibold text-slate-700'>Full name</label>
                      <input
                        type='text'
                        name='fullName'
                        placeholder='Enter your full name'
                        value={formData.fullName}
                        onChange={handleChange}
                        className={`${inputBase} ${errors.fullName ? inputError : inputOk}`}
                      />
                      {errors.fullName && <p className='text-xs text-red-600'>{errors.fullName}</p>}
                    </div>
                  </>
                )}

                <div className='space-y-1.5'>
                  <label className='block text-sm font-semibold text-slate-700'>Email address</label>
                  <input
                    type='email'
                    name='email'
                    placeholder='you@example.com'
                    value={formData.email}
                    onChange={handleChange}
                    className={`${inputBase} ${errors.email ? inputError : inputOk}`}
                  />
                  {errors.email && <p className='text-xs text-red-600'>{errors.email}</p>}
                </div>

                {!isLogin && (
                  <div className='space-y-1.5'>
                    <label className='block text-sm font-semibold text-slate-700'>Phone number</label>
                    <input
                      type='tel'
                      name='phoneNo'
                      placeholder='98XXXXXXXX'
                      value={formData.phoneNo}
                      onChange={handleChange}
                      className={`${inputBase} ${errors.phoneNo ? inputError : inputOk}`}
                      maxLength={10}
                    />
                    {errors.phoneNo && <p className='text-xs text-red-600'>{errors.phoneNo}</p>}
                  </div>
                )}

                <div className='space-y-1.5'>
                  <div className='flex items-center justify-between gap-3'>
                    <label className='block text-sm font-semibold text-slate-700'>Password</label>
                    {isLogin && (
                      <Link
                        href='/forgot-password'
                        className='text-sm font-semibold text-[#1E7167] transition hover:text-[#165a52] hover:underline underline-offset-2'
                      >
                        Forgot password?
                      </Link>
                    )}
                  </div>
                  <div className='relative'>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name='password'
                      placeholder={isLogin ? 'Enter your password' : 'Create a password (8+ characters)'}
                      value={formData.password}
                      onChange={handleChange}
                      className={`${inputBase} pr-11 ${errors.password ? inputError : inputOk}`}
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
                  {errors.password && <p className='text-xs text-red-600'>{errors.password}</p>}
                </div>

                {!isLogin && (
                  <div className='grid gap-4 sm:grid-cols-2'>
                    <div className='space-y-1.5'>
                      <label className='block text-sm font-semibold text-slate-700'>Education level</label>
                      <div className='relative'>
                        <select
                          name='education_level'
                          value={formData.education_level}
                          onChange={handleChange}
                          className={`${inputBase} ${inputOk} appearance-none pr-10`}
                        >
                          <option value=''>Select level</option>
                          <option value='upto_class_10'>Upto Class 10</option>
                          <option value='plus_two_running'>+2 Running</option>
                          <option value='plus_two_graduate'>+2 Graduate</option>
                          <option value='bachelors'>Bachelors</option>
                          <option value='masters'>Masters</option>
                        </select>
                        <span className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400'>
                          <svg viewBox='0 0 20 20' fill='currentColor' className='h-5 w-5'><path fillRule='evenodd' d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.51a.75.75 0 01-1.08 0l-4.25-4.51a.75.75 0 01.02-1.06z' clipRule='evenodd'/></svg>
                        </span>
                      </div>
                    </div>
                    {formData.role !== 'agent' && (
                      <div className='space-y-1.5 sm:col-span-2'>
                        <label className='block text-sm font-semibold text-slate-700'>Further education plan <span className='font-normal text-slate-400'>(optional)</span></label>
                        <textarea
                          name='further_education_plan'
                          placeholder='What do you want to study next?'
                          value={formData.further_education_plan}
                          onChange={handleChange}
                          rows={3}
                          className={`${inputBase} ${inputOk} resize-none`}
                        />
                      </div>
                    )}
                  </div>
                )}

                <button
                  type='submit'
                  disabled={signInFormMutation?.isPending}
                  className='group relative mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E7167] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(30,113,103,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#175f57] hover:shadow-[0_16px_30px_-12px_rgba(30,113,103,0.75)] focus:outline-none focus:ring-4 focus:ring-[#1E7167]/15 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60'
                >
                  {signInFormMutation?.isPending ? (
                    <>
                      <svg className='h-4 w-4 animate-spin' viewBox='0 0 24 24' fill='none'><circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'/><path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z'/></svg>
                      <span>{isLogin ? 'Signing in...' : 'Creating account...'}</span>
                    </>
                  ) : (
                    <span>{isLogin ? 'Sign in' : 'Create account'}</span>
                  )}
                </button>
              </form>

              <p className='mt-6 text-center text-sm text-slate-500'>
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <button
                  type='button'
                  onClick={() => setIsLogin(!isLogin)}
                  className='font-semibold text-[#1E7167] underline decoration-[#1E7167]/30 underline-offset-4 transition hover:text-[#165a52] hover:decoration-[#1E7167]'
                >
                  {isLogin ? 'Create one' : 'Sign in'}
                </button>
              </p>

              <p className='mt-6 text-center text-[11px] leading-relaxed text-slate-400'>
                By continuing, you agree to CollegePaila&apos;s platform terms and privacy practices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignInPage
