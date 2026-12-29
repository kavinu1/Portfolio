/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FORMSPREE_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

/** True if public/resume.pdf existed when the site was built. Set in vite.config.ts. */
declare const __HAS_RESUME__: boolean
