import { useEffect, useRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PointerEvent, ReactNode } from 'react';
import gsap from 'gsap';

interface BaseMagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

type MagneticButtonElementProps = BaseMagneticProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type MagneticAnchorElementProps = BaseMagneticProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

export type MagneticButtonProps = MagneticButtonElementProps | MagneticAnchorElementProps;

export function MagneticButton(props: MagneticButtonProps) {
  const { children, strength = 0.22, className = '' } = props;
  const elRef = useRef<HTMLElement | null>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      xToRef.current = gsap.quickTo(el, 'x', {
        duration: 0.48,
        ease: 'elastic.out(1, 0.55)',
      });
      yToRef.current = gsap.quickTo(el, 'y', {
        duration: 0.48,
        ease: 'elastic.out(1, 0.55)',
      });

      return () => {
        xToRef.current = null;
        yToRef.current = null;
        gsap.set(el, { clearProps: 'x,y' });
      };
    });

    return () => {
      xToRef.current = null;
      yToRef.current = null;
      mm.revert();
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!xToRef.current || !yToRef.current || !elRef.current || event.pointerType !== 'mouse') {
      return;
    }
    const rect = elRef.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const maxPull = 12;
    xToRef.current(Math.max(-maxPull, Math.min(maxPull, dx * strength)));
    yToRef.current(Math.max(-maxPull, Math.min(maxPull, dy * strength)));
  };

  const handlePointerLeave = () => {
    xToRef.current?.(0);
    yToRef.current?.(0);
  };

  if (props.as === 'a') {
    const { as: _as, strength: _strength, className: _cls, children: _ch, onPointerMove, onPointerLeave, ...rest } =
      props;
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        onPointerMove={(e) => {
          handlePointerMove(e);
          onPointerMove?.(e);
        }}
        onPointerLeave={(e) => {
          handlePointerLeave();
          onPointerLeave?.(e);
        }}
        className={`will-change-transform ${className}`}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { as: _as, strength: _strength, className: _cls, children: _ch, onPointerMove, onPointerLeave, type = 'button', ...rest } =
    props;

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        handlePointerLeave();
        onPointerLeave?.(e);
      }}
      className={`will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
