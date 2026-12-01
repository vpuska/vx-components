import {LitElement, html, nothing, type TemplateResult, css,} from 'lit'
import {customElement} from "lit/decorators.js";
import "../../components/vx-panel/vx-panel.ts";

@customElement('t-panels')
export class TestPanels extends LitElement {

    static styles = css`
        h3 {
            margin: 0;
        }
        vx-panel {
            --header-adjustment: 25%;
            --footer-adjustment: 5%;
            --border-radius: 0.5em;
        }
        vx-panel[level="3"],
        vx-panel[level="4"] {
            --background-color: light-dark(blue, green);
        }
    `

    renderPanel(level: number) : TemplateResult | typeof nothing {
        if (level > 6)
            return nothing;
        return html`
            <vx-panel level=${level}>
                <h3 slot="header">
                    Level ${level}
                </h3>
                <p>
                    This is the test panel level ${level}.  
                    The header color is adjusted by 25%; the footer by 5%.  
                    Levels 3 and 4 have had their background color changed using the <code>--background-color</code>
                    CSS variable.  The colors still honor the level sequence.
                    The original color is restored for level 5 and 6.
                </p>
                ${this.renderPanel(level + 1)}
                <span slot="footer">
                    This is the footing for level ${level}
                </span>
            </vx-panel>
        `
    }

    render() {
        return html`
            ${this.renderPanel(0)}
        `
    }
}


