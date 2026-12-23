import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn, safeExternalLinkProps } from '@/lib/utils';
import styles from './Button.module.scss';

type ButtonVariant = 'primary' | 'electric' | 'secondary' | 'ghost';

interface BaseProps {
  readonly variant?: ButtonVariant;
  readonly className?: string;
  readonly children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    readonly href?: undefined;
    readonly external?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    readonly href: string;
    readonly external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(styles.button, styles[variant], className);

  if (typeof props.href === 'string') {
    const { href, external = false, ...anchorProps } = props;
    return (
      <Link
        href={href}
        className={classes}
        {...safeExternalLinkProps(external)}
        {...anchorProps}
      >
        {children}
      </Link>
    );
  }

  const { type = 'button', ...buttonProps } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
