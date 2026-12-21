'use client'
import { useState, useRef, useEffect } from 'react'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'
import { FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa'
import Link from 'next/link'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'

const STEP_EMAIL = 'email'
const STEP_OTP = 'otp'
const STEP_RESET = 'reset'
const STEP_SUCCESS = 'success'

const STEPS = [STEP_EMAIL, STEP_OTP, STEP_RESET]
const STEP_LABELS = ['Email', 'Verify OTP', 'New Password']

export default function ForgotPasswordPage() {
    const { toast } = useToast()
    const router = useRouter()

    const [step, setStep] = useState(STEP_EMAIL)
    const [email, setEmail] = useState('')
    const [emailError, setEmailError] = useState('')

    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [otpError, setOtpError] = useState('')
    const inputRefs = useRef(Array(6).fill(null))

    const [passwords, setPasswords] = useState({ newPassword: '', confirmPassword: '' })
    const [passwordErrors, setPasswordErrors] = useState({})
    const [showNewPw, setShowNewPw] = useState(false)
    const [showConfirmPw, setShowConfirmPw] = useState(false)

    const stepIndex = STEPS.indexOf(step)

    useEffect(() => {
        if (step === STEP_OTP) {
            inputRefs.current[0]?.focus()
        }
    }, [step])

    // ── Step 1: Send OTP ────────────────────────────────────────────────────────
    const sendOtpMutation = useMutation({
        mutationFn: async () => {
            const res = await axios.post(
                `${process.env.baseUrl}/auth/forgot-password`,
                { email },
                { headers: { 'Content-Type': 'application/json' } }
            )
            return res.data
        },
        onSuccess: () => {
            toast({
                title: 'Success',
                description: 'OTP sent to your email!'
            })
            setStep(STEP_OTP)
        },
        onError: (err) => {
            toast({
                title: 'Error',
                description: err.response?.data?.message || 'Failed to send OTP. Please try again.',
                variant: 'destructive'
            })
        }
    })

    const handleSendOtp = (e) => {
        e.preventDefault()
        if (!email.trim()) { setEmailError('Email is required'); return }
        if (!/\S+@\S+\.\S+/.test(email)) { setEmailError('Invalid email format'); return }
        setEmailError('')
        sendOtpMutation.mutate()
    }

    // ── Step 2: OTP input ───────────────────────────────────────────────────────
    const handleOtpChange = (index, value) => {
        if (!/^\d*$/.test(value)) return
        const next = [...otp]
        next[index] = value
        setOtp(next)
        if (value && index < 5) inputRefs.current[index + 1]?.focus()
    }

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const next = [...otp]
            next[index - 1] = ''
            setOtp(next)
            inputRefs.current[index - 1]?.focus()
        }
    }

    const handleOtpPaste = (e) => {
        e.preventDefault()
        const pasted = e.clipboardData.getData('text').slice(0, 6)
        if (!/^\d+$/.test(pasted)) return
        const next = [...otp]
        pasted.split('').forEach((char, i) => { if (i < 6) next[i] = char })
        setOtp(next)
        const lastFilled = next.findLastIndex((v) => v !== '')
        inputRefs.current[Math.min(lastFilled + 1, 5)]?.focus()
    }

    const verifyOtpMutation = useMutation({
        mutationFn: async () => {
            const res = await axios.post(
                `${process.env.baseUrl}/auth/verify-otp`,
                { email, otp: otp.join('') },
                { headers: { 'Content-Type': 'application/json' } }
            )
            return res.data
        },
        onSuccess: () => {
            toast({
                title: 'Success',
                description: 'OTP verified!'
            })
            setStep(STEP_RESET)
        },
        onError: (err) => {
            toast({
                title: 'Error',
                description: err.response?.data?.message || 'Invalid OTP. Please try again.',
                variant: 'destructive'
            })
        }
    })

    const handleVerifyOtp = (e) => {
        e.preventDefault()
        if (otp.join('').length !== 6) { setOtpError('Please enter the complete 6-digit OTP'); return }
        setOtpError('')
        verifyOtpMutation.mutate()
    }

    const resendOtpMutation = useMutation({
        mutationFn: async () => {
            const res = await axios.post(
                `${process.env.baseUrl}/auth/resend-otp`,
                { email },
                { headers: { 'Content-Type': 'application/json' } }
            )
            return res.data
        },
        onSuccess: () => toast({
            title: 'Success',
            description: 'New OTP sent!'
        }),
        onError: (err) => {
            toast({
                title: 'Error',
                description: err.response?.data?.message || 'Failed to resend OTP.',
                variant: 'destructive'
            })
        }
    })

    // ── Step 3: Reset Password ──────────────────────────────────────────────────
    const resetPasswordMutation = useMutation({
        mutationFn: async () => {
            const res = await axios.post(
                `${process.env.baseUrl}/auth/reset-password`,
                { email, otp: otp.join(''), new_password: passwords.newPassword },
                { headers: { 'Content-Type': 'application/json' } }
            )
            return res.data
        },
        onSuccess: () => {
            toast({
                title: 'Success',
                description: 'Password reset successfully!'
            })
            setStep(STEP_SUCCESS)
        },
        onError: (err) => {
            toast({
                title: 'Error',
                description: err.response?.data?.message || 'Failed to reset password.',
                variant: 'destructive'
            })
        }
    })

    const handleResetPassword = (e) => {
        e.preventDefault()
        const errs = {}
        if (!passwords.newPassword) errs.newPassword = 'New password is required'
        else if (passwords.newPassword.length < 8) errs.newPassword = 'Password must be at least 8 characters'
        if (!passwords.confirmPassword) errs.confirmPassword = 'Please confirm your password'
        else if (passwords.newPassword !== passwords.confirmPassword) errs.confirmPassword = 'Passwords do not match'
        setPasswordErrors(errs)
        if (Object.keys(errs).length > 0) return
        resetPasswordMutation.mutate()
    }

    // ── Header copy per step ────────────────────────────────────────────────────
    const stepMeta = {
        [STEP_EMAIL]: {
            title: 'Forgot Password?',
            subtitle: 'Enter your email and we\'ll send you a reset code.'
        },
        [STEP_OTP]: {
            title: 'Check your email',
            subtitle: `We sent a 6-digit code to ${email}`
        },
        [STEP_RESET]: {
            title: 'Set new password',
            subtitle: 'Your new password must be at least 8 characters.'
        },
        [STEP_SUCCESS]: {
            title: 'Password reset!',
            subtitle: 'You can now sign in with your new password.'
        }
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
                <div className='absolute inset-0 opacity-[0.35]' style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(30,113,103,0.10) 1px, transparent 0)', backgroundSize: '28px 28px' }} />
            </div>

            <div className='relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-5xl flex-col justify-center'>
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

                <div className='grid overflow-hidden rounded-[28px] border border-white/70 bg-white/70 shadow-[0_20px_70px_-20px_rgba(15,63,58,0.30)] backdrop-blur-xl lg:grid-cols-[0.95fr_1.05fr]'>
                    <div className='relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,#0f3f3a_0%,#165c54_45%,#1E7167_100%)] p-10 text-white lg:flex'>
                        <div className='absolute inset-0 opacity-20' style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35) 0, transparent 35%), radial-gradient(circle at 80% 30%, rgba(251,191,36,0.35) 0, transparent 28%)' }} />
                        <div className='absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-white/15' />
                        <div className='relative'>
                            <div className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-50/90'>
                                <span className='h-1.5 w-1.5 rounded-full bg-amber-300' />
                                Account recovery
                            </div>
                            <h1 className='mt-8 text-4xl font-extrabold leading-[1.1] tracking-tight'>Get back into your account.</h1>
                            <p className='mt-5 max-w-sm text-base leading-relaxed text-teal-50/80'>We&apos;ll help you reset your password in a few simple steps so you can continue your journey.</p>
                        </div>
                        <div className='relative mt-10 space-y-4'>
                            {[
                                ['Request a code', 'We send a secure 6-digit code to your email.'],
                                ['Verify it', 'Confirm the code to protect your account.'],
                                ['Set a new password', 'Choose a strong password and sign back in.']
                            ].map(([t, d], i) => (
                                <div key={t} className='flex items-start gap-3'>
                                    <div className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full text-[11px] font-bold ${i <= stepIndex || step === STEP_SUCCESS ? 'bg-amber-300 text-[#0f3f3a]' : 'bg-white/15 text-white/80'}`}>{i + 1}</div>
                                    <div>
                                        <p className='text-sm font-semibold text-white'>{t}</p>
                                        <p className='text-sm text-teal-50/70'>{d}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='flex items-center justify-center bg-white/85 p-6 sm:p-8 md:p-10'>
                        <div className='w-full max-w-md'>
                            {/* Step progress bar */}
                            {step !== STEP_SUCCESS && (
                                <div className='mb-8'>
                                    <div className='flex items-start'>
                                        {STEPS.map((s, i) => (
                                            <div key={s} className='flex flex-1 items-center'>
                                                <div className='flex flex-col items-center gap-1.5'>
                                                    <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all
                                                        ${i < stepIndex
                                                            ? 'bg-emerald-500 text-white'
                                                            : i === stepIndex
                                                                ? 'bg-[#1E7167] text-white ring-4 ring-[#1E7167]/10'
                                                                : 'bg-slate-100 text-slate-400'}`}>
                                                        {i < stepIndex ? (
                                                            <svg viewBox='0 0 20 20' fill='currentColor' className='h-4 w-4'><path fillRule='evenodd' d='M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.19-3.19a1 1 0 111.42-1.42l2.48 2.48 6.79-6.79a1 1 0 011.42 0z' clipRule='evenodd'/></svg>
                                                        ) : i + 1}
                                                    </div>
                                                    <span className={`whitespace-nowrap text-[10px] font-semibold tracking-wide ${i === stepIndex ? 'text-[#1E7167]' : i < stepIndex ? 'text-emerald-600' : 'text-slate-400'}`}>
                                                        {STEP_LABELS[i]}
                                                    </span>
                                                </div>
                                                {i < STEPS.length - 1 && (
                                                    <div className={`mx-2 mb-5 h-0.5 flex-1 rounded-full transition-all ${i < stepIndex ? 'bg-emerald-400' : 'bg-slate-200'}`} />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className='mb-7'>
                                <p className='text-sm font-semibold text-[#1E7167]'>Password recovery</p>
                                <h2 className='mt-2 text-3xl font-extrabold tracking-tight text-slate-900'>{stepMeta[step].title}</h2>
                                <p className='mt-2 text-sm leading-relaxed text-slate-500'>{stepMeta[step].subtitle}</p>
                            </div>

                            {/* ── Step 1: Email ── */}
                            {step === STEP_EMAIL && (
                                <form onSubmit={handleSendOtp} className='space-y-5'>
                                    <div className='space-y-1.5'>
                                        <label className='block text-sm font-semibold text-slate-700'>Email address</label>
                                        <input
                                            type='email'
                                            value={email}
                                            onChange={(e) => { setEmail(e.target.value); setEmailError('') }}
                                            placeholder='you@example.com'
                                            className={`${inputBase} ${emailError ? inputError : inputOk}`}
                                        />
                                        {emailError && <p className='text-xs text-red-600'>{emailError}</p>}
                                    </div>
                                    <button
                                        type='submit'
                                        disabled={sendOtpMutation.isPending}
                                        className='inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E7167] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(30,113,103,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#175f57] hover:shadow-[0_16px_30px_-12px_rgba(30,113,103,0.75)] focus:outline-none focus:ring-4 focus:ring-[#1E7167]/15 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60'
                                    >
                                        {sendOtpMutation.isPending ? 'Sending code...' : 'Send reset code'}
                                    </button>
                                    <p className='text-center text-sm text-slate-500'>
                                        Remembered it?{' '}
                                        <Link href='/sign-in' className='font-semibold text-[#1E7167] underline decoration-[#1E7167]/30 underline-offset-4 hover:decoration-[#1E7167]'>Sign in</Link>
                                    </p>
                                </form>
                            )}

                            {/* ── Step 2: OTP ── */}
                            {step === STEP_OTP && (
                                <form onSubmit={handleVerifyOtp} className='space-y-6'>
                                    <div>
                                        <label className='mb-3 block text-sm font-semibold text-slate-700'>Verification code</label>
                                        <div className='flex justify-between gap-2 sm:gap-3'>
                                            {otp.map((digit, index) => (
                                                <input
                                                    key={index}
                                                    ref={(el) => (inputRefs.current[index] = el)}
                                                    type='text'
                                                    inputMode='numeric'
                                                    maxLength={1}
                                                    value={digit}
                                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                                    onPaste={handleOtpPaste}
                                                    className='h-14 w-full max-w-[52px] rounded-xl border border-slate-200 bg-white text-center text-xl font-bold text-slate-900 outline-none transition focus:border-[#1E7167] focus:ring-4 focus:ring-[#1E7167]/10'
                                                />
                                            ))}
                                        </div>
                                        {otpError && <p className='mt-2 text-xs text-red-600'>{otpError}</p>}
                                    </div>
                                    <button
                                        type='submit'
                                        disabled={verifyOtpMutation.isPending}
                                        className='inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E7167] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(30,113,103,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#175f57] hover:shadow-[0_16px_30px_-12px_rgba(30,113,103,0.75)] focus:outline-none focus:ring-4 focus:ring-[#1E7167]/15 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60'
                                    >
                                        {verifyOtpMutation.isPending ? 'Verifying...' : 'Verify code'}
                                    </button>
                                    <div className='flex items-center justify-between gap-4 text-sm'>
                                        <button type='button' onClick={() => { setStep(STEP_EMAIL); setOtp(['','','','','','']); setOtpError('') }} className='text-slate-500 hover:text-slate-700'>Change email</button>
                                        <p className='text-slate-500'>
                                            Didn&apos;t get it?{' '}
                                            <button
                                                type='button'
                                                disabled={resendOtpMutation.isPending}
                                                onClick={() => resendOtpMutation.mutate()}
                                                className='font-semibold text-[#1E7167] underline decoration-[#1E7167]/30 underline-offset-4 hover:decoration-[#1E7167] disabled:opacity-60'
                                            >
                                                {resendOtpMutation.isPending ? 'Resending...' : 'Resend code'}
                                            </button>
                                        </p>
                                    </div>
                                </form>
                            )}

                            {/* ── Step 3: New Password ── */}
                            {step === STEP_RESET && (
                                <form onSubmit={handleResetPassword} className='space-y-4'>
                                    <div className='space-y-1.5'>
                                        <label className='block text-sm font-semibold text-slate-700'>New password</label>
                                        <div className='relative'>
                                            <input
                                                type={showNewPw ? 'text' : 'password'}
                                                value={passwords.newPassword}
                                                onChange={(e) => { setPasswords(p => ({ ...p, newPassword: e.target.value })); setPasswordErrors(p => ({ ...p, newPassword: '' })) }}
                                                placeholder='At least 8 characters'
                                                className={`${inputBase} pr-11 ${passwordErrors.newPassword ? inputError : inputOk}`}
                                            />
                                            <button type='button' onClick={() => setShowNewPw(p => !p)} className='absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700' aria-label={showNewPw ? 'Hide password' : 'Show password'}>
                                                {showNewPw ? <FaEyeSlash className='h-4 w-4' /> : <FaEye className='h-4 w-4' />}
                                            </button>
                                        </div>
                                        {passwordErrors.newPassword && <p className='text-xs text-red-600'>{passwordErrors.newPassword}</p>}
                                    </div>
                                    <div className='space-y-1.5'>
                                        <label className='block text-sm font-semibold text-slate-700'>Confirm new password</label>
                                        <div className='relative'>
                                            <input
                                                type={showConfirmPw ? 'text' : 'password'}
                                                value={passwords.confirmPassword}
                                                onChange={(e) => { setPasswords(p => ({ ...p, confirmPassword: e.target.value })); setPasswordErrors(p => ({ ...p, confirmPassword: '' })) }}
                                                placeholder='Re-enter your password'
                                                className={`${inputBase} pr-11 ${passwordErrors.confirmPassword ? inputError : inputOk}`}
                                            />
                                            <button type='button' onClick={() => setShowConfirmPw(p => !p)} className='absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700' aria-label={showConfirmPw ? 'Hide password' : 'Show password'}>
                                                {showConfirmPw ? <FaEyeSlash className='h-4 w-4' /> : <FaEye className='h-4 w-4' />}
                                            </button>
                                        </div>
                                        {passwordErrors.confirmPassword && <p className='text-xs text-red-600'>{passwordErrors.confirmPassword}</p>}
                                    </div>
                                    <button
                                        type='submit'
                                        disabled={resetPasswordMutation.isPending}
                                        className='mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E7167] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(30,113,103,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#175f57] hover:shadow-[0_16px_30px_-12px_rgba(30,113,103,0.75)] focus:outline-none focus:ring-4 focus:ring-[#1E7167]/15 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60'
                                    >
                                        {resetPasswordMutation.isPending ? 'Resetting password...' : 'Reset password'}
                                    </button>
                                </form>
                            )}

                            {/* ── Step 4: Success ── */}
                            {step === STEP_SUCCESS && (
                                <div className='py-4 text-center'>
                                    <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/60'>
                                        <svg className='h-8 w-8 text-emerald-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M5 13l4 4L19 7' />
                                        </svg>
                                    </div>
                                    <p className='mt-6 text-sm leading-relaxed text-slate-600'>
                                        Your password has been reset successfully. You can now sign in with your new credentials.
                                    </p>
                                    <button
                                        onClick={() => router.push('/sign-in')}
                                        className='mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E7167] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(30,113,103,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#175f57] hover:shadow-[0_16px_30px_-12px_rgba(30,113,103,0.75)] focus:outline-none focus:ring-4 focus:ring-[#1E7167]/15 active:translate-y-0'
                                    >
                                        Back to sign in
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
