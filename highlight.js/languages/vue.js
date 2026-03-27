/*
Language: Vue.js
Requires: xml.js, javascript.js, typescript.js, css.js, stylus.js, scss.js
Author: Sara Lissette Luis Ibáñez <lissette.ibnz@gmail.com>
Modified by: Pan Pen(pape2016<pape2006@qq.com>)
Description: Single-File Components of Vue.js Framework
*/

function hljsDefineVue(hljs) {
  const VUE_TEMPLATE = {
    className: 'template',
    begin: /^(\s*)(<template[^>]*>)/gm,
    end: /^(\s*)(<\/template>)/gm,
    subLanguage: "xml",
    excludeBegin: true,
    excludeEnd: true,
     contains: [
      // 1. 匹配Vue指令 (v-model, v-if, v-for等)。只匹配指令名本身。
      {
        className: 'vue-directive',
        begin: /v-[\w:-]+/, 
        relevance: 0
      },
      // 2. 匹配事件简写 (@click) 和属性绑定简写 (:src)。
      // 同样，只匹配`@xxx`或`:xxx`部分。
      {
        className: 'vue-shorthand',
        variants: [
          { begin: /@[\w-]+/ },
          { begin: /(?<!\bv-):[\w-]+/ }, 
        ],
        relevance: 0
      },
      // 3. 匹配插值表达式 {{ expression }}
      {
        className: 'vue-interpolation',
        begin: /\{\{/,
        end: /\}\}/,
        subLanguage: 'javascript'
      }
    ]
  };
  const VUE_SCRIPT = {
    begin: /^(\s*)(<script[^>]*>)/gm,
    end: /^(\s*)(<\/script>)/gm,
    subLanguage: 'javascript',
    excludeBegin: true,
    excludeEnd: true
  };

  const VUE_STYLE = {
    begin: /^(\s*)(<style[^>]*>)/gm,
    end: /^(\s*)(<\/style>)/gm,
    subLanguage: 'css',
    excludeBegin: true,
    excludeEnd: true
  };

  return {
    name: 'Vue',
    subLanguage: 'xml',
    contains: [
      VUE_TEMPLATE,
      VUE_SCRIPT,
      VUE_STYLE
    ]
  };
}

export default hljsDefineVue;