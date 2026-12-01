// src/browser.ts
import * as VXComponents from './index.ts'

declare global {
    interface Window {
        VXComponents: typeof VXComponents
    }
}

window.VXComponents = VXComponents

export * from './index.ts';