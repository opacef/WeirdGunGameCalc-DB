// TypeScript bindings for emscripten-generated code.  Automatically generated at compile time.
interface WasmModule {
}

type EmbindString = ArrayBuffer|Uint8Array|Uint8ClampedArray|Int8Array|string;
export interface ClassHandle {
  isAliasOf(other: ClassHandle): boolean;
  delete(): void;
  deleteLater(): this;
  isDeleted(): boolean;
  // @ts-ignore - If targeting lower than ESNext, this symbol might not exist.
  [Symbol.dispose](): void;
  clone(): this;
}
export interface VectorString extends ClassHandle, Iterable<string> {
  size(): number;
  get(_0: number): string | undefined;
  push_back(_0: EmbindString): void;
  resize(_0: number, _1: EmbindString): void;
  set(_0: number, _1: EmbindString): boolean;
}

export interface Gun extends ClassHandle {
  dropoffStuds: fpair;
  recoilHipHorizontal: fpair;
  recoilHipVertical: fpair;
  recoilAimHorizontal: fpair;
  recoilAimVertical: fpair;
  damage: number;
  readonly damageEnd: number;
  falloffFactor: number;
  pellets: number;
  burst: number;
  reloadTime: number;
  magazineSize: number;
  health: number;
  fireRate: number;
  timeToAim: number;
  equipTime: number;
  movementSpeedModifier: number;
  hipfireSpread: number;
  adsSpread: number;
  detectionRadius: number;
  spinUp: number;
  blastRadius: number;
  readonly TTKS: number;
  readonly TTKSEnd: number;
  readonly DPS: number;
  readonly DPSEnd: number;
  readonly TTE: number;
  readonly barrel: string;
  readonly magazine: string;
  readonly grip: string;
  readonly stock: string;
  readonly core: string;
}

export interface VectorGun extends ClassHandle, Iterable<Gun> {
  push_back(_0: Gun): void;
  resize(_0: number, _1: Gun): void;
  size(): number;
  get(_0: number): Gun | undefined;
  set(_0: number, _1: Gun): boolean;
}

export type fpair = {
  first: number,
  second: number
};

interface EmbindModule {
  VectorString: {
    new(): VectorString;
  };
  Gun: {};
  VectorGun: {
    new(): VectorGun;
  };
  RunCalc(): VectorGun;
  Clear(): void;
  InitDataset(_0: EmbindString): void;
  GetVersion(): string;
  AddFilterMiscellaneous(_0: number, _1: number, _2: EmbindString, _3: EmbindString, _4: VectorString): void;
  AddFilterForceBan(_0: EmbindString, _1: VectorString): void;
  AddFilterRange(_0: EmbindString, _1: EmbindString, _2: number, _3: number): void;
}

export type MainModule = WasmModule & EmbindModule;
export default function MainModuleFactory (options?: unknown): Promise<MainModule>;
