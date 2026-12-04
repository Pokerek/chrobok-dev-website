import { cva } from 'class-variance-authority';

export const buttonStyles = cva(
  'inline-flex items-center justify-center font-body font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'border border-border-default bg-element-bg text-ink hover:bg-hover-bg',
        outline: 'border border-border-default bg-transparent hover:bg-element-bg',
        link: 'text-ink underline-offset-4 hover:underline',
      },
      size: {
        default: 'min-h-10 px-6 py-2',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);
