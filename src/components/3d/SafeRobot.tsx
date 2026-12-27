import { Component, lazy, Suspense } from 'react';
import type { ReactNode } from 'react';

const IBMSRobot = lazy(() =>
  import('@/components/3d/IBMSRobot').then((m) => ({ default: m.IBMSRobot }))
);

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function Fallback() {
  return (
    <div className="flex h-full min-h-[400px] items-center justify-center md:min-h-[520px]">
      <img
        src="/assets/images/logos/ibms-logo.png"
        alt="IBMS"
        className="w-2/3 max-w-[320px] rounded-3xl bg-white/95 p-8 shadow-2xl"
      />
    </div>
  );
}

class RobotBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

/** Affiche le robot 3D, ou le logo si l'appareil ne gère pas la 3D, sans jamais casser la page. */
export function SafeRobot() {
  if (typeof window === 'undefined' || !hasWebGL()) return <Fallback />;
  return (
    <RobotBoundary>
      <Suspense fallback={<Fallback />}>
        <IBMSRobot />
      </Suspense>
    </RobotBoundary>
  );
}
