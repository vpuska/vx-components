import {LitElement, html, css} from 'lit'
import {customElement, property, queryAssignedNodes} from 'lit/decorators.js'
import {classMap} from 'lit/directives/class-map.js'


/**
 * A nestable container for a logical grouping of content. When nested, the panel's colors
 * can be adjusted using the level attribute. 0 is the bottom-most level.  Higher levels
 * lighten or darken the panel depending on the color scheme.
 * <br><a href="https://vpuska.github.io/vx-docs/components/vx-panel/">Documentation</a>
 */
@customElement('vx-panel')
export class VxPanel extends LitElement {

    // noinspection CssUnusedSymbol
    static styles = css`
        :host {
            --level-adjustment: 0%;
            --border-adjustment: 25%;
            --header-adjustment: 0%;
            --footer-adjustment: 0%;

            --background-color: var(--vx-background-color, light-dark(black, white));
            --color: contrast-color(var(--background-color));
            --border-color: color-mix(in oklch, var(--color) calc(var(--level-adjustment) + var(--border-adjustment)), var(--background-color));
            --border-radius: 0.5em;
            
            color: contrast-color(color-mix(in oklch, var(--color) var(--level-adjustment), var(--background-color)));
            background-color: color-mix(in oklch, var(--color) var(--level-adjustment), var(--background-color));
            display: block;
            padding: 0;
            margin: 1em;
            border: 1px solid;
            border-radius: var(--border-radius);
            border-color: var(--border-color);
        }

        :host([level="1"]) {
            --level-adjustment: 10%
        }
        :host([level="2"]) {
            --level-adjustment: 20%
        }
        :host([level="3"]) {
            --level-adjustment: 30%
        }
        :host([level="4"]) {
            --level-adjustment: 40%
        }
        :host([level="5"]) {
            --level-adjustment: 50%
        }
        :host([level="6"]) {
            --level-adjustment: 60%
        }

        div {
            padding: 0.5em;
        }

        div#header {
            background-color: color-mix(in oklch, var(--color) calc(var(--level-adjustment) + var(--header-adjustment)), var(--background-color));
            color: contrast-color(color-mix(in oklch, var(--color) calc(var(--level-adjustment) + var(--header-adjustment)), var(--background-color)));
            border: none;
            border-radius: var(--border-radius) var(--border-radius) 0 0;
        }

        div#footer {
            background-color: color-mix(in oklch, var(--color) calc(var(--level-adjustment) + var(--footer-adjustment)), var(--background-color));
            color: contrast-color(color-mix(in oklch, var(--color) calc(var(--level-adjustment) + var(--footer-adjustment)), var(--background-color)));
            border: none;
            border-radius: 0 0 var(--border-radius) var(--border-radius);
        }

        div#body.has-header {
            border-top: 1px solid;
            border-color: var(--border-color);
        }
        div#body.has-footer {
            border-bottom: 1px solid;
            border-color: var(--border-color);
        }

    `
    /**
     * The attribute `level` represents the panel's hierarchy level on the page.  The base level `0` (default) is
     * the bottom-most level.
     *
     * CSS calculations for text, background and border colors are used to give each level a slightly adjusted appearance, giving a
     * visual hierarchy when panels are nested.
     */
    @property({type: Number}) level: 0 | 1 | 2 | 3 | 4 | 5 | 6 = 0;

    @queryAssignedNodes({slot: 'header', flatten: true}) headerNodes!: Array<Node>;
    @queryAssignedNodes({slot: 'footer', flatten: true}) footerNodes!: Array<Node>;

    render() {
        return html`
            <div part="header" id="header">
                <slot name="header" @slotchange=${() => this.requestUpdate()}></slot>
            </div>
            <div part="body" id="body" class=${classMap({
                'has-header': this.headerNodes.length > 0,
                'has-footer': this.footerNodes.length > 0
            })}>
                <slot></slot>
            </div>
            <div part="footer" id="footer">
                <slot name="footer" @slotchange=${() => this.requestUpdate()}></slot>
            </div>
        `
    }
}


declare global {
    // noinspection JSUnusedGlobalSymbols
    interface HTMLElementTagNameMap {
        'vx-panel': VxPanel;
    }
}
