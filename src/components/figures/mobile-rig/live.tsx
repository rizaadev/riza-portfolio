import * as React from 'react';
import { IsoFigure } from '../../iso/react/draw';
import { asksForStillness, useReadout } from '../../iso/react/live';
import { FloatingMobileWidgets, PHONE_BODY_LAYER, PhoneScreenContent } from './art';
import { frameMobileRig } from './frame';
import {
  MOBILE_TABS,
  createMobileRigState,
  readoutMobileRig,
  snapshotMobileRig,
  spokenMobileRig,
  stepMobileRig,
  type MobileRigState,
  type MobileTabId,
} from './model';
import { HEIGHT, WIDTH } from './view';

interface MobileRigLiveProps {
  online: boolean;
  isId: boolean;
  onToggleOnline: () => void;
}

const MAX_DT = 1 / 30;

export function MobileRigLive({ online, isId, onToggleOnline }: MobileRigLiveProps) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const floatRef = React.useRef<SVGGElement | null>(null);

  const [tab, setTab] = React.useState<MobileTabId>('home');
  const [visible, setVisible] = React.useState(false);

  const stateRef = React.useRef<MobileRigState>(createMobileRigState(0.72, online));
  const onlineRef = React.useRef(online);
  onlineRef.current = online;
  const tabRef = React.useRef(tab);
  tabRef.current = tab;
  const isIdRef = React.useRef(isId);
  isIdRef.current = isId;

  const rafRef = React.useRef(0);
  const lastTsRef = React.useRef(0);

  const stopLoop = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const kickLoop = React.useCallback(() => {
    if (rafRef.current) return;
    lastTsRef.current = 0;
    const tick = (now: number) => {
      const dt = lastTsRef.current ? Math.min((now - lastTsRef.current) / 1000, MAX_DT) : 1 / 60;
      lastTsRef.current = now;
      const settled = stepMobileRig(stateRef.current, 0.72, onlineRef.current, dt, asksForStillness());
      const snap = snapshotMobileRig(stateRef.current, onlineRef.current, tabRef.current);
      floatRef.current?.setAttribute('transform', frameMobileRig(snap).toastTransform);
      say(readoutMobileRig(snap, isIdRef.current));

      const el = rootRef.current;
      if (el) {
        const text = spokenMobileRig(snap, isIdRef.current);
        if (el.getAttribute('aria-valuetext') !== text) el.setAttribute('aria-valuetext', text);
      }

      rafRef.current = settled ? 0 : requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [say]);

  React.useEffect(() => {
    kickLoop();
  }, [online, tab, isId, kickLoop]);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => setVisible(Boolean(entries[entries.length - 1]?.isIntersecting)),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      stopLoop();
    };
  }, [stopLoop]);

  React.useEffect(() => {
    if (!visible) stopLoop();
  }, [visible, stopLoop]);

  const nextTab = () => {
    const idx = MOBILE_TABS.indexOf(tab);
    setTab(MOBILE_TABS[(idx + 1) % MOBILE_TABS.length]);
  };

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        anchor.current = node;
      }}
      className="anatomy-stage"
      role="button"
      tabIndex={0}
      aria-label={
        isId
          ? 'Simulasi aplikasi smartphone isometrik: klik atau tekan 1 sampai 4 untuk ganti tab layar, tekan Spasi untuk ubah Online/Offline'
          : 'Isometric smartphone app simulation: click or press 1 to 4 to switch app screens, press Space to toggle Online/Offline'
      }
      onClick={nextTab}
      onKeyDown={(e) => {
        const cur = MOBILE_TABS.indexOf(tab);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          setTab(MOBILE_TABS[(cur + 1) % MOBILE_TABS.length]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          setTab(MOBILE_TABS[(cur - 1 + MOBILE_TABS.length) % MOBILE_TABS.length]);
        } else if (e.key === '1') {
          e.preventDefault();
          setTab('home');
        } else if (e.key === '2') {
          e.preventDefault();
          setTab('feed');
        } else if (e.key === '3') {
          e.preventDefault();
          setTab('sync');
        } else if (e.key === '4') {
          e.preventDefault();
          setTab('profile');
        } else if (e.key === ' ') {
          e.preventDefault();
          onToggleOnline();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          nextTab();
        }
      }}
    >
      <IsoFigure
        width={WIDTH}
        height={HEIGHT}
        label={
          isId
            ? 'Smartphone isometrik berdiri tegak menampilkan aplikasi mobile Flutter 4-tab nyata lengkap dengan kartu notifikasi sinkronisasi cloud melayang'
            : 'Upright isometric flagship smartphone running a live 4-tab Flutter mobile application with floating cloud sync notification cards'
        }
      >
        {PHONE_BODY_LAYER}
        <PhoneScreenContent tab={tab} online={online} />
        <g ref={floatRef}>
          <FloatingMobileWidgets online={online} />
        </g>
      </IsoFigure>
    </div>
  );
}
