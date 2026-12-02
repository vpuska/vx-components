import {readFile, writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'

// Post-processes vx-webtypes.json produced by wca-webtypes:
//  - name/version come from the top-level package.json fields
//  - source.module paths point at the published bundle rather than unpublished src/ files
//  - Windows line endings in descriptions are normalised

const packageJsonPath = fileURLToPath(new URL('../package.json', import.meta.url))
const webTypesPath = fileURLToPath(new URL('../vx-webtypes.json', import.meta.url))

const PUBLISHED_MODULE = './dist/library/components/index.js'

const pkg = JSON.parse(await readFile(packageJsonPath, 'utf8'))
const webTypes = JSON.parse(await readFile(webTypesPath, 'utf8'))

webTypes.name = pkg.name
webTypes.version = pkg.version

function rewrite(node) {
    if (Array.isArray(node)) {
        node.forEach(rewrite)
    } else if (node && typeof node === 'object') {
        for (const [key, value] of Object.entries(node)) {
            if (key === 'source' && value && typeof value.module === 'string' && value.module.startsWith('./src/'))
                value.module = PUBLISHED_MODULE
            else if (key === 'description' && typeof value === 'string')
                node[key] = value.replace(/\r\n?/g, '\n')
            else
                rewrite(value)
        }
    }
}

rewrite(webTypes)

await writeFile(webTypesPath, JSON.stringify(webTypes, null, 4) + '\n')
