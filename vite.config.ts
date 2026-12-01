import {defineConfig, type UserConfig} from 'vite'

function defineBrowser() : UserConfig {
    return {
        publicDir: false,
        build: {
            outDir: 'dist/browser',
            emptyOutDir: true,
            lib: {
                entry: 'src/browser.ts',
                name: 'VXComponents',
                formats: ['iife'],
                fileName: () => { return 'vx-components.js' }
            },
            rollupOptions: {
                external: []
            }
        }
    }
}

function defineLibrary() : UserConfig {
    const externalPackages = [ 'lit', 'color2k', 'path-to-regexp'];

    return {
        publicDir: false,
        build: {
            outDir: 'dist/library',
            emptyOutDir: true,
            lib: {
                entry: {
                    index: 'src/index.ts',
                    'components/index': 'src/components/index.ts',
                    'lib/index': 'src/lib/index.ts'
                },
                formats: ['es'],
                fileName: (format, entryName) => {
                    return `${entryName}.${format === 'es' ? 'js' : 'cjs'}`
                }
            },
            rollupOptions: {
                external: (id: string) =>
                    externalPackages.some(pkg => id === pkg || id.startsWith(`${pkg}/`)),
                output: {
                    chunkFileNames: 'chunks/[name]-[hash].js'
                }
            }
        }
    }
}

export default defineConfig(({mode}) => {
    return (mode === 'browser' ? defineBrowser() : defineLibrary());
})
