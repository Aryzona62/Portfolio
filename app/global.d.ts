// Ambient declarations for project assets and custom JSX elements
declare module '*.glb';
declare module '*.png';

declare module 'meshline' {
  export const MeshLineGeometry: any;
  export const MeshLineMaterial: any;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      // meshline components used via extend() in the code
      meshLineGeometry: any;
      meshLineMaterial: any;
      // fallback variants (casing/kebab) in case JSX emits different element names
      meshlinegeometry: any;
      meshlinematerial: any;
      'mesh-line-geometry': any;
      'mesh-line-material': any;
      // allow any other custom intrinsic element (react-three-fiber uses many)
      [elemName: string]: any;
    }
  }
}