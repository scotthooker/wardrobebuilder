/**
 * Button Component
 * A flexible button component with multiple variants, sizes, and states.
 * Supports 8 variants: primary, secondary, success, outline, ghost, icon, wizard, premium
 */

import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  // Base styles
  'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary:
          'bg-primary-600 text-white border-2 border-primary-700 hover:bg-primary-700 hover:border-primary-800 focus:ring-primary-400 active:bg-primary-800',
        secondary:
          'bg-secondary-600 text-white border-2 border-secondary-700 hover:bg-secondary-700 hover:border-secondary-800 focus:ring-secondary-400 active:bg-secondary-800',
        success:
          'bg-success-600 text-white border-2 border-success-700 hover:bg-success-700 hover:border-success-800 focus:ring-success-400 active:bg-success-800',
        outline:
          'bg-surface text-text-primary border-2 border-border hover:border-primary-500 hover:bg-primary-50/70 dark:hover:bg-primary-900/30 focus:ring-primary-400 active:bg-surface-elevated dark:active:bg-surface',
        ghost:
          'bg-transparent text-text-primary border-2 border-transparent hover:bg-surface/80 dark:hover:bg-white/5 focus:ring-primary-400 active:bg-surface/90 dark:active:bg-white/10',
        icon:
          'bg-surface text-text-primary border-2 border-border hover:bg-primary-50/70 dark:hover:bg-primary-900/30 hover:border-primary-500 focus:ring-primary-400 active:bg-surface-elevated dark:active:bg-surface',
        wizard:
          'bg-primary-600 text-white border-2 border-primary-700 hover:bg-primary-700 hover:border-primary-800 focus:ring-primary-400 active:bg-primary-800 disabled:bg-surface disabled:text-text-secondary disabled:border-border',
        premium:
          'bg-gradient-to-r from-primary-700 to-primary-800 text-white border-2 border-primary-900 hover:from-primary-800 hover:to-primary-900 hover:shadow-premium focus:ring-primary-400 active:shadow-premium-lg font-semibold',
      },
      size: {
        sm: 'px-3 py-1.5 text-sm gap-1.5',
        md: 'px-4 py-2 text-base gap-2',
        lg: 'px-6 py-3 text-lg gap-2',
        icon: 'p-2',
      },
      fullWidth: {
        true: 'w-full',
        false: 'w-auto',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Loading state - shows spinner and disables interaction
   */
  loading?: boolean
  /**
   * Icon to display before children
   */
  leftIcon?: React.ReactNode
  /**
   * Icon to display after children
   */
  rightIcon?: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        disabled={isDisabled}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!loading && leftIcon && leftIcon}
        {children}
        {!loading && rightIcon && rightIcon}
      </button>
    )
  }
)

Button.displayName = 'Button'
