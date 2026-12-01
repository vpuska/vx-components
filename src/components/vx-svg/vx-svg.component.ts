import {LitElement, html, css} from 'lit'
import {customElement, property} from 'lit/decorators.js'
import {systemIcons, registerSvgLibrary, getSvgLibrary, hasSvgLibrary} from "../../lib";

/**
 * vx-svg is a component that renders an SVG icon from the vx-svg library.
 * <br><a href="https://vpuska.github.io/vx-docs/Components/vx-svg/">Documentation</a>
 */
@customElement('vx-svg')
export class VxSvg extends LitElement {

    static {
        registerSvgLibrary('$system', systemIcons);
    }

    // noinspection CssUnusedSymbol
    static styles = css`
        :host {
            display: inline-block;
            justify-content: center;
            align-items: center;
        }
        svg {
            width: inherit;
            height: inherit;
        }
        :host([button]) svg:hover {
            background: rgba(255, 255, 255, 0.5);
            cursor: pointer;
        }
    `

    static notFoundIcon = html`
        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 16 16">
            <path d="M4.978.855a.5.5 0 1 0-.956.29l.41 1.352A5 5 0 0 0 3 6h10a5 5 0 0 0-1.432-3.503l.41-1.352a.5.5 0 1 0-.956-.29l-.291.956A5 5 0 0 0 8 1a5 5 0 0 0-2.731.811l-.29-.956z"/>
            <path d="M13 6v1H8.5v8.975A5 5 0 0 0 13 11h.5a.5.5 0 0 1 .5.5v.5a.5.5 0 1 0 1 0v-.5a1.5 1.5 0 0 0-1.5-1.5H13V9h1.5a.5.5 0 0 0 0-1H13V7h.5A1.5 1.5 0 0 0 15 5.5V5a.5.5 0 0 0-1 0v.5a.5.5 0 0 1-.5.5zm-5.5 9.975V7H3V6h-.5a.5.5 0 0 1-.5-.5V5a.5.5 0 0 0-1 0v.5A1.5 1.5 0 0 0 2.5 7H3v1H1.5a.5.5 0 0 0 0 1H3v1h-.5A1.5 1.5 0 0 0 1 11.5v.5a.5.5 0 1 0 1 0v-.5a.5.5 0 0 1 .5-.5H3a5 5 0 0 0 4.5 4.975"/>
        </svg>
    `

    @property({type: String}) library = null;
    @property({type: String}) name = '';
    @property({type: Boolean}) button = false;


    render() {
        const nameParts = this.name.split('.');
        if (nameParts.length === 1)
            nameParts.unshift('default');
        if (nameParts.length === 2) {
            let [library, name] = nameParts;
            if (this.library) // library overrides name
                library = this.library;
            if (hasSvgLibrary(library)) {
                const lib = getSvgLibrary(library)!;
                if (name in lib)
                    return lib[name];
            }
        }
        return VxSvg.notFoundIcon;
    }
}


