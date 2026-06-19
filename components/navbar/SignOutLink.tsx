'use client'

import { SignOutButton } from '@clerk/nextjs'
import { toast } from 'sonner'
import { Button } from '../ui/button'

const SignOutLink = () => {
  return (
    <SignOutButton redirectUrl="/">
      <Button
        variant="ghost"
        onClick={() => toast.success('You have been signed out.')}
      >
        Sign Out
      </Button>
    </SignOutButton>
  )
}

export default SignOutLink
