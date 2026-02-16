import { forwardRef } from 'react';

const variants = {
  primary:
    'bg-sage text-white hover:bg-sage-dark focus:ring-sage/50',
  secondary:
    'bg-sand text-charcoal hover:bg-sand-dark focus:ring-sand/50',
  ghost:
    'bg-transparent text-sage border border-sage hover:bg-sage hover:text-white focus:ring-sage/50',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const Button = forwardRef(
  ({ variant = 'primary', size = 'md', className = '', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center font-body font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
