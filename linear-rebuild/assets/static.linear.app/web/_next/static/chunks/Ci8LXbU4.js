import{o as e}from"./DtTBBxMa.js";import{a as t,i as n}from"./B9YF92qH.js";import{t as r}from"./gONpwKHj.js";import{hi as i}from"./Dg4GHkln.js";import{t as a}from"./KM6kxeLE.js";import{t as o}from"./D2si-L38.js";function s(){return n`
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  `}function c(e){return n`
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: ${e};
    overflow: hidden;
    overflow-wrap: anywhere;
  `}function l(){return n`
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
    background-clip: text;
    -webkit-background-clip: text;
    text-fill-color: transparent;
    -webkit-text-fill-color: transparent;
    color: unset;
  `}function u(){return n`
    appearance: none;
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    font: inherit;
    color: inherit;
    -webkit-tap-highlight-color: transparent;
  `}var d=e(i(),1),f=()=>{let[e,t]=d.useState({width:void 0,height:void 0});return d.useEffect(()=>{function e(){t({width:window.innerWidth,height:window.innerHeight})}return e(),window.addEventListener(`resize`,e),window.addEventListener(`orientationchange`,e),()=>{window.removeEventListener(`resize`,e),window.removeEventListener(`orientationchange`,e)}},[]),e},p={mobile:640,tablet:768,laptop:1024,desktop:1280,wide:1536},m={mobile:`(max-width: ${p.mobile}px)`,tablet:`(max-width: ${p.tablet}px)`,laptop:`(max-width: ${p.laptop}px)`,desktop:`(max-width: ${p.desktop}px)`,wide:`(max-width: ${p.wide}px)`,all:`(min-width: 0px)`},h={mobile:`@media `+m.mobile,tablet:`@media `+m.tablet,laptop:`@media `+m.laptop,desktop:`@media `+m.desktop,wide:`@media `+m.wide,all:`@media `+m.all},g=()=>{let e=f();if(e.width!==void 0)return e.width<p.mobile?`mobile`:e.width<p.tablet?`tablet`:e.width<p.laptop?`laptop`:e.width<p.desktop?`desktop`:`wide`},_=e=>{switch(e){case`annotation`:return n`
        font-size: 11px;
        line-height: 14px;
        letter-spacing: 0;
      `;case`tiny`:return n`
        font-size: var(--text-tiny-size);
        line-height: var(--text-tiny-line-height);
        letter-spacing: var(--text-tiny-letter-spacing);
      `;case`micro`:return n`
        font-size: var(--text-micro-size);
        line-height: var(--text-micro-line-height);
        letter-spacing: var(--text-micro-letter-spacing);
      `;case`mini`:return n`
        font-size: var(--text-mini-size);
        line-height: var(--text-mini-line-height);
        letter-spacing: var(--text-mini-letter-spacing);
      `;case`small`:return n`
        font-size: var(--text-small-size);
        line-height: var(--text-small-line-height);
        letter-spacing: var(--text-small-letter-spacing);
      `;case`regular`:return n`
        font-size: var(--text-regular-size);
        line-height: var(--text-regular-line-height);
        letter-spacing: var(--text-regular-letter-spacing);
      `;case`large`:return n`
        font-size: var(--text-large-size);
        line-height: var(--text-large-line-height);
        letter-spacing: var(--text-large-letter-spacing);
      `;case`title-1`:return n`
        font-size: var(--title-1-size);
        line-height: var(--title-1-line-height);
        letter-spacing: var(--title-1-letter-spacing);
      `;case`title-2`:return n`
        font-size: var(--title-2-size);
        line-height: var(--title-2-line-height);
        letter-spacing: var(--title-2-letter-spacing);
      `;case`title-3`:return n`
        font-size: var(--title-3-size);
        line-height: var(--title-3-line-height);
        letter-spacing: var(--title-3-letter-spacing);
      `;case`title-4`:return n`
        font-size: var(--title-4-size);
        line-height: var(--title-4-line-height);
        letter-spacing: var(--title-4-letter-spacing);
      `;case`title-5`:return n`
        font-size: var(--title-5-size);
        line-height: var(--title-5-line-height);
        letter-spacing: var(--title-5-letter-spacing);
      `;case`title-6`:return n`
        font-size: var(--title-6-size);
        line-height: var(--title-6-line-height);
        letter-spacing: var(--title-6-letter-spacing);
      `;case`title-7`:return n`
        font-size: var(--title-7-size);
        line-height: var(--title-7-line-height);
        letter-spacing: var(--title-7-letter-spacing);
      `;case`title-8`:return n`
        font-size: var(--title-8-size);
        line-height: var(--title-8-line-height);
        letter-spacing: var(--title-8-letter-spacing);
      `;case`title-9`:return n`
        font-size: var(--title-9-size);
        line-height: var(--title-9-line-height);
        letter-spacing: var(--title-9-letter-spacing);
      `;default:throw new r(e)}},v={primary:`var(--color-text-primary)`,secondary:`var(--color-text-secondary)`,tertiary:`var(--color-text-tertiary)`,quaternary:`var(--color-text-quaternary)`},y=e=>n`
  ${()=>{if(typeof e.size==`string`)return _(e.size);if(e.size)return n`
        ${_(e.size.initial)}

        ${e.size.wide&&n`
            ${h.wide} {
              ${_(e.size.wide)}
            }
          `}

        ${e.size.desktop&&n`
            ${h.desktop} {
              ${_(e.size.desktop)}
            }
          `}

        ${e.size.laptop&&n`
            ${h.laptop} {
              ${_(e.size.laptop)}
            }
          `}

        ${e.size.tablet&&n`
            ${h.tablet} {
              ${_(e.size.tablet)}
            }
          `}

        ${e.size.mobile&&n`
            ${h.mobile} {
              ${_(e.size.mobile)}
            }
          `}
      `}};

  color: ${e.color?v[e.color]??e.color:void 0};
  margin: ${e.margin};
  ${e.wrap===`none`&&n`
      white-space: nowrap;
    `}
  ${e.wrap===`wrap`&&n`
      white-space: normal;
    `}
  ${e.wrap===`balance`&&n`
      text-wrap: balance;
    `}
  ${e.wrap===`pretty`&&n`
      text-wrap: pretty;
    `}
  ${e.wrap===`character`&&n`
      overflow-wrap: anywhere;
    `}
  ${e.wrap===`word`&&n`
      overflow-wrap: break-word;
    `}
  ${e.align===`justify`&&n`
      hyphens: auto;
    `}
  ${e.transform&&n`
      text-transform: ${e.transform};
    `}
  ${e.select===`none`&&n`
      user-select: none;
    `}

  ${e.tabularNums&&n`
      font-variant-numeric: tabular-nums;
      ${e.font!==`serif-display`&&n`
          &:where(:not(.${o.mono})) {
            font-feature-settings: var(--font-settings), "ss01";
          }
        `}
    `}

  ${e.font===`mono`&&n`
      font-variation-settings: normal;
      letter-spacing: normal;
    `}
  ${e.font===`serif-display`&&e.as!==`code`&&n`
      font-family: var(--font-serif-display);
      font-feature-settings: normal;
      font-variation-settings: normal;
    `}

  ${e.truncate&&(typeof e.truncate==`boolean`?s():c(e.truncate))}

  ${e.gradient&&n`
      background: ${e.gradient};
      ${l()};

      /* Text with gradient text and short line-height will cut off descenders */
      /* Ensure they are visible by adding padding-bottom */
      padding-bottom: 0.13em;

      &::selection,
      & *::selection {
        background: var(--color-selection-dim);
      }
    `}

  ${()=>{if(typeof e.align==`string`)return n`
        text-align: ${e.align};
      `;if(e.align)return n`
        text-align: ${e.align.initial};

        ${e.align.wide&&n`
            ${h.wide} {
              text-align: ${e.align.wide};
            }
          `}

        ${e.align.desktop&&n`
            ${h.desktop} {
              text-align: ${e.align.desktop};
            }
          `}

        ${e.align.laptop&&n`
            ${h.laptop} {
              text-align: ${e.align.laptop};
            }
          `}

        ${e.align.tablet&&n`
            ${h.tablet} {
              text-align: ${e.align.tablet};
            }
          `}

        ${e.align.mobile&&n`
            ${h.mobile} {
              text-align: ${e.align.mobile};
            }
          `}
      `}}

  /* Raw values should override type/kind presets */

  ${e.fontSize&&n`
      font-size: ${a(e.fontSize)};
    `}

  ${e.lineHeight&&n`
      line-height: ${e.lineHeight};
    `}

  ${e.letterSpacing&&n`
      letter-spacing: ${e.letterSpacing};
    `}

  ${e.weight&&n`
      font-weight: ${e.weight===`light`?`var(--font-weight-light)`:e.weight===`normal`?`var(--font-weight-normal)`:e.weight===`medium`?`var(--font-weight-medium)`:e.weight===`semibold`?`var(--font-weight-semibold)`:e.weight===`bold`?`var(--font-weight-bold)`:`var(--font-weight-normal)`};
    `}

  ${e.fontWeight&&n`
      font-weight: ${e.fontWeight};
    `}

  u& {
    text-decoration: underline;
    text-decoration-style: solid;
    text-decoration-thickness: 1.5px;
    text-decoration-color: var(--color-text-quaternary);
    text-underline-offset: 2.5px;
  }

  sup& {
    position: relative;
    vertical-align: initial;
    top: -0.5em;
    font-size: 0.6em;
  }

  code& {
    font-size: 0.9em;
    background: none;
    padding: 0;
  }

  label& {
    user-select: none;
  }
`,b=new Set([`kind`,`color`,`weight`,`fontWeight`,`fontSize`,`lineHeight`,`letterSpacing`,`transform`,`align`,`truncate`,`gradient`,`tabularNums`,`margin`,`theme`,`wrap`,`select`,`font`]),x=t.span.withConfig({shouldForwardProp:e=>!b.has(e)}).attrs(e=>({className:e.font===`mono`||e.as===`code`?o.mono:void 0}))`
  ${y}
`;export{f as a,g as i,m as n,u as o,h as r,l as s,x as t};