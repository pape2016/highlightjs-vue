# Highlight.js Vue.js Custom Language Definition

A custom syntax highlighter for Vue Single File Components(SFC) designed to work with [Highlight.js](https://highlightjs.org/).

This definition solves the common conflict where Vue shorthand syntax(like `@click` or `:value`) breaks the underlying XML/HTML highlighting. it supports:
- Vue directives (`v-model`, `v-if`)
- Shorthand syntax (`@click`, `:value`) without breaking XML tag highlighting
- interpolation blocks (`{{ }}`) with embedded JavaScript highlighting

## installation

you can modify the file code-highlight.css to customize the color.

### 1. Clone or Download
Clone this repository or download the `vue.js` file directly.

```bash
git clone https://github.com/pape2016/highlightjs-sfc-vue.git
```

### 2 Register with Highlight.js

```javascript
import hljs from 'highlight.js';
import vue from 'highlightjs/languages/vue'
import 'code-highlight.css'

hljs.registerLanguage('vue', vue);
```

##How it Works

This definition uses a clever regex strategy:

* **XML BASE:** It extends the XML language to ensure standard HTML tags are always highlighted correctly.
* **Non-Destructive Matching:** The regex for shorthands(@, :) avoids matching leading whitespace, preventing the parser from exiting the XML "attribute" state.
* **Negative Lookbehind:** Uses (?<!\bv-) to ensure v-model:value is treated as a directive, while standalone :value is treated as a shorthand.

## License

MIT
