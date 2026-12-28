import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

const actionKindStyles = {
  primary:
    "[&]:[background:linear-gradient(110deg,#7c3aed,#6a2bdb)] [&]:[border-color:#a271fa80] [&]:[color:#fff] [&]:[box-shadow:inset_0_1px_0_#fff2,0_4px_16px_#762de438] [&:hover:not(:disabled)]:[background:linear-gradient(110deg,#7433df,#5721bc)] [&:hover:not(:disabled)]:[box-shadow:0_4px_22px_#762de466]",
  secondary:
    "[&]:[color:#f4f0ff] [&]:[background:#27213780] [&]:[border-color:#d1b6ff50] [&]:[backdrop-filter:blur(14px)_saturate(140%)] [&:hover]:[background:#35294d]",
  ghost: "[&:hover]:[background:#35294d] [&]:[color:#e8e1f6]",
  danger: "[&]:[background:#862e4b] [&]:[color:white]",
} as const

type ActionKind = keyof typeof actionKindStyles

export function Action({
  children,
  href,
  kind = "secondary",
  className = '',
}: {
  children: ReactNode
  href?: string
  kind?: ActionKind
  className?: string
}) {
  const classes = `btn ${kind} ${actionKindStyles[kind]} ${className}`
  const variant =
    kind === "primary"
      ? 'default'
      : kind === "danger"
        ? 'destructive'
        : kind === "ghost"
          ? "ghost"
          : "outline"

  return href ? (
    <Button asChild variant={variant} className={classes}>
      <a href={href}>{children}</a>
    </Button>
  ) : (
    <Button type="button" variant={variant} className={classes}>
      {children}
    </Button>
  )
}
