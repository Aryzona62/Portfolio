// Root-level ambient declarations so TypeScript recognizes meshline JSX elements

declare module 'meshline' {
  export const MeshLineGeometry: any;
  export const MeshLineMaterial: any;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      meshLineGeometry: any;
      meshLineMaterial: any;
      meshlinegeometry: any;
      meshlinematerial: any;
      'mesh-line-geometry': any;
      'mesh-line-material': any;
    }
  }
}

// Also augment React's JSX namespace to be extra-safe for some toolchains
// (intentionally no direct augmentation of the 'react' module to avoid conflicts with @types/react)