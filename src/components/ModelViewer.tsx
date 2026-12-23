import React, {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, useFBX, useGLTF } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

export interface ModelViewerHandle {
  capture: (type?: string) => string | null;
}

export type EnvironmentPreset =
  | 'studio'
  | 'city'
  | 'sunset'
  | 'dawn'
  | 'warehouse'
  | 'apartment'
  | 'lobby'
  | 'night'
  | 'park'
  | 'forest'
  | 'none';

export interface ModelViewerProps {
  url: string;
  width?: number | string;
  height?: number | string;
  environment?: EnvironmentPreset;
  environmentIntensity?: number;
  exposure?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  autoRotateDelay?: number;
  dragRotate?: boolean;
  turntable?: boolean;
  zoom?: boolean;
  minZoom?: number;
  maxZoom?: number;
  hoverTilt?: number;
  float?: number;
  shadow?: boolean;
  shadowOpacity?: number;
  intro?: 'rise' | 'spin' | 'fade' | 'none';
  startAngle?: number;
  tilt?: number;
  offsetX?: number;
  offsetY?: number;
  fit?: number;
  resetOnDoubleClick?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onModelLoaded?: () => void;
  onModelError?: (error: Error) => void;
  ref?: React.Ref<ModelViewerHandle>;
}

interface InternalSettings {
  autoRotate: boolean;
  autoRotateSpeed: number;
  autoRotateDelay: number;
  dragRotate: boolean;
  turntable: boolean;
  zoom: boolean;
  minZoom: number;
  maxZoom: number;
  hoverTilt: number;
  float: number;
  shadow: boolean;
  shadowOpacity: number;
  intro: 'rise' | 'spin' | 'fade' | 'none';
  startAngle: number;
  tilt: number;
  offsetX: number;
  offsetY: number;
  fit: number;
  resetOnDoubleClick: boolean;
  reducedMotion: boolean;
}

interface ModelBounds {
  scale: number;
  center: THREE.Vector3;
  radius: number;
  floor: number;
}

const FOV = 30;
const INTRO_SECONDS = 1.3;
const DRAG_SPEED = 0.0065;
const PITCH_LIMIT = (65 * Math.PI) / 180;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** Converts GitHub blob URLs to raw downloadable binary URLs automatically. */
const normalizeModelUrl = (rawUrl: string): string => {
  const match = rawUrl.match(
    /^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/,
  );
  if (match) {
    const [, owner, repo, branch, filePath] = match;
    return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;
  }
  return rawUrl;
};

const detectSoftwareWebGL = (): boolean => {
  if (typeof document === 'undefined') return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
};

const measured = new WeakMap<THREE.Object3D, ModelBounds>();
const announced = new WeakSet<THREE.Object3D>();

const measure = (object: THREE.Object3D): ModelBounds => {
  const cached = measured.get(object);
  if (cached) return cached;
  const box = new THREE.Box3().setFromObject(object);
  const extent = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const scale = 2 / Math.max(extent.x, extent.y, extent.z, 0.0001);
  const bounds: ModelBounds = {
    scale,
    center,
    radius: (extent.length() / 2) * scale,
    floor: (extent.y / 2) * scale,
  };
  measured.set(object, bounds);
  return bounds;
};

interface ModelErrorBoundaryProps {
  resetKey: string;
  onError?: (error: Error) => void;
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ModelErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<ModelErrorBoundaryProps, ModelErrorBoundaryState> {
  state: ModelErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ModelErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    this.props.onError?.(error);
  }

  componentDidUpdate(prevProps: ModelErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface SubModelProps {
  url: string;
  children: (object: THREE.Object3D) => React.ReactNode;
}

const GltfModel: React.FC<SubModelProps> = ({ url, children }) => {
  const { scene } = useGLTF(url);
  const object = useMemo(() => scene.clone(true), [scene]);
  return <>{children(object)}</>;
};

const FbxModel: React.FC<SubModelProps> = ({ url, children }) => {
  const fbx = useFBX(url);
  const object = useMemo(() => fbx.clone(true), [fbx]);
  return <>{children(object)}</>;
};

const ObjModel: React.FC<SubModelProps> = ({ url, children }) => {
  const obj = useLoader(OBJLoader, url);
  const object = useMemo(() => obj.clone(true), [obj]);
  return <>{children(object)}</>;
};

const Model: React.FC<SubModelProps> = ({ url, children }) => {
  const extension = url.split('?')[0].split('.').pop()?.toLowerCase() ?? '';
  if (extension === 'fbx') return <FbxModel url={url}>{children}</FbxModel>;
  if (extension === 'obj') return <ObjModel url={url}>{children}</ObjModel>;
  return <GltfModel url={url}>{children}</GltfModel>;
};

const Exposure: React.FC<{ value: number }> = ({ value }) => {
  const gl = useThree((state) => state.gl);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = value;
    invalidate();
  }, [gl, value, invalidate]);
  return null;
};

const Refresh: React.FC = () => {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    invalidate();
  });
  return null;
};

/** Procedural zero-404 studio softbox lighting environment matching each preset mood. */
const Lighting: React.FC<{ environment: EnvironmentPreset; intensity: number }> = ({
  environment,
  intensity,
}) => {
  if (environment === 'none') return <Refresh />;

  const palette =
    environment === 'sunset' || environment === 'dawn'
      ? { key: '#ffdfc0', fill: '#a9b8dc', rim: '#ff9e6b', top: '#fff1e0' }
      : environment === 'night'
      ? { key: '#b8ccff', fill: '#4f5d7d', rim: '#ff6666', top: '#c8d6f0' }
      : environment === 'city' || environment === 'warehouse'
      ? { key: '#f2f5fa', fill: '#9db0c4', rim: '#ffffff', top: '#e9eef4' }
      : { key: '#fffaf3', fill: '#d6e2f2', rim: '#ffffff', top: '#f7f8fb' };

  return (
    <Environment resolution={256} frames={1} environmentIntensity={intensity}>
      <Lightformer
        form="rect"
        intensity={2.2}
        color={palette.top}
        scale={[12, 8, 1]}
        position={[0, 7, 1]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={2.6}
        color={palette.key}
        scale={[6, 8, 1]}
        position={[7, 3, 6]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={1.2}
        color={palette.fill}
        scale={[8, 6, 1]}
        position={[-7, 1, 4]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="ring"
        intensity={1.6}
        color={palette.rim}
        scale={[7, 7, 1]}
        position={[0, 3, -8]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={0.45}
        color="#2a2b2f"
        scale={[18, 18, 1]}
        position={[0, -5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />
      <Refresh />
    </Environment>
  );
};

interface MotionState {
  yaw: number;
  pitch: number;
  yawVelocity: number;
  pitchVelocity: number;
  zoom: number;
  zoomGoal: number;
  tiltX: number;
  tiltY: number;
  tiltGoalX: number;
  tiltGoalY: number;
  spinSpeed: number;
  idle: number;
  dragging: boolean;
  intro: number;
  clock: number;
  reset: { yaw: number; pitch: number } | null;
}

interface StageProps {
  object: THREE.Object3D;
  settingsRef: React.RefObject<InternalSettings>;
  visibleRef: React.RefObject<boolean>;
  isSoftwareGl: boolean;
  onReady: () => void;
}

const Stage: React.FC<StageProps> = ({
  object,
  settingsRef,
  visibleRef,
  isSoftwareGl,
  onReady,
}) => {
  const { camera, gl, size, invalidate } = useThree();
  const placeRef = useRef<THREE.Group | null>(null);
  const floatRef = useRef<THREE.Group | null>(null);
  const tiltRef = useRef<THREE.Group | null>(null);
  const spinRef = useRef<THREE.Group | null>(null);
  const bounds = useMemo(() => measure(object), [object]);
  const motionRef = useRef<MotionState | null>(null);

  if (!motionRef.current) {
    const s = settingsRef.current;
    motionRef.current = {
      yaw: toRadians(s.startAngle),
      pitch: toRadians(s.tilt),
      yawVelocity: 0,
      pitchVelocity: 0,
      zoom: 1,
      zoomGoal: 1,
      tiltX: 0,
      tiltY: 0,
      tiltGoalX: 0,
      tiltGoalY: 0,
      spinSpeed: 0,
      idle: 0,
      dragging: false,
      intro: s.intro === 'none' ? 1 : 0,
      clock: 0,
      reset: null,
    };
  }
  const motion = motionRef.current;

  useEffect(() => {
    if (announced.has(object)) return;
    announced.add(object);
    onReady();
  }, [object, onReady]);

  useEffect(() => {
    const element = gl.domElement;
    const pointers = new Map<number, { x: number; y: number; t: number }>();
    let pinchStart = 0;
    let zoomStart = 1;

    const wake = () => invalidate();

    const onDown = (event: PointerEvent) => {
      const s = settingsRef.current;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, t: event.timeStamp });
      if (pointers.size === 2 && s.zoom) {
        const [a, b] = [...pointers.values()];
        pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
        zoomStart = motion.zoomGoal;
        motion.dragging = false;
      } else if (
        pointers.size === 1 &&
        s.dragRotate &&
        (event.pointerType !== 'mouse' || event.button === 0)
      ) {
        motion.dragging = true;
        motion.yawVelocity = 0;
        motion.pitchVelocity = 0;
        element.setPointerCapture?.(event.pointerId);
        element.style.cursor = 'grabbing';
      }
      motion.idle = 0;
      wake();
    };

    const onMove = (event: PointerEvent) => {
      const s = settingsRef.current;
      const rect = element.getBoundingClientRect();
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
        const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
        const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
        motion.tiltGoalX = ny * s.hoverTilt * 0.6;
        motion.tiltGoalY = nx * s.hoverTilt;
      }
      const last = pointers.get(event.pointerId);
      if (last) {
        const dx = event.clientX - last.x;
        const dy = event.clientY - last.y;
        const elapsed = Math.max((event.timeStamp - last.t) / 1000, 1 / 240);
        last.x = event.clientX;
        last.y = event.clientY;
        last.t = event.timeStamp;
        if (pointers.size === 2 && s.zoom && pinchStart > 0) {
          const [a, b] = [...pointers.values()];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          motion.zoomGoal = THREE.MathUtils.clamp(
            (zoomStart * distance) / pinchStart,
            s.minZoom,
            s.maxZoom,
          );
        } else if (motion.dragging) {
          motion.yaw += dx * DRAG_SPEED;
          motion.yawVelocity = motion.yawVelocity * 0.4 + ((dx * DRAG_SPEED) / elapsed) * 0.6;
          if (!s.turntable) {
            motion.pitch = THREE.MathUtils.clamp(
              motion.pitch + dy * DRAG_SPEED,
              -PITCH_LIMIT,
              PITCH_LIMIT,
            );
            motion.pitchVelocity =
              motion.pitchVelocity * 0.4 + ((dy * DRAG_SPEED) / elapsed) * 0.6;
          }
          motion.idle = 0;
        }
      }
      wake();
    };

    const onUp = (event: PointerEvent) => {
      const last = pointers.get(event.pointerId);
      if (last && event.timeStamp - last.t > 80) {
        motion.yawVelocity = 0;
        motion.pitchVelocity = 0;
      }
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinchStart = 0;
      if (pointers.size === 0) {
        motion.dragging = false;
        element.style.cursor = '';
      }
      wake();
    };

    const onLeave = () => {
      motion.tiltGoalX = 0;
      motion.tiltGoalY = 0;
      wake();
    };

    const onWheel = (event: WheelEvent) => {
      const s = settingsRef.current;
      if (!s.zoom || !(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      motion.zoomGoal = THREE.MathUtils.clamp(
        motion.zoomGoal * Math.exp(-event.deltaY * 0.01),
        s.minZoom,
        s.maxZoom,
      );
      motion.idle = 0;
      wake();
    };

    const onDoubleClick = () => {
      const s = settingsRef.current;
      if (!s.resetOnDoubleClick) return;
      const turns = Math.round((motion.yaw - toRadians(s.startAngle)) / (Math.PI * 2));
      motion.reset = {
        yaw: toRadians(s.startAngle) + turns * Math.PI * 2,
        pitch: toRadians(s.tilt),
      };
      motion.zoomGoal = 1;
      motion.yawVelocity = 0;
      motion.pitchVelocity = 0;
      motion.idle = 0;
      wake();
    };

    element.addEventListener('pointerdown', onDown);
    element.addEventListener('pointermove', onMove);
    element.addEventListener('pointerup', onUp);
    element.addEventListener('pointercancel', onUp);
    element.addEventListener('pointerleave', onLeave);
    element.addEventListener('wheel', onWheel, { passive: false });
    element.addEventListener('dblclick', onDoubleClick);
    return () => {
      element.removeEventListener('pointerdown', onDown);
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerup', onUp);
      element.removeEventListener('pointercancel', onUp);
      element.removeEventListener('pointerleave', onLeave);
      element.removeEventListener('wheel', onWheel);
      element.removeEventListener('dblclick', onDoubleClick);
    };
  }, [gl, invalidate, settingsRef, motion]);

  useFrame((_, delta) => {
    const place = placeRef.current;
    const floatGroup = floatRef.current;
    const tiltGroup = tiltRef.current;
    const spinGroup = spinRef.current;
    if (!place || !floatGroup || !tiltGroup || !spinGroup) return;

    const s = settingsRef.current;
    const dt = Math.min(delta, 0.05);
    motion.clock += dt;
    motion.idle += dt;
    const reduce = s.reducedMotion;

    if (motion.intro < 1) {
      motion.intro = reduce ? 1 : Math.min(1, motion.intro + dt / INTRO_SECONDS);
    }
    const eased = 1 - Math.pow(1 - motion.intro, 3);

    if (motion.reset) {
      motion.yaw += (motion.reset.yaw - motion.yaw) * (1 - Math.exp(-dt * 7));
      motion.pitch += (motion.reset.pitch - motion.pitch) * (1 - Math.exp(-dt * 7));
      if (
        Math.abs(motion.reset.yaw - motion.yaw) < 0.001 &&
        Math.abs(motion.reset.pitch - motion.pitch) < 0.001
      ) {
        motion.reset = null;
      }
    } else if (!motion.dragging) {
      const decay = Math.exp(-dt * 4.5);
      motion.yaw += motion.yawVelocity * dt;
      motion.pitch = THREE.MathUtils.clamp(
        motion.pitch + motion.pitchVelocity * dt,
        -PITCH_LIMIT,
        PITCH_LIMIT,
      );
      motion.yawVelocity *= decay;
      motion.pitchVelocity *= decay;
      if (s.turntable) {
        motion.pitch += (toRadians(s.tilt) - motion.pitch) * (1 - Math.exp(-dt * 4));
      }
    }

    const spinning =
      s.autoRotate && !reduce && !isSoftwareGl && !motion.dragging && motion.idle > s.autoRotateDelay;
    motion.spinSpeed += ((spinning ? s.autoRotateSpeed : 0) - motion.spinSpeed) * (1 - Math.exp(-dt * 2));
    motion.yaw += motion.spinSpeed * dt;

    motion.zoom += (motion.zoomGoal - motion.zoom) * (1 - Math.exp(-dt * 8));
    motion.tiltX += (motion.tiltGoalX - motion.tiltX) * (1 - Math.exp(-dt * 6));
    motion.tiltY += (motion.tiltGoalY - motion.tiltY) * (1 - Math.exp(-dt * 6));

    const aspect = size.width / Math.max(size.height, 1);
    const halfView = Math.tan(toRadians(FOV) / 2);
    const fitDistance = bounds.radius / (Math.max(s.fit, 0.05) * halfView * Math.min(1, aspect));
    const distance = fitDistance / motion.zoom;
    camera.position.set(0, 0, distance);
    camera.near = distance / 50;
    camera.far = distance * 50;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();

    const halfHeight = fitDistance * halfView;
    place.position.set(s.offsetX * halfHeight * aspect, s.offsetY * halfHeight, 0);

    const intro = s.intro;
    const rise = intro === 'rise' ? (1 - eased) * -0.45 : 0;
    const grow = intro === 'rise' ? 0.9 + 0.1 * eased : 1;
    const twist =
      intro === 'spin'
        ? (1 - eased) * -Math.PI * 1.2
        : intro === 'rise'
        ? (1 - eased) * -0.5
        : 0;
    const bob = reduce || isSoftwareGl ? 0 : Math.sin(motion.clock * 1.3) * s.float * 0.06;
    floatGroup.position.y = rise + bob;
    floatGroup.scale.setScalar(grow);
    tiltGroup.rotation.set(motion.tiltX, motion.tiltY, 0);
    spinGroup.rotation.set(motion.pitch, motion.yaw + twist, 0, 'YXZ');

    const settling =
      motion.intro < 1 ||
      motion.dragging ||
      !!motion.reset ||
      Math.abs(motion.yawVelocity) + Math.abs(motion.pitchVelocity) > 0.0005 ||
      Math.abs(motion.zoomGoal - motion.zoom) > 0.0005 ||
      Math.abs(motion.tiltGoalX - motion.tiltX) + Math.abs(motion.tiltGoalY - motion.tiltY) > 0.0005 ||
      motion.spinSpeed > 0.0005 ||
      (s.autoRotate && !reduce && !isSoftwareGl) ||
      (s.float > 0 && !reduce && !isSoftwareGl);
    if (settling && visibleRef.current) invalidate();
  });

  return (
    <group ref={placeRef}>
      <group ref={floatRef}>
        <group ref={tiltRef}>
          <group ref={spinRef}>
            <group
              scale={bounds.scale}
              position={[
                -bounds.center.x * bounds.scale,
                -bounds.center.y * bounds.scale,
                -bounds.center.z * bounds.scale,
              ]}
            >
              <primitive object={object} />
            </group>
          </group>
        </group>
      </group>
      {settingsRef.current.shadow && !isSoftwareGl && (
        <ContactShadows
          position={[0, -bounds.floor - 0.08, 0]}
          opacity={settingsRef.current.shadowOpacity}
          scale={bounds.radius * 4}
          blur={2.6}
          far={bounds.floor * 2 + 0.5}
          resolution={512}
          color="#000000"
        />
      )}
    </group>
  );
};

const ModelViewer: React.FC<ModelViewerProps> = ({
  url,
  width = 400,
  height = 400,
  environment = 'studio',
  environmentIntensity = 1,
  exposure = 1,
  autoRotate = true,
  autoRotateSpeed = 0.4,
  autoRotateDelay = 2,
  dragRotate = true,
  turntable = false,
  zoom = true,
  minZoom = 0.7,
  maxZoom = 2,
  hoverTilt = 0.15,
  float = 0.3,
  shadow = true,
  shadowOpacity = 0.45,
  intro = 'rise',
  startAngle = -30,
  tilt = 10,
  offsetX = 0,
  offsetY = 0,
  fit = 0.8,
  resetOnDoubleClick = true,
  className = '',
  style,
  onModelLoaded,
  onModelError,
  ref,
}) => {
  const glRef = useRef<THREE.WebGLRenderer | null>(null);
  const invalidateRef = useRef<(() => void) | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(true);
  const [ready, setReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const resolvedUrl = useMemo(() => normalizeModelUrl(url), [url]);

  const settings: InternalSettings = {
    autoRotate,
    autoRotateSpeed,
    autoRotateDelay: Math.max(0, autoRotateDelay),
    dragRotate,
    turntable,
    zoom,
    minZoom: Math.min(minZoom, maxZoom),
    maxZoom: Math.max(minZoom, maxZoom),
    hoverTilt: Math.max(0, hoverTilt),
    float: Math.max(0, float),
    shadow,
    shadowOpacity,
    intro,
    startAngle,
    tilt,
    offsetX,
    offsetY,
    fit,
    resetOnDoubleClick,
    reducedMotion:
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
  };
  const settingsRef = useRef<InternalSettings>(settings);
  settingsRef.current = settings;

  useImperativeHandle(
    ref,
    () => ({
      capture: (type = 'image/png') => glRef.current?.domElement.toDataURL(type) ?? null,
    }),
    [],
  );

  useEffect(() => {
    setReady(false);
    setLoadFailed(false);
  }, [resolvedUrl]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    const observer = new IntersectionObserver((entries) => {
      visibleRef.current = entries.some((entry) => entry.isIntersecting);
      if (visibleRef.current) invalidateRef.current?.();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handleReady = useCallback(() => {
    setReady(true);
    onModelLoaded?.();
  }, [onModelLoaded]);

  const handleError = useCallback(
    (err: Error) => {
      setLoadFailed(true);
      onModelError?.(err);
    },
    [onModelError],
  );

  const errorFallback = (
    <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-char-950/90 border border-white/15">
      <p className="spec text-signal-400">3D Model Unavailable</p>
      <p className="mt-2 text-xs sm:text-sm text-concrete-300 max-w-xs leading-relaxed">
        The linked GitHub model file returned 404 (private or missing). Make the repository public or upload <span className="font-mono text-white">Untitled.glb</span> to display it here.
      </p>
    </div>
  );

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: 'relative', width, height, ...style }}
    >
      {loadFailed ? (
        errorFallback
      ) : (
        <ModelErrorBoundary
          resetKey={resolvedUrl}
          onError={handleError}
          fallback={errorFallback}
        >
          <Canvas
            frameloop="demand"
            dpr={isSoftwareGl ? 1 : [1, 2]}
            camera={{ fov: FOV, position: [0, 0, 6], near: 0.01, far: 100 }}
            gl={{ antialias: !isSoftwareGl, alpha: true, preserveDrawingBuffer: true }}
            onCreated={(state) => {
              glRef.current = state.gl;
              invalidateRef.current = state.invalidate;
            }}
            style={{
              touchAction: 'pan-y',
              cursor: dragRotate ? 'grab' : 'default',
              opacity: ready || intro === 'none' ? 1 : 0,
              transition: intro === 'none' ? 'none' : 'opacity 0.6s ease',
            }}
          >
            <Exposure value={exposure} />
            <hemisphereLight args={['#e5ecf5', '#2a2b2f', 0.5]} />
            <directionalLight position={[3, 5, 4]} intensity={0.85} color="#fff7ec" />
            <Lighting environment={environment} intensity={environmentIntensity} />
            <Suspense fallback={null}>
              {resolvedUrl && (
                <Model url={resolvedUrl}>
                  {(object) => (
                    <Stage
                      object={object}
                      settingsRef={settingsRef}
                      visibleRef={visibleRef}
                      isSoftwareGl={isSoftwareGl}
                      onReady={handleReady}
                    />
                  )}
                </Model>
              )}
            </Suspense>
          </Canvas>
        </ModelErrorBoundary>
      )}
    </div>
  );
};

export default ModelViewer;
