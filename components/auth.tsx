'use client'

import { useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'

import { Action } from '@/components/action'
import { Heading } from '@/components/heading'
import { Field } from '@/components/field'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { authClient, signIn } from '@/lib/auth-client'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'
import { FaGoogle } from 'react-icons/fa'

const handleGoogleSignIn = async () => {
  try {
    const { error } = await signIn.social({
      provider: 'google',
      callbackURL: '/',
    })

    if (error) {
      toast.error(error.message || 'Google sign-in failed. Check the OAuth configuration.')
    }
  } catch (error) {
    toast.error(
      error instanceof Error
        ? error.message
        : 'Google sign-in request failed. Check the OAuth configuration.',
    )
  }
}

export function Login() {
  const router = useRouter()
  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());


    const { data, error } = await authClient.signIn.email({
      email: user.email as string,
      password: user.password as string,
    });
    if (!error && data) {
      toast.success('Login successful')
      router.push('/')
    } else {
      toast.error('Email or password is incorrect')
    }
  }
  return (
    <main className="shell main [&]:[flex:1] [&]:[padding-block:43px_74px] [&.home]:[padding-top:26px] max-[680px]:[&]:[padding-block:28px_46px] max-[680px]:[&.home]:[padding-top:16px] [&]:[width:min(100%_-_96px,_1280px)] [&]:[margin-inline:auto] max-[900px]:[&]:[width:calc(100%_-_48px)] max-[680px]:[&]:[width:calc(100%_-_32px)]">
      <Card className="auth glass padded [&]:[padding:clamp(16px,3vw,30px)] [&]:[max-width:540px] [&]:[margin:12px_auto] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
        <Heading
          level={1}
          label="GEARGRID"
          title="Welcome back"
          copy="Log in to manage your equipment rentals."
        />

        <div className="form-stack [&]:[display:grid] [&]:[gap:14px]">
          <form onSubmit={handleSignIn}>
            <Field label="Email">
              <Input type="email" name='email' placeholder="alex@example.com" />
            </Field>

            <Field label="Password">
              <Input type="password" name='password' placeholder="Enter your password" />
            </Field>

            <Button type="submit" className='my-4'>

              Log in
              <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full"
            >
              <FaGoogle />
              Continue with Google
            </Button>

          </form>
        </div>

        <div className="mt-4">
          <Action kind="ghost" href="/register/">
            New to GearGrid? Register
          </Action>
        </div>
      </Card>
    </main>
  )
}

export function Register() {
  const [role, setRole] = useState('customer');

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());


    const { data, error } = await authClient.signUp.email({
      name: user.name as string,
      email: user.email as string,
      password: user.password as string,
      image: user.image as string,
      phone: Number(user.phone),
      role,
    });

    console.log('Sign up response:', { data, error });

    if (!error && data) {
      toast.success('Account created')
    }
  }

  return (
    <main className="shell main [&]:[flex:1] [&]:[padding-block:43px_74px] [&.home]:[padding-top:26px] max-[680px]:[&]:[padding-block:28px_46px] max-[680px]:[&.home]:[padding-top:16px] [&]:[width:min(100%_-_96px,_1280px)] [&]:[margin-inline:auto] max-[900px]:[&]:[width:calc(100%_-_48px)] max-[680px]:[&]:[width:calc(100%_-_32px)]">
      <Card className="auth glass padded [&]:[padding:clamp(16px,3vw,30px)] [&]:[max-width:540px] [&]:[margin:12px_auto] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
        <Heading
          level={1}
          label="GEARGRID"
          title="Create your account"
          copy="Find equipment for your next project or list your own."
        />

        <div className="form-stack [&]:[display:grid] [&]:[gap:14px]">
          <form onSubmit={handleSignUp}>

            <Field label="Full name">
              <Input type="text" name='name' placeholder="Alex Morgan" required />
            </Field>

            <Field label="Email">
              <Input type="email" name='email' placeholder="alex@example.com" required />
            </Field>
            <Field label="Phone">
              <Input type="number" name='phone' placeholder="+8801.....565" required />
            </Field>

            <Field label="Password">
              <Input
                type="password"
                name='password'
                placeholder="Choose a password"
                minLength={6}
                pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s]).{6,}"
                title="Use at least 6 characters, including uppercase and lowercase letters, a number, and a symbol."
                required
              />
              <p className="text-sm text-[#b8b7cc]">
                Use at least 6 characters, including uppercase and lowercase letters, a number, and a symbol.
              </p>
            </Field>
            <Field label="Image URL">
              <Input type="url" name='image' placeholder="profile image url (optional)" />
            </Field>

            {/* Account Role Selection */}
            <div className="space-y-3">
              <Label>You are</Label>

              <RadioGroup
                value={role}
                onValueChange={setRole}
                className="grid grid-cols-2 gap-3"
              >
                <div className="flex items-center gap-2 rounded-lg border p-3 border-[#d5d0ff28]">
                  <RadioGroupItem value="customer" id="customer" />
                  <Label htmlFor="customer" className="cursor-pointer" >
                    customer
                  </Label>
                </div>

                <div className="flex items-center gap-2 rounded-lg border p-3 border-[#d5d0ff28]">
                  <RadioGroupItem value="owner" id="owner" />
                  <Label htmlFor="owner" className="cursor-pointer">
                    owner
                  </Label>
                </div>
              </RadioGroup>
            </div>


            <Button type="submit" className='my-4'>
              Create account
              <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
            </Button>

            <Button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full"
            >
              <FaGoogle />
              Continue with Google
            </Button>
          </form>
        </div>

        <div className="mt-4">
          <Action kind="ghost" href="/login/">
            Already have an account? Log in
          </Action>
        </div>
      </Card>
    </main>
  )
}

