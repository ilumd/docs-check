import { createRequire as __ilumdCreateRequire } from "node:module"; const require = __ilumdCreateRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all2) => {
  for (var name in all2)
    __defProp(target, name, { get: all2[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

var require_identity = __commonJS({
  "node_modules/yaml/dist/nodes/identity.js"(exports) {
    "use strict";
    var ALIAS = Symbol.for("yaml.alias");
    var DOC = Symbol.for("yaml.document");
    var MAP = Symbol.for("yaml.map");
    var PAIR = Symbol.for("yaml.pair");
    var SCALAR = Symbol.for("yaml.scalar");
    var SEQ = Symbol.for("yaml.seq");
    var NODE_TYPE = Symbol.for("yaml.node.type");
    var isAlias = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === ALIAS;
    var isDocument = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === DOC;
    var isMap = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === MAP;
    var isPair = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === PAIR;
    var isScalar = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === SCALAR;
    var isSeq = (node2) => !!node2 && typeof node2 === "object" && node2[NODE_TYPE] === SEQ;
    function isCollection(node2) {
      if (node2 && typeof node2 === "object")
        switch (node2[NODE_TYPE]) {
          case MAP:
          case SEQ:
            return true;
        }
      return false;
    }
    function isNode(node2) {
      if (node2 && typeof node2 === "object")
        switch (node2[NODE_TYPE]) {
          case ALIAS:
          case MAP:
          case SCALAR:
          case SEQ:
            return true;
        }
      return false;
    }
    var hasAnchor = (node2) => (isScalar(node2) || isCollection(node2)) && !!node2.anchor;
    exports.ALIAS = ALIAS;
    exports.DOC = DOC;
    exports.MAP = MAP;
    exports.NODE_TYPE = NODE_TYPE;
    exports.PAIR = PAIR;
    exports.SCALAR = SCALAR;
    exports.SEQ = SEQ;
    exports.hasAnchor = hasAnchor;
    exports.isAlias = isAlias;
    exports.isCollection = isCollection;
    exports.isDocument = isDocument;
    exports.isMap = isMap;
    exports.isNode = isNode;
    exports.isPair = isPair;
    exports.isScalar = isScalar;
    exports.isSeq = isSeq;
  }
});

var require_visit = __commonJS({
  "node_modules/yaml/dist/visit.js"(exports) {
    "use strict";
    var identity = require_identity();
    var BREAK = Symbol("break visit");
    var SKIP2 = Symbol("skip children");
    var REMOVE = Symbol("remove node");
    function visit2(node2, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node2)) {
        const cd = visit_(null, node2.contents, visitor_, Object.freeze([node2]));
        if (cd === REMOVE)
          node2.contents = null;
      } else
        visit_(null, node2, visitor_, Object.freeze([]));
    }
    visit2.BREAK = BREAK;
    visit2.SKIP = SKIP2;
    visit2.REMOVE = REMOVE;
    function visit_(key, node2, visitor, path2) {
      const ctrl = callVisitor(key, node2, visitor, path2);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path2, ctrl);
        return visit_(key, ctrl, visitor, path2);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node2)) {
          path2 = Object.freeze(path2.concat(node2));
          for (let i = 0; i < node2.items.length; ++i) {
            const ci = visit_(i, node2.items[i], visitor, path2);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node2.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node2)) {
          path2 = Object.freeze(path2.concat(node2));
          const ck = visit_("key", node2.key, visitor, path2);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node2.key = null;
          const cv = visit_("value", node2.value, visitor, path2);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node2.value = null;
        }
      }
      return ctrl;
    }
    async function visitAsync(node2, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node2)) {
        const cd = await visitAsync_(null, node2.contents, visitor_, Object.freeze([node2]));
        if (cd === REMOVE)
          node2.contents = null;
      } else
        await visitAsync_(null, node2, visitor_, Object.freeze([]));
    }
    visitAsync.BREAK = BREAK;
    visitAsync.SKIP = SKIP2;
    visitAsync.REMOVE = REMOVE;
    async function visitAsync_(key, node2, visitor, path2) {
      const ctrl = await callVisitor(key, node2, visitor, path2);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path2, ctrl);
        return visitAsync_(key, ctrl, visitor, path2);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node2)) {
          path2 = Object.freeze(path2.concat(node2));
          for (let i = 0; i < node2.items.length; ++i) {
            const ci = await visitAsync_(i, node2.items[i], visitor, path2);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node2.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node2)) {
          path2 = Object.freeze(path2.concat(node2));
          const ck = await visitAsync_("key", node2.key, visitor, path2);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node2.key = null;
          const cv = await visitAsync_("value", node2.value, visitor, path2);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node2.value = null;
        }
      }
      return ctrl;
    }
    function initVisitor(visitor) {
      if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
        return Object.assign({
          Alias: visitor.Node,
          Map: visitor.Node,
          Scalar: visitor.Node,
          Seq: visitor.Node
        }, visitor.Value && {
          Map: visitor.Value,
          Scalar: visitor.Value,
          Seq: visitor.Value
        }, visitor.Collection && {
          Map: visitor.Collection,
          Seq: visitor.Collection
        }, visitor);
      }
      return visitor;
    }
    function callVisitor(key, node2, visitor, path2) {
      if (typeof visitor === "function")
        return visitor(key, node2, path2);
      if (identity.isMap(node2))
        return visitor.Map?.(key, node2, path2);
      if (identity.isSeq(node2))
        return visitor.Seq?.(key, node2, path2);
      if (identity.isPair(node2))
        return visitor.Pair?.(key, node2, path2);
      if (identity.isScalar(node2))
        return visitor.Scalar?.(key, node2, path2);
      if (identity.isAlias(node2))
        return visitor.Alias?.(key, node2, path2);
      return void 0;
    }
    function replaceNode(key, path2, node2) {
      const parent = path2[path2.length - 1];
      if (identity.isCollection(parent)) {
        parent.items[key] = node2;
      } else if (identity.isPair(parent)) {
        if (key === "key")
          parent.key = node2;
        else
          parent.value = node2;
      } else if (identity.isDocument(parent)) {
        parent.contents = node2;
      } else {
        const pt = identity.isAlias(parent) ? "alias" : "scalar";
        throw new Error(`Cannot replace node with ${pt} parent`);
      }
    }
    exports.visit = visit2;
    exports.visitAsync = visitAsync;
  }
});

var require_directives = __commonJS({
  "node_modules/yaml/dist/doc/directives.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit2 = require_visit();
    var escapeChars = {
      "!": "%21",
      ",": "%2C",
      "[": "%5B",
      "]": "%5D",
      "{": "%7B",
      "}": "%7D"
    };
    var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
    var Directives = class _Directives {
      constructor(yaml, tags) {
        this.docStart = null;
        this.docEnd = false;
        this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
        this.tags = Object.assign({}, _Directives.defaultTags, tags);
      }
      clone() {
        const copy = new _Directives(this.yaml, this.tags);
        copy.docStart = this.docStart;
        return copy;
      }
      atDocument() {
        const res = new _Directives(this.yaml, this.tags);
        switch (this.yaml.version) {
          case "1.1":
            this.atNextDocument = true;
            break;
          case "1.2":
            this.atNextDocument = false;
            this.yaml = {
              explicit: _Directives.defaultYaml.explicit,
              version: "1.2"
            };
            this.tags = Object.assign({}, _Directives.defaultTags);
            break;
        }
        return res;
      }
      add(line, onError) {
        if (this.atNextDocument) {
          this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
          this.tags = Object.assign({}, _Directives.defaultTags);
          this.atNextDocument = false;
        }
        const parts = line.trim().split(/[ \t]+/);
        const name = parts.shift();
        switch (name) {
          case "%TAG": {
            if (parts.length !== 2) {
              onError(0, "%TAG directive should contain exactly two parts");
              if (parts.length < 2)
                return false;
            }
            const [handle2, prefix] = parts;
            this.tags[handle2] = prefix;
            return true;
          }
          case "%YAML": {
            this.yaml.explicit = true;
            if (parts.length !== 1) {
              onError(0, "%YAML directive should contain exactly one part");
              return false;
            }
            const [version] = parts;
            if (version === "1.1" || version === "1.2") {
              this.yaml.version = version;
              return true;
            } else {
              const isValid = /^\d+\.\d+$/.test(version);
              onError(6, `Unsupported YAML version ${version}`, isValid);
              return false;
            }
          }
          default:
            onError(0, `Unknown directive ${name}`, true);
            return false;
        }
      }
      tagName(source, onError) {
        if (source === "!")
          return "!";
        if (source[0] !== "!") {
          onError(`Not a valid tag: ${source}`);
          return null;
        }
        if (source[1] === "<") {
          const verbatim = source.slice(2, -1);
          if (verbatim === "!" || verbatim === "!!") {
            onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
            return null;
          }
          if (source[source.length - 1] !== ">")
            onError("Verbatim tags must end with a >");
          return verbatim;
        }
        const [, handle2, suffix] = source.match(/^(.*!)([^!]*)$/s);
        if (!suffix)
          onError(`The ${source} tag has no suffix`);
        const prefix = this.tags[handle2];
        if (prefix) {
          try {
            return prefix + decodeURIComponent(suffix);
          } catch (error) {
            onError(String(error));
            return null;
          }
        }
        if (handle2 === "!")
          return source;
        onError(`Could not resolve tag: ${source}`);
        return null;
      }
      tagString(tag) {
        for (const [handle2, prefix] of Object.entries(this.tags)) {
          if (tag.startsWith(prefix))
            return handle2 + escapeTagName(tag.substring(prefix.length));
        }
        return tag[0] === "!" ? tag : `!<${tag}>`;
      }
      toString(doc) {
        const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
        const tagEntries = Object.entries(this.tags);
        let tagNames;
        if (doc && tagEntries.length > 0 && identity.isNode(doc.contents)) {
          const tags = {};
          visit2.visit(doc.contents, (_key, node2) => {
            if (identity.isNode(node2) && node2.tag)
              tags[node2.tag] = true;
          });
          tagNames = Object.keys(tags);
        } else
          tagNames = [];
        for (const [handle2, prefix] of tagEntries) {
          if (handle2 === "!!" && prefix === "tag:yaml.org,2002:")
            continue;
          if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
            lines.push(`%TAG ${handle2} ${prefix}`);
        }
        return lines.join("\n");
      }
    };
    Directives.defaultYaml = { explicit: false, version: "1.2" };
    Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
    exports.Directives = Directives;
  }
});

var require_anchors = __commonJS({
  "node_modules/yaml/dist/doc/anchors.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit2 = require_visit();
    function anchorIsValid(anchor) {
      if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
        const sa = JSON.stringify(anchor);
        const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
        throw new Error(msg);
      }
      return true;
    }
    function anchorNames(root2) {
      const anchors = new Set();
      visit2.visit(root2, {
        Value(_key, node2) {
          if (node2.anchor)
            anchors.add(node2.anchor);
        }
      });
      return anchors;
    }
    function findNewAnchor(prefix, exclude) {
      for (let i = 1; true; ++i) {
        const name = `${prefix}${i}`;
        if (!exclude.has(name))
          return name;
      }
    }
    function createNodeAnchors(doc, prefix) {
      const aliasObjects = [];
      const sourceObjects = new Map();
      let prevAnchors = null;
      return {
        onAnchor: (source) => {
          aliasObjects.push(source);
          prevAnchors ?? (prevAnchors = anchorNames(doc));
          const anchor = findNewAnchor(prefix, prevAnchors);
          prevAnchors.add(anchor);
          return anchor;
        },
        setAnchors: () => {
          for (const source of aliasObjects) {
            const ref = sourceObjects.get(source);
            if (typeof ref === "object" && ref.anchor && (identity.isScalar(ref.node) || identity.isCollection(ref.node))) {
              ref.node.anchor = ref.anchor;
            } else {
              const error = new Error("Failed to resolve repeated object (this should not happen)");
              error.source = source;
              throw error;
            }
          }
        },
        sourceObjects
      };
    }
    exports.anchorIsValid = anchorIsValid;
    exports.anchorNames = anchorNames;
    exports.createNodeAnchors = createNodeAnchors;
    exports.findNewAnchor = findNewAnchor;
  }
});

var require_applyReviver = __commonJS({
  "node_modules/yaml/dist/doc/applyReviver.js"(exports) {
    "use strict";
    function applyReviver(reviver, obj2, key, val) {
      if (val && typeof val === "object") {
        if (Array.isArray(val)) {
          for (let i = 0, len = val.length; i < len; ++i) {
            const v0 = val[i];
            const v1 = applyReviver(reviver, val, String(i), v0);
            if (v1 === void 0)
              delete val[i];
            else if (v1 !== v0)
              val[i] = v1;
          }
        } else if (val instanceof Map) {
          for (const k of Array.from(val.keys())) {
            const v0 = val.get(k);
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              val.delete(k);
            else if (v1 !== v0)
              val.set(k, v1);
          }
        } else if (val instanceof Set) {
          for (const v0 of Array.from(val)) {
            const v1 = applyReviver(reviver, val, v0, v0);
            if (v1 === void 0)
              val.delete(v0);
            else if (v1 !== v0) {
              val.delete(v0);
              val.add(v1);
            }
          }
        } else {
          for (const [k, v0] of Object.entries(val)) {
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              delete val[k];
            else if (v1 !== v0)
              val[k] = v1;
          }
        }
      }
      return reviver.call(obj2, key, val);
    }
    exports.applyReviver = applyReviver;
  }
});

var require_toJS = __commonJS({
  "node_modules/yaml/dist/nodes/toJS.js"(exports) {
    "use strict";
    var identity = require_identity();
    function toJS(value, arg, ctx) {
      if (Array.isArray(value))
        return value.map((v, i) => toJS(v, String(i), ctx));
      if (value && typeof value.toJSON === "function") {
        if (!ctx || !identity.hasAnchor(value))
          return value.toJSON(arg, ctx);
        const data = { aliasCount: 0, count: 1, res: void 0 };
        ctx.anchors.set(value, data);
        ctx.onCreate = (res2) => {
          data.res = res2;
          delete ctx.onCreate;
        };
        const res = value.toJSON(arg, ctx);
        if (ctx.onCreate)
          ctx.onCreate(res);
        return res;
      }
      if (typeof value === "bigint" && !ctx?.keep)
        return Number(value);
      return value;
    }
    exports.toJS = toJS;
  }
});

var require_Node = __commonJS({
  "node_modules/yaml/dist/nodes/Node.js"(exports) {
    "use strict";
    var applyReviver = require_applyReviver();
    var identity = require_identity();
    var toJS = require_toJS();
    var NodeBase = class {
      constructor(type) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: type });
      }
      clone() {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        if (!identity.isDocument(doc))
          throw new TypeError("A document argument is required");
        const ctx = {
          anchors: new Map(),
          doc,
          keep: true,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this, "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
    };
    exports.NodeBase = NodeBase;
  }
});

var require_Alias = __commonJS({
  "node_modules/yaml/dist/nodes/Alias.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var visit2 = require_visit();
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var Alias = class extends Node.NodeBase {
      constructor(source) {
        super(identity.ALIAS);
        this.source = source;
        Object.defineProperty(this, "tag", {
          set() {
            throw new Error("Alias nodes cannot have tags");
          }
        });
      }
      resolve(doc, ctx) {
        if (ctx?.maxAliasCount === 0)
          throw new ReferenceError("Alias resolution is disabled");
        let nodes;
        if (ctx?.aliasResolveCache) {
          nodes = ctx.aliasResolveCache;
        } else {
          nodes = [];
          visit2.visit(doc, {
            Node: (_key, node2) => {
              if (identity.isAlias(node2) || identity.hasAnchor(node2))
                nodes.push(node2);
            }
          });
          if (ctx)
            ctx.aliasResolveCache = nodes;
        }
        let found = void 0;
        for (const node2 of nodes) {
          if (node2 === this)
            break;
          if (node2.anchor === this.source)
            found = node2;
        }
        if (found && ctx) {
          const { anchors: anchors2, doc: doc2, maxAliasCount } = ctx;
          let data = anchors2.get(found);
          if (!data) {
            toJS.toJS(found, null, ctx);
            data = anchors2.get(found);
          }
          if (data?.res === void 0) {
            const msg = "This should not happen: Alias anchor was not resolved?";
            throw new ReferenceError(msg);
          }
          if (maxAliasCount >= 0) {
            data.count += 1;
            if (data.aliasCount === 0)
              data.aliasCount = getAliasCount(doc2, found, anchors2);
            if (data.count * data.aliasCount > maxAliasCount) {
              const msg = "Excessive alias count indicates a resource exhaustion attack";
              throw new ReferenceError(msg);
            }
          }
        }
        return found;
      }
      toJSON(_arg, ctx) {
        if (!ctx)
          return { source: this.source };
        const source = this.resolve(ctx.doc, ctx);
        if (!source) {
          const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new ReferenceError(msg);
        }
        return ctx.anchors.get(source).res;
      }
      toString(ctx, _onComment, _onChompKeep) {
        const src = `*${this.source}`;
        if (ctx) {
          anchors.anchorIsValid(this.source);
          if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
            const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new Error(msg);
          }
          if (ctx.implicitKey)
            return `${src} `;
        }
        return src;
      }
    };
    function getAliasCount(doc, node2, anchors2) {
      if (identity.isAlias(node2)) {
        const source = node2.resolve(doc);
        const anchor = anchors2 && source && anchors2.get(source);
        return anchor ? anchor.count * anchor.aliasCount : 0;
      } else if (identity.isCollection(node2)) {
        let count = 0;
        for (const item of node2.items) {
          const c = getAliasCount(doc, item, anchors2);
          if (c > count)
            count = c;
        }
        return count;
      } else if (identity.isPair(node2)) {
        const kc = getAliasCount(doc, node2.key, anchors2);
        const vc = getAliasCount(doc, node2.value, anchors2);
        return Math.max(kc, vc);
      }
      return 1;
    }
    exports.Alias = Alias;
  }
});

var require_Scalar = __commonJS({
  "node_modules/yaml/dist/nodes/Scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
    var Scalar = class extends Node.NodeBase {
      constructor(value) {
        super(identity.SCALAR);
        this.value = value;
      }
      toJSON(arg, ctx) {
        return ctx?.keep ? this.value : toJS.toJS(this.value, arg, ctx);
      }
      toString() {
        return String(this.value);
      }
    };
    Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
    Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
    Scalar.PLAIN = "PLAIN";
    Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
    Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";
    exports.Scalar = Scalar;
    exports.isScalarValue = isScalarValue;
  }
});

var require_createNode = __commonJS({
  "node_modules/yaml/dist/doc/createNode.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var defaultTagPrefix = "tag:yaml.org,2002:";
    function findTagObject(value, tagName, tags) {
      if (tagName) {
        const match = tags.filter((t) => t.tag === tagName);
        const tagObj = match.find((t) => !t.format) ?? match[0];
        if (!tagObj)
          throw new Error(`Tag ${tagName} not found`);
        return tagObj;
      }
      return tags.find((t) => t.identify?.(value) && !t.format);
    }
    function createNode(value, tagName, ctx) {
      if (identity.isDocument(value))
        value = value.contents;
      if (identity.isNode(value))
        return value;
      if (identity.isPair(value)) {
        const map3 = ctx.schema[identity.MAP].createNode?.(ctx.schema, null, ctx);
        map3.items.push(value);
        return map3;
      }
      if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
        value = value.valueOf();
      }
      const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
      let ref = void 0;
      if (aliasDuplicateObjects && value && typeof value === "object") {
        ref = sourceObjects.get(value);
        if (ref) {
          ref.anchor ?? (ref.anchor = onAnchor(value));
          return new Alias.Alias(ref.anchor);
        } else {
          ref = { anchor: null, node: null };
          sourceObjects.set(value, ref);
        }
      }
      if (tagName?.startsWith("!!"))
        tagName = defaultTagPrefix + tagName.slice(2);
      let tagObj = findTagObject(value, tagName, schema.tags);
      if (!tagObj) {
        if (value && typeof value.toJSON === "function") {
          value = value.toJSON();
        }
        if (!value || typeof value !== "object") {
          const node3 = new Scalar.Scalar(value);
          if (ref)
            ref.node = node3;
          return node3;
        }
        tagObj = value instanceof Map ? schema[identity.MAP] : Symbol.iterator in Object(value) ? schema[identity.SEQ] : schema[identity.MAP];
      }
      if (onTagObj) {
        onTagObj(tagObj);
        delete ctx.onTagObj;
      }
      const node2 = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar.Scalar(value);
      if (tagName)
        node2.tag = tagName;
      else if (!tagObj.default)
        node2.tag = tagObj.tag;
      if (ref)
        ref.node = node2;
      return node2;
    }
    exports.createNode = createNode;
  }
});

var require_Collection = __commonJS({
  "node_modules/yaml/dist/nodes/Collection.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var identity = require_identity();
    var Node = require_Node();
    function collectionFromPath(schema, path2, value) {
      let v = value;
      for (let i = path2.length - 1; i >= 0; --i) {
        const k = path2[i];
        if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
          const a = [];
          a[k] = v;
          v = a;
        } else {
          v = new Map([[k, v]]);
        }
      }
      return createNode.createNode(v, void 0, {
        aliasDuplicateObjects: false,
        keepUndefined: false,
        onAnchor: () => {
          throw new Error("This should not happen, please report a bug.");
        },
        schema,
        sourceObjects: new Map()
      });
    }
    var isEmptyPath = (path2) => path2 == null || typeof path2 === "object" && !!path2[Symbol.iterator]().next().done;
    var Collection = class extends Node.NodeBase {
      constructor(type, schema) {
        super(type);
        Object.defineProperty(this, "schema", {
          value: schema,
          configurable: true,
          enumerable: false,
          writable: true
        });
      }
      clone(schema) {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (schema)
          copy.schema = schema;
        copy.items = copy.items.map((it) => identity.isNode(it) || identity.isPair(it) ? it.clone(schema) : it);
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      addIn(path2, value) {
        if (isEmptyPath(path2))
          this.add(value);
        else {
          const [key, ...rest] = path2;
          const node2 = this.get(key, true);
          if (identity.isCollection(node2))
            node2.addIn(rest, value);
          else if (node2 === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
      deleteIn(path2) {
        const [key, ...rest] = path2;
        if (rest.length === 0)
          return this.delete(key);
        const node2 = this.get(key, true);
        if (identity.isCollection(node2))
          return node2.deleteIn(rest);
        else
          throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
      }
      getIn(path2, keepScalar) {
        const [key, ...rest] = path2;
        const node2 = this.get(key, true);
        if (rest.length === 0)
          return !keepScalar && identity.isScalar(node2) ? node2.value : node2;
        else
          return identity.isCollection(node2) ? node2.getIn(rest, keepScalar) : void 0;
      }
      hasAllNullValues(allowScalar) {
        return this.items.every((node2) => {
          if (!identity.isPair(node2))
            return false;
          const n = node2.value;
          return n == null || allowScalar && identity.isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
        });
      }
      hasIn(path2) {
        const [key, ...rest] = path2;
        if (rest.length === 0)
          return this.has(key);
        const node2 = this.get(key, true);
        return identity.isCollection(node2) ? node2.hasIn(rest) : false;
      }
      setIn(path2, value) {
        const [key, ...rest] = path2;
        if (rest.length === 0) {
          this.set(key, value);
        } else {
          const node2 = this.get(key, true);
          if (identity.isCollection(node2))
            node2.setIn(rest, value);
          else if (node2 === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
    };
    exports.Collection = Collection;
    exports.collectionFromPath = collectionFromPath;
    exports.isEmptyPath = isEmptyPath;
  }
});

var require_stringifyComment = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyComment.js"(exports) {
    "use strict";
    var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
    function indentComment(comment2, indent2) {
      if (/^\n+$/.test(comment2))
        return comment2.substring(1);
      return indent2 ? comment2.replace(/^(?! *$)/gm, indent2) : comment2;
    }
    var lineComment = (str, indent2, comment2) => str.endsWith("\n") ? indentComment(comment2, indent2) : comment2.includes("\n") ? "\n" + indentComment(comment2, indent2) : (str.endsWith(" ") ? "" : " ") + comment2;
    exports.indentComment = indentComment;
    exports.lineComment = lineComment;
    exports.stringifyComment = stringifyComment;
  }
});

var require_foldFlowLines = __commonJS({
  "node_modules/yaml/dist/stringify/foldFlowLines.js"(exports) {
    "use strict";
    var FOLD_FLOW = "flow";
    var FOLD_BLOCK = "block";
    var FOLD_QUOTED = "quoted";
    function foldFlowLines(text6, indent2, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
      if (!lineWidth || lineWidth < 0)
        return text6;
      if (lineWidth < minContentWidth)
        minContentWidth = 0;
      const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent2.length);
      if (text6.length <= endStep)
        return text6;
      const folds = [];
      const escapedFolds = {};
      let end = lineWidth - indent2.length;
      if (typeof indentAtStart === "number") {
        if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
          folds.push(0);
        else
          end = lineWidth - indentAtStart;
      }
      let split = void 0;
      let prev = void 0;
      let overflow = false;
      let i = -1;
      let escStart = -1;
      let escEnd = -1;
      if (mode === FOLD_BLOCK) {
        i = consumeMoreIndentedLines(text6, i, indent2.length);
        if (i !== -1)
          end = i + endStep;
      }
      for (let ch; ch = text6[i += 1]; ) {
        if (mode === FOLD_QUOTED && ch === "\\") {
          escStart = i;
          switch (text6[i + 1]) {
            case "x":
              i += 3;
              break;
            case "u":
              i += 5;
              break;
            case "U":
              i += 9;
              break;
            default:
              i += 1;
          }
          escEnd = i;
        }
        if (ch === "\n") {
          if (mode === FOLD_BLOCK)
            i = consumeMoreIndentedLines(text6, i, indent2.length);
          end = i + indent2.length + endStep;
          split = void 0;
        } else {
          if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
            const next = text6[i + 1];
            if (next && next !== " " && next !== "\n" && next !== "	")
              split = i;
          }
          if (i >= end) {
            if (split) {
              folds.push(split);
              end = split + endStep;
              split = void 0;
            } else if (mode === FOLD_QUOTED) {
              while (prev === " " || prev === "	") {
                prev = ch;
                ch = text6[i += 1];
                overflow = true;
              }
              const j = i > escEnd + 1 ? i - 2 : escStart - 1;
              if (escapedFolds[j])
                return text6;
              folds.push(j);
              escapedFolds[j] = true;
              end = j + endStep;
              split = void 0;
            } else {
              overflow = true;
            }
          }
        }
        prev = ch;
      }
      if (overflow && onOverflow)
        onOverflow();
      if (folds.length === 0)
        return text6;
      if (onFold)
        onFold();
      let res = text6.slice(0, folds[0]);
      for (let i2 = 0; i2 < folds.length; ++i2) {
        const fold = folds[i2];
        const end2 = folds[i2 + 1] || text6.length;
        if (fold === 0)
          res = `
${indent2}${text6.slice(0, end2)}`;
        else {
          if (mode === FOLD_QUOTED && escapedFolds[fold])
            res += `${text6[fold]}\\`;
          res += `
${indent2}${text6.slice(fold + 1, end2)}`;
        }
      }
      return res;
    }
    function consumeMoreIndentedLines(text6, i, indent2) {
      let end = i;
      let start = i + 1;
      let ch = text6[start];
      while (ch === " " || ch === "	") {
        if (i < start + indent2) {
          ch = text6[++i];
        } else {
          do {
            ch = text6[++i];
          } while (ch && ch !== "\n");
          end = i;
          start = i + 1;
          ch = text6[start];
        }
      }
      return end;
    }
    exports.FOLD_BLOCK = FOLD_BLOCK;
    exports.FOLD_FLOW = FOLD_FLOW;
    exports.FOLD_QUOTED = FOLD_QUOTED;
    exports.foldFlowLines = foldFlowLines;
  }
});

var require_stringifyString = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyString.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var foldFlowLines = require_foldFlowLines();
    var getFoldOptions = (ctx, isBlock) => ({
      indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
      lineWidth: ctx.options.lineWidth,
      minContentWidth: ctx.options.minContentWidth
    });
    var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
    function lineLengthOverLimit(str, lineWidth, indentLength) {
      if (!lineWidth || lineWidth < 0)
        return false;
      const limit = lineWidth - indentLength;
      const strLen = str.length;
      if (strLen <= limit)
        return false;
      for (let i = 0, start = 0; i < strLen; ++i) {
        if (str[i] === "\n") {
          if (i - start > limit)
            return true;
          start = i + 1;
          if (strLen - start <= limit)
            return false;
        }
      }
      return true;
    }
    function doubleQuotedString(value, ctx) {
      const json = JSON.stringify(value);
      if (ctx.options.doubleQuotedAsJSON)
        return json;
      const { implicitKey } = ctx;
      const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
      const indent2 = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      let str = "";
      let start = 0;
      for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
        if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
          str += json.slice(start, i) + "\\ ";
          i += 1;
          start = i;
          ch = "\\";
        }
        if (ch === "\\")
          switch (json[i + 1]) {
            case "u":
              {
                str += json.slice(start, i);
                const code3 = json.substr(i + 2, 4);
                switch (code3) {
                  case "0000":
                    str += "\\0";
                    break;
                  case "0007":
                    str += "\\a";
                    break;
                  case "000b":
                    str += "\\v";
                    break;
                  case "001b":
                    str += "\\e";
                    break;
                  case "0085":
                    str += "\\N";
                    break;
                  case "00a0":
                    str += "\\_";
                    break;
                  case "2028":
                    str += "\\L";
                    break;
                  case "2029":
                    str += "\\P";
                    break;
                  default:
                    if (code3.substr(0, 2) === "00")
                      str += "\\x" + code3.substr(2);
                    else
                      str += json.substr(i, 6);
                }
                i += 5;
                start = i + 1;
              }
              break;
            case "n":
              if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
                i += 1;
              } else {
                str += json.slice(start, i) + "\n\n";
                while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
                  str += "\n";
                  i += 2;
                }
                str += indent2;
                if (json[i + 2] === " ")
                  str += "\\";
                i += 1;
                start = i + 1;
              }
              break;
            default:
              i += 1;
          }
      }
      str = start ? str + json.slice(start) : json;
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent2, foldFlowLines.FOLD_QUOTED, getFoldOptions(ctx, false));
    }
    function singleQuotedString(value, ctx) {
      if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
        return doubleQuotedString(value, ctx);
      const indent2 = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent2}`) + "'";
      return ctx.implicitKey ? res : foldFlowLines.foldFlowLines(res, indent2, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function quotedString(value, ctx) {
      const { singleQuote } = ctx.options;
      let qs;
      if (singleQuote === false)
        qs = doubleQuotedString;
      else {
        const hasDouble = value.includes('"');
        const hasSingle = value.includes("'");
        if (hasDouble && !hasSingle)
          qs = singleQuotedString;
        else if (hasSingle && !hasDouble)
          qs = doubleQuotedString;
        else
          qs = singleQuote ? singleQuotedString : doubleQuotedString;
      }
      return qs(value, ctx);
    }
    var blockEndNewlines;
    try {
      blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
    } catch {
      blockEndNewlines = /\n+(?!\n|$)/g;
    }
    function blockString({ comment: comment2, type, value }, ctx, onComment, onChompKeep) {
      const { blockQuote: blockQuote2, commentString, lineWidth } = ctx.options;
      if (!blockQuote2 || /\n[\t ]+$/.test(value)) {
        return quotedString(value, ctx);
      }
      const indent2 = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
      const literal = blockQuote2 === "literal" ? true : blockQuote2 === "folded" || type === Scalar.Scalar.BLOCK_FOLDED ? false : type === Scalar.Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent2.length);
      if (!value)
        return literal ? "|\n" : ">\n";
      let chomp;
      let endStart;
      for (endStart = value.length; endStart > 0; --endStart) {
        const ch = value[endStart - 1];
        if (ch !== "\n" && ch !== "	" && ch !== " ")
          break;
      }
      let end = value.substring(endStart);
      const endNlPos = end.indexOf("\n");
      if (endNlPos === -1) {
        chomp = "-";
      } else if (value === end || endNlPos !== end.length - 1) {
        chomp = "+";
        if (onChompKeep)
          onChompKeep();
      } else {
        chomp = "";
      }
      if (end) {
        value = value.slice(0, -end.length);
        if (end[end.length - 1] === "\n")
          end = end.slice(0, -1);
        end = end.replace(blockEndNewlines, `$&${indent2}`);
      }
      let startWithSpace = false;
      let startEnd;
      let startNlPos = -1;
      for (startEnd = 0; startEnd < value.length; ++startEnd) {
        const ch = value[startEnd];
        if (ch === " ")
          startWithSpace = true;
        else if (ch === "\n")
          startNlPos = startEnd;
        else
          break;
      }
      let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
      if (start) {
        value = value.substring(start.length);
        start = start.replace(/\n+/g, `$&${indent2}`);
      }
      const indentSize = indent2 ? "2" : "1";
      let header = (startWithSpace ? indentSize : "") + chomp;
      if (comment2) {
        header += " " + commentString(comment2.replace(/ ?[\r\n]+/g, " "));
        if (onComment)
          onComment();
      }
      if (!literal) {
        const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent2}`);
        let literalFallback = false;
        const foldOptions = getFoldOptions(ctx, true);
        if (blockQuote2 !== "folded" && type !== Scalar.Scalar.BLOCK_FOLDED) {
          foldOptions.onOverflow = () => {
            literalFallback = true;
          };
        }
        const body = foldFlowLines.foldFlowLines(`${start}${foldedValue}${end}`, indent2, foldFlowLines.FOLD_BLOCK, foldOptions);
        if (!literalFallback)
          return `>${header}
${indent2}${body}`;
      }
      value = value.replace(/\n+/g, `$&${indent2}`);
      return `|${header}
${indent2}${start}${value}${end}`;
    }
    function plainString(item, ctx, onComment, onChompKeep) {
      const { type, value } = item;
      const { actualString, implicitKey, indent: indent2, indentStep, inFlow } = ctx;
      if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
        return quotedString(value, ctx);
      }
      if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
        return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
      }
      if (!implicitKey && !inFlow && type !== Scalar.Scalar.PLAIN && value.includes("\n")) {
        return blockString(item, ctx, onComment, onChompKeep);
      }
      if (containsDocumentMarker(value)) {
        if (indent2 === "") {
          ctx.forceBlockIndent = true;
          return blockString(item, ctx, onComment, onChompKeep);
        } else if (implicitKey && indent2 === indentStep) {
          return quotedString(value, ctx);
        }
      }
      const str = value.replace(/\n+/g, `$&
${indent2}`);
      if (actualString) {
        const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
        const { compat, tags } = ctx.doc.schema;
        if (tags.some(test) || compat?.some(test))
          return quotedString(value, ctx);
      }
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent2, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function stringifyString(item, ctx, onComment, onChompKeep) {
      const { implicitKey, inFlow } = ctx;
      const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
      let { type } = item;
      if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
        if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
          type = Scalar.Scalar.QUOTE_DOUBLE;
      }
      const _stringify = (_type) => {
        switch (_type) {
          case Scalar.Scalar.BLOCK_FOLDED:
          case Scalar.Scalar.BLOCK_LITERAL:
            return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
          case Scalar.Scalar.QUOTE_DOUBLE:
            return doubleQuotedString(ss.value, ctx);
          case Scalar.Scalar.QUOTE_SINGLE:
            return singleQuotedString(ss.value, ctx);
          case Scalar.Scalar.PLAIN:
            return plainString(ss, ctx, onComment, onChompKeep);
          default:
            return null;
        }
      };
      let res = _stringify(type);
      if (res === null) {
        const { defaultKeyType, defaultStringType } = ctx.options;
        const t = implicitKey && defaultKeyType || defaultStringType;
        res = _stringify(t);
        if (res === null)
          throw new Error(`Unsupported default string type ${t}`);
      }
      return res;
    }
    exports.stringifyString = stringifyString;
  }
});

var require_stringify = __commonJS({
  "node_modules/yaml/dist/stringify/stringify.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var identity = require_identity();
    var stringifyComment = require_stringifyComment();
    var stringifyString = require_stringifyString();
    function createStringifyContext(doc, options) {
      const opt = Object.assign({
        blockQuote: true,
        commentString: stringifyComment.stringifyComment,
        defaultKeyType: null,
        defaultStringType: "PLAIN",
        directives: null,
        doubleQuotedAsJSON: false,
        doubleQuotedMinMultiLineLength: 40,
        falseStr: "false",
        flowCollectionPadding: true,
        indentSeq: true,
        lineWidth: 80,
        minContentWidth: 20,
        nullStr: "null",
        simpleKeys: false,
        singleQuote: null,
        trailingComma: false,
        trueStr: "true",
        verifyAliasOrder: true
      }, doc.schema.toStringOptions, options);
      let inFlow;
      switch (opt.collectionStyle) {
        case "block":
          inFlow = false;
          break;
        case "flow":
          inFlow = true;
          break;
        default:
          inFlow = null;
      }
      return {
        anchors: new Set(),
        doc,
        flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
        indent: "",
        indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
        inFlow,
        options: opt
      };
    }
    function getTagObject(tags, item) {
      if (item.tag) {
        const match = tags.filter((t) => t.tag === item.tag);
        if (match.length > 0)
          return match.find((t) => t.format === item.format) ?? match[0];
      }
      let tagObj = void 0;
      let obj2;
      if (identity.isScalar(item)) {
        obj2 = item.value;
        let match = tags.filter((t) => t.identify?.(obj2));
        if (match.length > 1) {
          const testMatch = match.filter((t) => t.test);
          if (testMatch.length > 0)
            match = testMatch;
        }
        tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
      } else {
        obj2 = item;
        tagObj = tags.find((t) => t.nodeClass && obj2 instanceof t.nodeClass);
      }
      if (!tagObj) {
        const name = obj2?.constructor?.name ?? (obj2 === null ? "null" : typeof obj2);
        throw new Error(`Tag not resolved for ${name} value`);
      }
      return tagObj;
    }
    function stringifyProps(node2, tagObj, { anchors: anchors$1, doc }) {
      if (!doc.directives)
        return "";
      const props = [];
      const anchor = (identity.isScalar(node2) || identity.isCollection(node2)) && node2.anchor;
      if (anchor && anchors.anchorIsValid(anchor)) {
        anchors$1.add(anchor);
        props.push(`&${anchor}`);
      }
      const tag = node2.tag ?? (tagObj.default ? null : tagObj.tag);
      if (tag)
        props.push(doc.directives.tagString(tag));
      return props.join(" ");
    }
    function stringify(item, ctx, onComment, onChompKeep) {
      if (identity.isPair(item))
        return item.toString(ctx, onComment, onChompKeep);
      if (identity.isAlias(item)) {
        if (ctx.doc.directives)
          return item.toString(ctx);
        if (ctx.resolvedAliases?.has(item)) {
          throw new TypeError(`Cannot stringify circular structure without alias nodes`);
        } else {
          if (ctx.resolvedAliases)
            ctx.resolvedAliases.add(item);
          else
            ctx.resolvedAliases = new Set([item]);
          item = item.resolve(ctx.doc);
        }
      }
      let tagObj = void 0;
      const node2 = identity.isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
      tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node2));
      const props = stringifyProps(node2, tagObj, ctx);
      if (props.length > 0)
        ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
      const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node2, ctx, onComment, onChompKeep) : identity.isScalar(node2) ? stringifyString.stringifyString(node2, ctx, onComment, onChompKeep) : node2.toString(ctx, onComment, onChompKeep);
      if (!props)
        return str;
      return identity.isScalar(node2) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
    }
    exports.createStringifyContext = createStringifyContext;
    exports.stringify = stringify;
  }
});

var require_stringifyPair = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyPair.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
      const { allNullValues, doc, indent: indent2, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
      let keyComment = identity.isNode(key) && key.comment || null;
      if (simpleKeys) {
        if (keyComment) {
          throw new Error("With simple keys, key nodes cannot have comments");
        }
        if (identity.isCollection(key) || !identity.isNode(key) && typeof key === "object") {
          const msg = "With simple keys, collection cannot be used as a key value";
          throw new Error(msg);
        }
      }
      let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || identity.isCollection(key) || (identity.isScalar(key) ? key.type === Scalar.Scalar.BLOCK_FOLDED || key.type === Scalar.Scalar.BLOCK_LITERAL : typeof key === "object"));
      ctx = Object.assign({}, ctx, {
        allNullValues: false,
        implicitKey: !explicitKey && (simpleKeys || !allNullValues),
        indent: indent2 + indentStep
      });
      let keyCommentDone = false;
      let chompKeep = false;
      let str = stringify.stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
      if (!explicitKey && !ctx.inFlow && str.length > 1024) {
        if (simpleKeys)
          throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
        explicitKey = true;
      }
      if (ctx.inFlow) {
        if (allNullValues || value == null) {
          if (keyCommentDone && onComment)
            onComment();
          return str === "" ? "?" : explicitKey ? `? ${str}` : str;
        }
      } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
        str = `? ${str}`;
        if (keyComment && !keyCommentDone) {
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        } else if (chompKeep && onChompKeep)
          onChompKeep();
        return str;
      }
      if (keyCommentDone)
        keyComment = null;
      if (explicitKey) {
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        str = `? ${str}
${indent2}:`;
      } else {
        str = `${str}:`;
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
      }
      let vsb, vcb, valueComment;
      if (identity.isNode(value)) {
        vsb = !!value.spaceBefore;
        vcb = value.commentBefore;
        valueComment = value.comment;
      } else {
        vsb = false;
        vcb = null;
        valueComment = null;
        if (value && typeof value === "object")
          value = doc.createNode(value);
      }
      ctx.implicitKey = false;
      if (!explicitKey && !keyComment && identity.isScalar(value))
        ctx.indentAtStart = str.length + 1;
      chompKeep = false;
      if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && identity.isSeq(value) && !value.flow && !value.tag && !value.anchor) {
        ctx.indent = ctx.indent.substring(2);
      }
      let valueCommentDone = false;
      const valueStr = stringify.stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
      let ws = " ";
      if (keyComment || vsb || vcb) {
        ws = vsb ? "\n" : "";
        if (vcb) {
          const cs = commentString(vcb);
          ws += `
${stringifyComment.indentComment(cs, ctx.indent)}`;
        }
        if (valueStr === "" && !ctx.inFlow) {
          if (ws === "\n" && valueComment)
            ws = "\n\n";
        } else {
          ws += `
${ctx.indent}`;
        }
      } else if (!explicitKey && identity.isCollection(value)) {
        const vs0 = valueStr[0];
        const nl0 = valueStr.indexOf("\n");
        const hasNewline = nl0 !== -1;
        const flow3 = ctx.inFlow ?? value.flow ?? value.items.length === 0;
        if (hasNewline || !flow3) {
          let hasPropsLine = false;
          if (hasNewline && (vs0 === "&" || vs0 === "!")) {
            let sp0 = valueStr.indexOf(" ");
            if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
              sp0 = valueStr.indexOf(" ", sp0 + 1);
            }
            if (sp0 === -1 || nl0 < sp0)
              hasPropsLine = true;
          }
          if (!hasPropsLine)
            ws = `
${ctx.indent}`;
        }
      } else if (valueStr === "" || valueStr[0] === "\n") {
        ws = "";
      }
      str += ws + valueStr;
      if (ctx.inFlow) {
        if (valueCommentDone && onComment)
          onComment();
      } else if (valueComment && !valueCommentDone) {
        str += stringifyComment.lineComment(str, ctx.indent, commentString(valueComment));
      } else if (chompKeep && onChompKeep) {
        onChompKeep();
      }
      return str;
    }
    exports.stringifyPair = stringifyPair;
  }
});

var require_log = __commonJS({
  "node_modules/yaml/dist/log.js"(exports) {
    "use strict";
    var node_process = __require("process");
    function debug(logLevel, ...messages) {
      if (logLevel === "debug")
        console.log(...messages);
    }
    function warn(logLevel, warning) {
      if (logLevel === "debug" || logLevel === "warn") {
        if (typeof node_process.emitWarning === "function")
          node_process.emitWarning(warning);
        else
          console.warn(warning);
      }
    }
    exports.debug = debug;
    exports.warn = warn;
  }
});

var require_merge = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/merge.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var MERGE_KEY = "<<";
    var merge = {
      identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
      default: "key",
      tag: "tag:yaml.org,2002:merge",
      test: /^<<$/,
      resolve: () => Object.assign(new Scalar.Scalar(Symbol(MERGE_KEY)), {
        addToJSMap: addMergeToJSMap
      }),
      stringify: () => MERGE_KEY
    };
    var isMergeKey = (ctx, key) => (merge.identify(key) || identity.isScalar(key) && (!key.type || key.type === Scalar.Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
    function addMergeToJSMap(ctx, map3, value) {
      const source = resolveAliasValue(ctx, value);
      if (identity.isSeq(source))
        for (const it of source.items)
          mergeValue(ctx, map3, it);
      else if (Array.isArray(source))
        for (const it of source)
          mergeValue(ctx, map3, it);
      else
        mergeValue(ctx, map3, source);
    }
    function mergeValue(ctx, map3, value) {
      const source = resolveAliasValue(ctx, value);
      if (!identity.isMap(source))
        throw new Error("Merge sources must be maps or map aliases");
      const srcMap = source.toJSON(null, ctx, Map);
      for (const [key, value2] of srcMap) {
        if (map3 instanceof Map) {
          if (!map3.has(key))
            map3.set(key, value2);
        } else if (map3 instanceof Set) {
          map3.add(key);
        } else if (!Object.prototype.hasOwnProperty.call(map3, key)) {
          Object.defineProperty(map3, key, {
            value: value2,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      }
      return map3;
    }
    function resolveAliasValue(ctx, value) {
      return ctx && identity.isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
    }
    exports.addMergeToJSMap = addMergeToJSMap;
    exports.isMergeKey = isMergeKey;
    exports.merge = merge;
  }
});

var require_addPairToJSMap = __commonJS({
  "node_modules/yaml/dist/nodes/addPairToJSMap.js"(exports) {
    "use strict";
    var log = require_log();
    var merge = require_merge();
    var stringify = require_stringify();
    var identity = require_identity();
    var toJS = require_toJS();
    function addPairToJSMap(ctx, map3, { key, value }) {
      if (identity.isNode(key) && key.addToJSMap)
        key.addToJSMap(ctx, map3, value);
      else if (merge.isMergeKey(ctx, key))
        merge.addMergeToJSMap(ctx, map3, value);
      else {
        const jsKey = toJS.toJS(key, "", ctx);
        if (map3 instanceof Map) {
          map3.set(jsKey, toJS.toJS(value, jsKey, ctx));
        } else if (map3 instanceof Set) {
          map3.add(jsKey);
        } else {
          const stringKey = stringifyKey(key, jsKey, ctx);
          const jsValue = toJS.toJS(value, stringKey, ctx);
          if (stringKey in map3)
            Object.defineProperty(map3, stringKey, {
              value: jsValue,
              writable: true,
              enumerable: true,
              configurable: true
            });
          else
            map3[stringKey] = jsValue;
        }
      }
      return map3;
    }
    function stringifyKey(key, jsKey, ctx) {
      if (jsKey === null)
        return "";
      if (typeof jsKey !== "object")
        return String(jsKey);
      if (identity.isNode(key) && ctx?.doc) {
        const strCtx = stringify.createStringifyContext(ctx.doc, {});
        strCtx.anchors = new Set();
        for (const node2 of ctx.anchors.keys())
          strCtx.anchors.add(node2.anchor);
        strCtx.inFlow = true;
        strCtx.inStringifyKey = true;
        const strKey = key.toString(strCtx);
        if (!ctx.mapKeyWarned) {
          let jsonStr = JSON.stringify(strKey);
          if (jsonStr.length > 40)
            jsonStr = jsonStr.substring(0, 36) + '..."';
          log.warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
          ctx.mapKeyWarned = true;
        }
        return strKey;
      }
      return JSON.stringify(jsKey);
    }
    exports.addPairToJSMap = addPairToJSMap;
  }
});

var require_Pair = __commonJS({
  "node_modules/yaml/dist/nodes/Pair.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyPair = require_stringifyPair();
    var addPairToJSMap = require_addPairToJSMap();
    var identity = require_identity();
    function createPair(key, value, ctx) {
      const k = createNode.createNode(key, void 0, ctx);
      const v = createNode.createNode(value, void 0, ctx);
      return new Pair(k, v);
    }
    var Pair = class _Pair {
      constructor(key, value = null) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.PAIR });
        this.key = key;
        this.value = value;
      }
      clone(schema) {
        let { key, value } = this;
        if (identity.isNode(key))
          key = key.clone(schema);
        if (identity.isNode(value))
          value = value.clone(schema);
        return new _Pair(key, value);
      }
      toJSON(_, ctx) {
        const pair2 = ctx?.mapAsMap ? new Map() : {};
        return addPairToJSMap.addPairToJSMap(ctx, pair2, this);
      }
      toString(ctx, onComment, onChompKeep) {
        return ctx?.doc ? stringifyPair.stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
      }
    };
    exports.Pair = Pair;
    exports.createPair = createPair;
  }
});

var require_stringifyCollection = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyCollection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyCollection(collection, ctx, options) {
      const flow3 = ctx.inFlow ?? collection.flow;
      const stringify2 = flow3 ? stringifyFlowCollection : stringifyBlockCollection;
      return stringify2(collection, ctx, options);
    }
    function stringifyBlockCollection({ comment: comment2, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
      const { indent: indent2, options: { commentString } } = ctx;
      const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
      let chompKeep = false;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment3 = null;
        if (identity.isNode(item)) {
          if (!chompKeep && item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
          if (item.comment)
            comment3 = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (!chompKeep && ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
          }
        }
        chompKeep = false;
        let str2 = stringify.stringify(item, itemCtx, () => comment3 = null, () => chompKeep = true);
        if (comment3)
          str2 += stringifyComment.lineComment(str2, itemIndent, commentString(comment3));
        if (chompKeep && comment3)
          chompKeep = false;
        lines.push(blockItemPrefix + str2);
      }
      let str;
      if (lines.length === 0) {
        str = flowChars.start + flowChars.end;
      } else {
        str = lines[0];
        for (let i = 1; i < lines.length; ++i) {
          const line = lines[i];
          str += line ? `
${indent2}${line}` : "\n";
        }
      }
      if (comment2) {
        str += "\n" + stringifyComment.indentComment(commentString(comment2), indent2);
        if (onComment)
          onComment();
      } else if (chompKeep && onChompKeep)
        onChompKeep();
      return str;
    }
    function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
      const { indent: indent2, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
      itemIndent += indentStep;
      const itemCtx = Object.assign({}, ctx, {
        indent: itemIndent,
        inFlow: true,
        type: null
      });
      let reqNewline = false;
      let linesAtValue = 0;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment2 = null;
        if (identity.isNode(item)) {
          if (item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, false);
          if (item.comment)
            comment2 = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, false);
            if (ik.comment)
              reqNewline = true;
          }
          const iv = identity.isNode(item.value) ? item.value : null;
          if (iv) {
            if (iv.comment)
              comment2 = iv.comment;
            if (iv.commentBefore)
              reqNewline = true;
          } else if (item.value == null && ik?.comment) {
            comment2 = ik.comment;
          }
        }
        if (comment2)
          reqNewline = true;
        let str = stringify.stringify(item, itemCtx, () => comment2 = null);
        reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
        if (i < items.length - 1) {
          str += ",";
        } else if (ctx.options.trailingComma) {
          if (ctx.options.lineWidth > 0) {
            reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
          }
          if (reqNewline) {
            str += ",";
          }
        }
        if (comment2)
          str += stringifyComment.lineComment(str, itemIndent, commentString(comment2));
        lines.push(str);
        linesAtValue = lines.length;
      }
      const { start, end } = flowChars;
      if (lines.length === 0) {
        return start + end;
      } else {
        if (!reqNewline) {
          const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
          reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
        }
        if (reqNewline) {
          let str = start;
          for (const line of lines)
            str += line ? `
${indentStep}${indent2}${line}` : "\n";
          return `${str}
${indent2}${end}`;
        } else {
          return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
        }
      }
    }
    function addCommentBefore({ indent: indent2, options: { commentString } }, lines, comment2, chompKeep) {
      if (comment2 && chompKeep)
        comment2 = comment2.replace(/^\n+/, "");
      if (comment2) {
        const ic = stringifyComment.indentComment(commentString(comment2), indent2);
        lines.push(ic.trimStart());
      }
    }
    exports.stringifyCollection = stringifyCollection;
  }
});

var require_YAMLMap = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLMap.js"(exports) {
    "use strict";
    var stringifyCollection = require_stringifyCollection();
    var addPairToJSMap = require_addPairToJSMap();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    function findPair(items, key) {
      const k = identity.isScalar(key) ? key.value : key;
      for (const it of items) {
        if (identity.isPair(it)) {
          if (it.key === key || it.key === k)
            return it;
          if (identity.isScalar(it.key) && it.key.value === k)
            return it;
        }
      }
      return void 0;
    }
    var YAMLMap = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:map";
      }
      constructor(schema) {
        super(identity.MAP, schema);
        this.items = [];
      }
      static from(schema, obj2, ctx) {
        const { keepUndefined, replacer } = ctx;
        const map3 = new this(schema);
        const add = (key, value) => {
          if (typeof replacer === "function")
            value = replacer.call(obj2, key, value);
          else if (Array.isArray(replacer) && !replacer.includes(key))
            return;
          if (value !== void 0 || keepUndefined)
            map3.items.push(Pair.createPair(key, value, ctx));
        };
        if (obj2 instanceof Map) {
          for (const [key, value] of obj2)
            add(key, value);
        } else if (obj2 && typeof obj2 === "object") {
          for (const key of Object.keys(obj2))
            add(key, obj2[key]);
        }
        if (typeof schema.sortMapEntries === "function") {
          map3.items.sort(schema.sortMapEntries);
        }
        return map3;
      }
      add(pair2, overwrite) {
        let _pair;
        if (identity.isPair(pair2))
          _pair = pair2;
        else if (!pair2 || typeof pair2 !== "object" || !("key" in pair2)) {
          _pair = new Pair.Pair(pair2, pair2?.value);
        } else
          _pair = new Pair.Pair(pair2.key, pair2.value);
        const prev = findPair(this.items, _pair.key);
        const sortEntries = this.schema?.sortMapEntries;
        if (prev) {
          if (!overwrite)
            throw new Error(`Key ${_pair.key} already set`);
          if (identity.isScalar(prev.value) && Scalar.isScalarValue(_pair.value))
            prev.value.value = _pair.value;
          else
            prev.value = _pair.value;
        } else if (sortEntries) {
          const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
          if (i === -1)
            this.items.push(_pair);
          else
            this.items.splice(i, 0, _pair);
        } else {
          this.items.push(_pair);
        }
      }
      delete(key) {
        const it = findPair(this.items, key);
        if (!it)
          return false;
        const del2 = this.items.splice(this.items.indexOf(it), 1);
        return del2.length > 0;
      }
      get(key, keepScalar) {
        const it = findPair(this.items, key);
        const node2 = it?.value;
        return (!keepScalar && identity.isScalar(node2) ? node2.value : node2) ?? void 0;
      }
      has(key) {
        return !!findPair(this.items, key);
      }
      set(key, value) {
        this.add(new Pair.Pair(key, value), true);
      }
      toJSON(_, ctx, Type) {
        const map3 = Type ? new Type() : ctx?.mapAsMap ? new Map() : {};
        if (ctx?.onCreate)
          ctx.onCreate(map3);
        for (const item of this.items)
          addPairToJSMap.addPairToJSMap(ctx, map3, item);
        return map3;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        for (const item of this.items) {
          if (!identity.isPair(item))
            throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
        }
        if (!ctx.allNullValues && this.hasAllNullValues(false))
          ctx = Object.assign({}, ctx, { allNullValues: true });
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "",
          flowChars: { start: "{", end: "}" },
          itemIndent: ctx.indent || "",
          onChompKeep,
          onComment
        });
      }
    };
    exports.YAMLMap = YAMLMap;
    exports.findPair = findPair;
  }
});

var require_map = __commonJS({
  "node_modules/yaml/dist/schema/common/map.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLMap = require_YAMLMap();
    var map3 = {
      collection: "map",
      default: true,
      nodeClass: YAMLMap.YAMLMap,
      tag: "tag:yaml.org,2002:map",
      resolve(map4, onError) {
        if (!identity.isMap(map4))
          onError("Expected a mapping for this tag");
        return map4;
      },
      createNode: (schema, obj2, ctx) => YAMLMap.YAMLMap.from(schema, obj2, ctx)
    };
    exports.map = map3;
  }
});

var require_YAMLSeq = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLSeq.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyCollection = require_stringifyCollection();
    var Collection = require_Collection();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var toJS = require_toJS();
    var YAMLSeq = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:seq";
      }
      constructor(schema) {
        super(identity.SEQ, schema);
        this.items = [];
      }
      add(value) {
        this.items.push(value);
      }
      delete(key) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return false;
        const del2 = this.items.splice(idx, 1);
        return del2.length > 0;
      }
      get(key, keepScalar) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return void 0;
        const it = this.items[idx];
        return !keepScalar && identity.isScalar(it) ? it.value : it;
      }
      has(key) {
        const idx = asItemIndex(key);
        return typeof idx === "number" && idx < this.items.length;
      }
      set(key, value) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          throw new Error(`Expected a valid index, not ${key}.`);
        const prev = this.items[idx];
        if (identity.isScalar(prev) && Scalar.isScalarValue(value))
          prev.value = value;
        else
          this.items[idx] = value;
      }
      toJSON(_, ctx) {
        const seq = [];
        if (ctx?.onCreate)
          ctx.onCreate(seq);
        let i = 0;
        for (const item of this.items)
          seq.push(toJS.toJS(item, String(i++), ctx));
        return seq;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "- ",
          flowChars: { start: "[", end: "]" },
          itemIndent: (ctx.indent || "") + "  ",
          onChompKeep,
          onComment
        });
      }
      static from(schema, obj2, ctx) {
        const { replacer } = ctx;
        const seq = new this(schema);
        if (obj2 && Symbol.iterator in Object(obj2)) {
          let i = 0;
          for (let it of obj2) {
            if (typeof replacer === "function") {
              const key = obj2 instanceof Set ? it : String(i++);
              it = replacer.call(obj2, key, it);
            }
            seq.items.push(createNode.createNode(it, void 0, ctx));
          }
        }
        return seq;
      }
    };
    function asItemIndex(key) {
      let idx = identity.isScalar(key) ? key.value : key;
      if (idx && typeof idx === "string")
        idx = Number(idx);
      return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
    }
    exports.YAMLSeq = YAMLSeq;
  }
});

var require_seq = __commonJS({
  "node_modules/yaml/dist/schema/common/seq.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLSeq = require_YAMLSeq();
    var seq = {
      collection: "seq",
      default: true,
      nodeClass: YAMLSeq.YAMLSeq,
      tag: "tag:yaml.org,2002:seq",
      resolve(seq2, onError) {
        if (!identity.isSeq(seq2))
          onError("Expected a sequence for this tag");
        return seq2;
      },
      createNode: (schema, obj2, ctx) => YAMLSeq.YAMLSeq.from(schema, obj2, ctx)
    };
    exports.seq = seq;
  }
});

var require_string = __commonJS({
  "node_modules/yaml/dist/schema/common/string.js"(exports) {
    "use strict";
    var stringifyString = require_stringifyString();
    var string3 = {
      identify: (value) => typeof value === "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (str) => str,
      stringify(item, ctx, onComment, onChompKeep) {
        ctx = Object.assign({ actualString: true }, ctx);
        return stringifyString.stringifyString(item, ctx, onComment, onChompKeep);
      }
    };
    exports.string = string3;
  }
});

var require_null = __commonJS({
  "node_modules/yaml/dist/schema/common/null.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var nullTag = {
      identify: (value) => value == null,
      createNode: () => new Scalar.Scalar(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^(?:~|[Nn]ull|NULL)?$/,
      resolve: () => new Scalar.Scalar(null),
      stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
    };
    exports.nullTag = nullTag;
  }
});

var require_bool = __commonJS({
  "node_modules/yaml/dist/schema/core/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var boolTag = {
      identify: (value) => typeof value === "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
      resolve: (str) => new Scalar.Scalar(str[0] === "t" || str[0] === "T"),
      stringify({ source, value }, ctx) {
        if (source && boolTag.test.test(source)) {
          const sv = source[0] === "t" || source[0] === "T";
          if (value === sv)
            return source;
        }
        return value ? ctx.options.trueStr : ctx.options.falseStr;
      }
    };
    exports.boolTag = boolTag;
  }
});

var require_stringifyNumber = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyNumber.js"(exports) {
    "use strict";
    function stringifyNumber({ format, minFractionDigits, tag, value }) {
      if (typeof value === "bigint")
        return String(value);
      const num = typeof value === "number" ? value : Number(value);
      if (!isFinite(num))
        return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
      let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
      if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
        let i = n.indexOf(".");
        if (i < 0) {
          i = n.length;
          n += ".";
        }
        let d = minFractionDigits - (n.length - i - 1);
        while (d-- > 0)
          n += "0";
      }
      return n;
    }
    exports.stringifyNumber = stringifyNumber;
  }
});

var require_float = __commonJS({
  "node_modules/yaml/dist/schema/core/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str),
      stringify(node2) {
        const num = Number(node2.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node2);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
      resolve(str) {
        const node2 = new Scalar.Scalar(parseFloat(str));
        const dot = str.indexOf(".");
        if (dot !== -1 && str[str.length - 1] === "0")
          node2.minFractionDigits = str.length - dot - 1;
        return node2;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

var require_int = __commonJS({
  "node_modules/yaml/dist/schema/core/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
    function intStringify(node2, radix, prefix) {
      const { value } = node2;
      if (intIdentify(value) && value >= 0)
        return prefix + value.toString(radix);
      return stringifyNumber.stringifyNumber(node2);
    }
    var intOct = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^0o[0-7]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
      stringify: (node2) => intStringify(node2, 8, "0o")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^0x[0-9a-fA-F]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node2) => intStringify(node2, 16, "0x")
    };
    exports.int = int;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

var require_schema = __commonJS({
  "node_modules/yaml/dist/schema/core/schema.js"(exports) {
    "use strict";
    var map3 = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string3 = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = [
      map3.map,
      seq.seq,
      string3.string,
      _null.nullTag,
      bool.boolTag,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float
    ];
    exports.schema = schema;
  }
});

var require_schema2 = __commonJS({
  "node_modules/yaml/dist/schema/json/schema.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var map3 = require_map();
    var seq = require_seq();
    function intIdentify(value) {
      return typeof value === "bigint" || Number.isInteger(value);
    }
    var stringifyJSON = ({ value }) => JSON.stringify(value);
    var jsonScalars = [
      {
        identify: (value) => typeof value === "string",
        default: true,
        tag: "tag:yaml.org,2002:str",
        resolve: (str) => str,
        stringify: stringifyJSON
      },
      {
        identify: (value) => value == null,
        createNode: () => new Scalar.Scalar(null),
        default: true,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: stringifyJSON
      },
      {
        identify: (value) => typeof value === "boolean",
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: (str) => str === "true",
        stringify: stringifyJSON
      },
      {
        identify: intIdentify,
        default: true,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
        stringify: ({ value }) => intIdentify(value) ? value.toString() : JSON.stringify(value)
      },
      {
        identify: (value) => typeof value === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: (str) => parseFloat(str),
        stringify: stringifyJSON
      }
    ];
    var jsonError = {
      default: true,
      tag: "",
      test: /^/,
      resolve(str, onError) {
        onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
        return str;
      }
    };
    var schema = [map3.map, seq.seq].concat(jsonScalars, jsonError);
    exports.schema = schema;
  }
});

var require_binary = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/binary.js"(exports) {
    "use strict";
    var node_buffer = __require("buffer");
    var Scalar = require_Scalar();
    var stringifyString = require_stringifyString();
    var binary = {
      identify: (value) => value instanceof Uint8Array,
      default: false,
      tag: "tag:yaml.org,2002:binary",
      resolve(src, onError) {
        if (typeof node_buffer.Buffer === "function") {
          return node_buffer.Buffer.from(src, "base64");
        } else if (typeof atob === "function") {
          const str = atob(src.replace(/[\n\r]/g, ""));
          const buffer = new Uint8Array(str.length);
          for (let i = 0; i < str.length; ++i)
            buffer[i] = str.charCodeAt(i);
          return buffer;
        } else {
          onError("This environment does not support reading binary tags; either Buffer or atob is required");
          return src;
        }
      },
      stringify({ comment: comment2, type, value }, ctx, onComment, onChompKeep) {
        if (!value)
          return "";
        const buf = value;
        let str;
        if (typeof node_buffer.Buffer === "function") {
          str = buf instanceof node_buffer.Buffer ? buf.toString("base64") : node_buffer.Buffer.from(buf.buffer).toString("base64");
        } else if (typeof btoa === "function") {
          let s2 = "";
          for (let i = 0; i < buf.length; ++i)
            s2 += String.fromCharCode(buf[i]);
          str = btoa(s2);
        } else {
          throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
        }
        type ?? (type = Scalar.Scalar.BLOCK_LITERAL);
        if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
          const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
          const n = Math.ceil(str.length / lineWidth);
          const lines = new Array(n);
          for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
            lines[i] = str.substr(o, lineWidth);
          }
          str = lines.join(type === Scalar.Scalar.BLOCK_LITERAL ? "\n" : " ");
        }
        return stringifyString.stringifyString({ comment: comment2, type, value: str }, ctx, onComment, onChompKeep);
      }
    };
    exports.binary = binary;
  }
});

var require_pairs = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/pairs.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLSeq = require_YAMLSeq();
    function resolvePairs(seq, onError) {
      if (identity.isSeq(seq)) {
        for (let i = 0; i < seq.items.length; ++i) {
          let item = seq.items[i];
          if (identity.isPair(item))
            continue;
          else if (identity.isMap(item)) {
            if (item.items.length > 1)
              onError("Each pair must have its own sequence indicator");
            const pair2 = item.items[0] || new Pair.Pair(new Scalar.Scalar(null));
            if (item.commentBefore)
              pair2.key.commentBefore = pair2.key.commentBefore ? `${item.commentBefore}
${pair2.key.commentBefore}` : item.commentBefore;
            if (item.comment) {
              const cn = pair2.value ?? pair2.key;
              cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
            }
            item = pair2;
          }
          seq.items[i] = identity.isPair(item) ? item : new Pair.Pair(item);
        }
      } else
        onError("Expected a sequence for this tag");
      return seq;
    }
    function createPairs(schema, iterable, ctx) {
      const { replacer } = ctx;
      const pairs2 = new YAMLSeq.YAMLSeq(schema);
      pairs2.tag = "tag:yaml.org,2002:pairs";
      let i = 0;
      if (iterable && Symbol.iterator in Object(iterable))
        for (let it of iterable) {
          if (typeof replacer === "function")
            it = replacer.call(iterable, String(i++), it);
          let key, value;
          if (Array.isArray(it)) {
            if (it.length === 2) {
              key = it[0];
              value = it[1];
            } else
              throw new TypeError(`Expected [key, value] tuple: ${it}`);
          } else if (it && it instanceof Object) {
            const keys = Object.keys(it);
            if (keys.length === 1) {
              key = keys[0];
              value = it[key];
            } else {
              throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
            }
          } else {
            key = it;
          }
          pairs2.items.push(Pair.createPair(key, value, ctx));
        }
      return pairs2;
    }
    var pairs = {
      collection: "seq",
      default: false,
      tag: "tag:yaml.org,2002:pairs",
      resolve: resolvePairs,
      createNode: createPairs
    };
    exports.createPairs = createPairs;
    exports.pairs = pairs;
    exports.resolvePairs = resolvePairs;
  }
});

var require_omap = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/omap.js"(exports) {
    "use strict";
    var identity = require_identity();
    var toJS = require_toJS();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var pairs = require_pairs();
    var YAMLOMap = class _YAMLOMap extends YAMLSeq.YAMLSeq {
      constructor() {
        super();
        this.add = YAMLMap.YAMLMap.prototype.add.bind(this);
        this.delete = YAMLMap.YAMLMap.prototype.delete.bind(this);
        this.get = YAMLMap.YAMLMap.prototype.get.bind(this);
        this.has = YAMLMap.YAMLMap.prototype.has.bind(this);
        this.set = YAMLMap.YAMLMap.prototype.set.bind(this);
        this.tag = _YAMLOMap.tag;
      }
      toJSON(_, ctx) {
        if (!ctx)
          return super.toJSON(_);
        const map3 = new Map();
        if (ctx?.onCreate)
          ctx.onCreate(map3);
        for (const pair2 of this.items) {
          let key, value;
          if (identity.isPair(pair2)) {
            key = toJS.toJS(pair2.key, "", ctx);
            value = toJS.toJS(pair2.value, key, ctx);
          } else {
            key = toJS.toJS(pair2, "", ctx);
          }
          if (map3.has(key))
            throw new Error("Ordered maps must not include duplicate keys");
          map3.set(key, value);
        }
        return map3;
      }
      static from(schema, iterable, ctx) {
        const pairs$1 = pairs.createPairs(schema, iterable, ctx);
        const omap2 = new this();
        omap2.items = pairs$1.items;
        return omap2;
      }
    };
    YAMLOMap.tag = "tag:yaml.org,2002:omap";
    var omap = {
      collection: "seq",
      identify: (value) => value instanceof Map,
      nodeClass: YAMLOMap,
      default: false,
      tag: "tag:yaml.org,2002:omap",
      resolve(seq, onError) {
        const pairs$1 = pairs.resolvePairs(seq, onError);
        const seenKeys = [];
        for (const { key } of pairs$1.items) {
          if (identity.isScalar(key)) {
            if (seenKeys.includes(key.value)) {
              onError(`Ordered maps must not include duplicate keys: ${key.value}`);
            } else {
              seenKeys.push(key.value);
            }
          }
        }
        return Object.assign(new YAMLOMap(), pairs$1);
      },
      createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
    };
    exports.YAMLOMap = YAMLOMap;
    exports.omap = omap;
  }
});

var require_bool2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function boolStringify({ value, source }, ctx) {
      const boolObj = value ? trueTag : falseTag;
      if (source && boolObj.test.test(source))
        return source;
      return value ? ctx.options.trueStr : ctx.options.falseStr;
    }
    var trueTag = {
      identify: (value) => value === true,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
      resolve: () => new Scalar.Scalar(true),
      stringify: boolStringify
    };
    var falseTag = {
      identify: (value) => value === false,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
      resolve: () => new Scalar.Scalar(false),
      stringify: boolStringify
    };
    exports.falseTag = falseTag;
    exports.trueTag = trueTag;
  }
});

var require_float2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str.replace(/_/g, "")),
      stringify(node2) {
        const num = Number(node2.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node2);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
      resolve(str) {
        const node2 = new Scalar.Scalar(parseFloat(str.replace(/_/g, "")));
        const dot = str.indexOf(".");
        if (dot !== -1) {
          const f = str.substring(dot + 1).replace(/_/g, "");
          if (f[f.length - 1] === "0")
            node2.minFractionDigits = f.length;
        }
        return node2;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

var require_int2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    function intResolve(str, offset, radix, { intAsBigInt }) {
      const sign = str[0];
      if (sign === "-" || sign === "+")
        offset += 1;
      str = str.substring(offset).replace(/_/g, "");
      if (intAsBigInt) {
        switch (radix) {
          case 2:
            str = `0b${str}`;
            break;
          case 8:
            str = `0o${str}`;
            break;
          case 16:
            str = `0x${str}`;
            break;
        }
        const n2 = BigInt(str);
        return sign === "-" ? BigInt(-1) * n2 : n2;
      }
      const n = parseInt(str, radix);
      return sign === "-" ? -1 * n : n;
    }
    function intStringify(node2, radix, prefix) {
      const { value } = node2;
      if (intIdentify(value)) {
        const str = value.toString(radix);
        return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
      }
      return stringifyNumber.stringifyNumber(node2);
    }
    var intBin = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "BIN",
      test: /^[-+]?0b[0-1_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
      stringify: (node2) => intStringify(node2, 2, "0b")
    };
    var intOct = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^[-+]?0[0-7_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
      stringify: (node2) => intStringify(node2, 8, "0")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9][0-9_]*$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^[-+]?0x[0-9a-fA-F_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node2) => intStringify(node2, 16, "0x")
    };
    exports.int = int;
    exports.intBin = intBin;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

var require_set = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/set.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSet = class _YAMLSet extends YAMLMap.YAMLMap {
      constructor(schema) {
        super(schema);
        this.tag = _YAMLSet.tag;
      }
      add(key) {
        let pair2;
        if (identity.isPair(key))
          pair2 = key;
        else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
          pair2 = new Pair.Pair(key.key, null);
        else
          pair2 = new Pair.Pair(key, null);
        const prev = YAMLMap.findPair(this.items, pair2.key);
        if (!prev)
          this.items.push(pair2);
      }
      get(key, keepPair) {
        const pair2 = YAMLMap.findPair(this.items, key);
        return !keepPair && identity.isPair(pair2) ? identity.isScalar(pair2.key) ? pair2.key.value : pair2.key : pair2;
      }
      set(key, value) {
        if (typeof value !== "boolean")
          throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
        const prev = YAMLMap.findPair(this.items, key);
        if (prev && !value) {
          this.items.splice(this.items.indexOf(prev), 1);
        } else if (!prev && value) {
          this.items.push(new Pair.Pair(key));
        }
      }
      toJSON(_, ctx) {
        return super.toJSON(_, ctx, Set);
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        if (this.hasAllNullValues(true))
          return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
        else
          throw new Error("Set items must all have null values");
      }
      static from(schema, iterable, ctx) {
        const { replacer } = ctx;
        const set2 = new this(schema);
        if (iterable && Symbol.iterator in Object(iterable))
          for (let value of iterable) {
            if (typeof replacer === "function")
              value = replacer.call(iterable, value, value);
            set2.items.push(Pair.createPair(value, null, ctx));
          }
        return set2;
      }
    };
    YAMLSet.tag = "tag:yaml.org,2002:set";
    var set = {
      collection: "map",
      identify: (value) => value instanceof Set,
      nodeClass: YAMLSet,
      default: false,
      tag: "tag:yaml.org,2002:set",
      createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
      resolve(map3, onError) {
        if (identity.isMap(map3)) {
          if (map3.hasAllNullValues(true))
            return Object.assign(new YAMLSet(), map3);
          else
            onError("Set items must all have null values");
        } else
          onError("Expected a mapping for this tag");
        return map3;
      }
    };
    exports.YAMLSet = YAMLSet;
    exports.set = set;
  }
});

var require_timestamp = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/timestamp.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    function parseSexagesimal(str, asBigInt) {
      const sign = str[0];
      const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
      const num = (n) => asBigInt ? BigInt(n) : Number(n);
      const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
      return sign === "-" ? num(-1) * res : res;
    }
    function stringifySexagesimal(node2) {
      let { value } = node2;
      let num = (n) => n;
      if (typeof value === "bigint")
        num = (n) => BigInt(n);
      else if (isNaN(value) || !isFinite(value))
        return stringifyNumber.stringifyNumber(node2);
      let sign = "";
      if (value < 0) {
        sign = "-";
        value *= num(-1);
      }
      const _60 = num(60);
      const parts = [value % _60];
      if (value < 60) {
        parts.unshift(0);
      } else {
        value = (value - parts[0]) / _60;
        parts.unshift(value % _60);
        if (value >= 60) {
          value = (value - parts[0]) / _60;
          parts.unshift(value);
        }
      }
      return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
    }
    var intTime = {
      identify: (value) => typeof value === "bigint" || Number.isInteger(value),
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
      resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
      stringify: stringifySexagesimal
    };
    var floatTime = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
      resolve: (str) => parseSexagesimal(str, false),
      stringify: stringifySexagesimal
    };
    var timestamp = {
      identify: (value) => value instanceof Date,
      default: true,
      tag: "tag:yaml.org,2002:timestamp",
      test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
      resolve(str) {
        const match = str.match(timestamp.test);
        if (!match)
          throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
        const [, year, month, day, hour, minute, second] = match.map(Number);
        const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
        let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
        const tz = match[8];
        if (tz && tz !== "Z") {
          let d = parseSexagesimal(tz, false);
          if (Math.abs(d) < 30)
            d *= 60;
          date -= 6e4 * d;
        }
        return new Date(date);
      },
      stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
    };
    exports.floatTime = floatTime;
    exports.intTime = intTime;
    exports.timestamp = timestamp;
  }
});

var require_schema3 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/schema.js"(exports) {
    "use strict";
    var map3 = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string3 = require_string();
    var binary = require_binary();
    var bool = require_bool2();
    var float = require_float2();
    var int = require_int2();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var set = require_set();
    var timestamp = require_timestamp();
    var schema = [
      map3.map,
      seq.seq,
      string3.string,
      _null.nullTag,
      bool.trueTag,
      bool.falseTag,
      int.intBin,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float,
      binary.binary,
      merge.merge,
      omap.omap,
      pairs.pairs,
      set.set,
      timestamp.intTime,
      timestamp.floatTime,
      timestamp.timestamp
    ];
    exports.schema = schema;
  }
});

var require_tags = __commonJS({
  "node_modules/yaml/dist/schema/tags.js"(exports) {
    "use strict";
    var map3 = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string3 = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = require_schema();
    var schema$1 = require_schema2();
    var binary = require_binary();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var schema$2 = require_schema3();
    var set = require_set();
    var timestamp = require_timestamp();
    var schemas = new Map([
      ["core", schema.schema],
      ["failsafe", [map3.map, seq.seq, string3.string]],
      ["json", schema$1.schema],
      ["yaml11", schema$2.schema],
      ["yaml-1.1", schema$2.schema]
    ]);
    var tagsByName = {
      binary: binary.binary,
      bool: bool.boolTag,
      float: float.float,
      floatExp: float.floatExp,
      floatNaN: float.floatNaN,
      floatTime: timestamp.floatTime,
      int: int.int,
      intHex: int.intHex,
      intOct: int.intOct,
      intTime: timestamp.intTime,
      map: map3.map,
      merge: merge.merge,
      null: _null.nullTag,
      omap: omap.omap,
      pairs: pairs.pairs,
      seq: seq.seq,
      set: set.set,
      timestamp: timestamp.timestamp
    };
    var coreKnownTags = {
      "tag:yaml.org,2002:binary": binary.binary,
      "tag:yaml.org,2002:merge": merge.merge,
      "tag:yaml.org,2002:omap": omap.omap,
      "tag:yaml.org,2002:pairs": pairs.pairs,
      "tag:yaml.org,2002:set": set.set,
      "tag:yaml.org,2002:timestamp": timestamp.timestamp
    };
    function getTags(customTags, schemaName, addMergeTag) {
      const schemaTags = schemas.get(schemaName);
      if (schemaTags && !customTags) {
        return addMergeTag && !schemaTags.includes(merge.merge) ? schemaTags.concat(merge.merge) : schemaTags.slice();
      }
      let tags = schemaTags;
      if (!tags) {
        if (Array.isArray(customTags))
          tags = [];
        else {
          const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
        }
      }
      if (Array.isArray(customTags)) {
        for (const tag of customTags)
          tags = tags.concat(tag);
      } else if (typeof customTags === "function") {
        tags = customTags(tags.slice());
      }
      if (addMergeTag)
        tags = tags.concat(merge.merge);
      return tags.reduce((tags2, tag) => {
        const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
        if (!tagObj) {
          const tagName = JSON.stringify(tag);
          const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
        }
        if (!tags2.includes(tagObj))
          tags2.push(tagObj);
        return tags2;
      }, []);
    }
    exports.coreKnownTags = coreKnownTags;
    exports.getTags = getTags;
  }
});

var require_Schema = __commonJS({
  "node_modules/yaml/dist/schema/Schema.js"(exports) {
    "use strict";
    var identity = require_identity();
    var map3 = require_map();
    var seq = require_seq();
    var string3 = require_string();
    var tags = require_tags();
    var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    var Schema = class _Schema {
      constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
        this.compat = Array.isArray(compat) ? tags.getTags(compat, "compat") : compat ? tags.getTags(null, compat) : null;
        this.name = typeof schema === "string" && schema || "core";
        this.knownTags = resolveKnownTags ? tags.coreKnownTags : {};
        this.tags = tags.getTags(customTags, this.name, merge);
        this.toStringOptions = toStringDefaults ?? null;
        Object.defineProperty(this, identity.MAP, { value: map3.map });
        Object.defineProperty(this, identity.SCALAR, { value: string3.string });
        Object.defineProperty(this, identity.SEQ, { value: seq.seq });
        this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
      }
      clone() {
        const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
        copy.tags = this.tags.slice();
        return copy;
      }
    };
    exports.Schema = Schema;
  }
});

var require_stringifyDocument = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyDocument.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyDocument(doc, options) {
      const lines = [];
      let hasDirectives = options.directives === true;
      if (options.directives !== false && doc.directives) {
        const dir = doc.directives.toString(doc);
        if (dir) {
          lines.push(dir);
          hasDirectives = true;
        } else if (doc.directives.docStart)
          hasDirectives = true;
      }
      if (hasDirectives)
        lines.push("---");
      const ctx = stringify.createStringifyContext(doc, options);
      const { commentString } = ctx.options;
      if (doc.commentBefore) {
        if (lines.length !== 1)
          lines.unshift("");
        const cs = commentString(doc.commentBefore);
        lines.unshift(stringifyComment.indentComment(cs, ""));
      }
      let chompKeep = false;
      let contentComment = null;
      if (doc.contents) {
        if (identity.isNode(doc.contents)) {
          if (doc.contents.spaceBefore && hasDirectives)
            lines.push("");
          if (doc.contents.commentBefore) {
            const cs = commentString(doc.contents.commentBefore);
            lines.push(stringifyComment.indentComment(cs, ""));
          }
          ctx.forceBlockIndent = !!doc.comment;
          contentComment = doc.contents.comment;
        }
        const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
        let body = stringify.stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
        if (contentComment)
          body += stringifyComment.lineComment(body, "", commentString(contentComment));
        if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
          lines[lines.length - 1] = `--- ${body}`;
        } else
          lines.push(body);
      } else {
        lines.push(stringify.stringify(doc.contents, ctx));
      }
      if (doc.directives?.docEnd) {
        if (doc.comment) {
          const cs = commentString(doc.comment);
          if (cs.includes("\n")) {
            lines.push("...");
            lines.push(stringifyComment.indentComment(cs, ""));
          } else {
            lines.push(`... ${cs}`);
          }
        } else {
          lines.push("...");
        }
      } else {
        let dc = doc.comment;
        if (dc && chompKeep)
          dc = dc.replace(/^\n+/, "");
        if (dc) {
          if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
            lines.push("");
          lines.push(stringifyComment.indentComment(commentString(dc), ""));
        }
      }
      return lines.join("\n") + "\n";
    }
    exports.stringifyDocument = stringifyDocument;
  }
});

var require_Document = __commonJS({
  "node_modules/yaml/dist/doc/Document.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var toJS = require_toJS();
    var Schema = require_Schema();
    var stringifyDocument = require_stringifyDocument();
    var anchors = require_anchors();
    var applyReviver = require_applyReviver();
    var createNode = require_createNode();
    var directives = require_directives();
    var Document = class _Document {
      constructor(value, replacer, options) {
        this.commentBefore = null;
        this.comment = null;
        this.errors = [];
        this.warnings = [];
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.DOC });
        let _replacer = null;
        if (typeof replacer === "function" || Array.isArray(replacer)) {
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const opt = Object.assign({
          intAsBigInt: false,
          keepSourceTokens: false,
          logLevel: "warn",
          prettyErrors: true,
          strict: true,
          stringKeys: false,
          uniqueKeys: true,
          version: "1.2"
        }, options);
        this.options = opt;
        let { version } = opt;
        if (options?._directives) {
          this.directives = options._directives.atDocument();
          if (this.directives.yaml.explicit)
            version = this.directives.yaml.version;
        } else
          this.directives = new directives.Directives({ version });
        this.setSchema(version, options);
        this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
      }
      clone() {
        const copy = Object.create(_Document.prototype, {
          [identity.NODE_TYPE]: { value: identity.DOC }
        });
        copy.commentBefore = this.commentBefore;
        copy.comment = this.comment;
        copy.errors = this.errors.slice();
        copy.warnings = this.warnings.slice();
        copy.options = Object.assign({}, this.options);
        if (this.directives)
          copy.directives = this.directives.clone();
        copy.schema = this.schema.clone();
        copy.contents = identity.isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      add(value) {
        if (assertCollection(this.contents))
          this.contents.add(value);
      }
      addIn(path2, value) {
        if (assertCollection(this.contents))
          this.contents.addIn(path2, value);
      }
      createAlias(node2, name) {
        if (!node2.anchor) {
          const prev = anchors.anchorNames(this);
          node2.anchor =
          !name || prev.has(name) ? anchors.findNewAnchor(name || "a", prev) : name;
        }
        return new Alias.Alias(node2.anchor);
      }
      createNode(value, replacer, options) {
        let _replacer = void 0;
        if (typeof replacer === "function") {
          value = replacer.call({ "": value }, "", value);
          _replacer = replacer;
        } else if (Array.isArray(replacer)) {
          const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
          const asStr = replacer.filter(keyToStr).map(String);
          if (asStr.length > 0)
            replacer = replacer.concat(asStr);
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const { aliasDuplicateObjects, anchorPrefix, flow: flow3, keepUndefined, onTagObj, tag } = options ?? {};
        const { onAnchor, setAnchors, sourceObjects } = anchors.createNodeAnchors(
          this,
          anchorPrefix || "a"
        );
        const ctx = {
          aliasDuplicateObjects: aliasDuplicateObjects ?? true,
          keepUndefined: keepUndefined ?? false,
          onAnchor,
          onTagObj,
          replacer: _replacer,
          schema: this.schema,
          sourceObjects
        };
        const node2 = createNode.createNode(value, tag, ctx);
        if (flow3 && identity.isCollection(node2))
          node2.flow = true;
        setAnchors();
        return node2;
      }
      createPair(key, value, options = {}) {
        const k = this.createNode(key, null, options);
        const v = this.createNode(value, null, options);
        return new Pair.Pair(k, v);
      }
      delete(key) {
        return assertCollection(this.contents) ? this.contents.delete(key) : false;
      }
      deleteIn(path2) {
        if (Collection.isEmptyPath(path2)) {
          if (this.contents == null)
            return false;
          this.contents = null;
          return true;
        }
        return assertCollection(this.contents) ? this.contents.deleteIn(path2) : false;
      }
      get(key, keepScalar) {
        return identity.isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
      }
      getIn(path2, keepScalar) {
        if (Collection.isEmptyPath(path2))
          return !keepScalar && identity.isScalar(this.contents) ? this.contents.value : this.contents;
        return identity.isCollection(this.contents) ? this.contents.getIn(path2, keepScalar) : void 0;
      }
      has(key) {
        return identity.isCollection(this.contents) ? this.contents.has(key) : false;
      }
      hasIn(path2) {
        if (Collection.isEmptyPath(path2))
          return this.contents !== void 0;
        return identity.isCollection(this.contents) ? this.contents.hasIn(path2) : false;
      }
      set(key, value) {
        if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, [key], value);
        } else if (assertCollection(this.contents)) {
          this.contents.set(key, value);
        }
      }
      setIn(path2, value) {
        if (Collection.isEmptyPath(path2)) {
          this.contents = value;
        } else if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, Array.from(path2), value);
        } else if (assertCollection(this.contents)) {
          this.contents.setIn(path2, value);
        }
      }
      setSchema(version, options = {}) {
        if (typeof version === "number")
          version = String(version);
        let opt;
        switch (version) {
          case "1.1":
            if (this.directives)
              this.directives.yaml.version = "1.1";
            else
              this.directives = new directives.Directives({ version: "1.1" });
            opt = { resolveKnownTags: false, schema: "yaml-1.1" };
            break;
          case "1.2":
          case "next":
            if (this.directives)
              this.directives.yaml.version = version;
            else
              this.directives = new directives.Directives({ version });
            opt = { resolveKnownTags: true, schema: "core" };
            break;
          case null:
            if (this.directives)
              delete this.directives;
            opt = null;
            break;
          default: {
            const sv = JSON.stringify(version);
            throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
          }
        }
        if (options.schema instanceof Object)
          this.schema = options.schema;
        else if (opt)
          this.schema = new Schema.Schema(Object.assign(opt, options));
        else
          throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
      }
      toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        const ctx = {
          anchors: new Map(),
          doc: this,
          keep: !json,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this.contents, jsonArg ?? "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
      toJSON(jsonArg, onAnchor) {
        return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
      }
      toString(options = {}) {
        if (this.errors.length > 0)
          throw new Error("Document with errors cannot be stringified");
        if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
          const s2 = JSON.stringify(options.indent);
          throw new Error(`"indent" option must be a positive integer, not ${s2}`);
        }
        return stringifyDocument.stringifyDocument(this, options);
      }
    };
    function assertCollection(contents) {
      if (identity.isCollection(contents))
        return true;
      throw new Error("Expected a YAML collection as document contents");
    }
    exports.Document = Document;
  }
});

var require_errors = __commonJS({
  "node_modules/yaml/dist/errors.js"(exports) {
    "use strict";
    var YAMLError = class extends Error {
      constructor(name, pos, code3, message) {
        super();
        this.name = name;
        this.code = code3;
        this.message = message;
        this.pos = pos;
      }
    };
    var YAMLParseError = class extends YAMLError {
      constructor(pos, code3, message) {
        super("YAMLParseError", pos, code3, message);
      }
    };
    var YAMLWarning = class extends YAMLError {
      constructor(pos, code3, message) {
        super("YAMLWarning", pos, code3, message);
      }
    };
    var prettifyError = (src, lc) => (error) => {
      if (error.pos[0] === -1)
        return;
      error.linePos = error.pos.map((pos) => lc.linePos(pos));
      const { line, col } = error.linePos[0];
      error.message += ` at line ${line}, column ${col}`;
      let ci = col - 1;
      let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
      if (ci >= 60 && lineStr.length > 80) {
        const trimStart = Math.min(ci - 39, lineStr.length - 79);
        lineStr = "\u2026" + lineStr.substring(trimStart);
        ci -= trimStart - 1;
      }
      if (lineStr.length > 80)
        lineStr = lineStr.substring(0, 79) + "\u2026";
      if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
        let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
        if (prev.length > 80)
          prev = prev.substring(0, 79) + "\u2026\n";
        lineStr = prev + lineStr;
      }
      if (/[^ ]/.test(lineStr)) {
        let count = 1;
        const end = error.linePos[1];
        if (end?.line === line && end.col > col) {
          count = Math.max(1, Math.min(end.col - col, 80 - ci));
        }
        const pointer = " ".repeat(ci) + "^".repeat(count);
        error.message += `:

${lineStr}
${pointer}
`;
      }
    };
    exports.YAMLError = YAMLError;
    exports.YAMLParseError = YAMLParseError;
    exports.YAMLWarning = YAMLWarning;
    exports.prettifyError = prettifyError;
  }
});

var require_resolve_props = __commonJS({
  "node_modules/yaml/dist/compose/resolve-props.js"(exports) {
    "use strict";
    function resolveProps(tokens, { flow: flow3, indicator, next, offset, onError, parentIndent, startOnNewline }) {
      let spaceBefore = false;
      let atNewline = startOnNewline;
      let hasSpace = startOnNewline;
      let comment2 = "";
      let commentSep = "";
      let hasNewline = false;
      let reqSpace = false;
      let tab = null;
      let anchor = null;
      let tag = null;
      let newlineAfterProp = null;
      let comma = null;
      let found = null;
      let start = null;
      for (const token of tokens) {
        if (reqSpace) {
          if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
            onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
          reqSpace = false;
        }
        if (tab) {
          if (atNewline && token.type !== "comment" && token.type !== "newline") {
            onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
          }
          tab = null;
        }
        switch (token.type) {
          case "space":
            if (!flow3 && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
              tab = token;
            }
            hasSpace = true;
            break;
          case "comment": {
            if (!hasSpace)
              onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const cb = token.source.substring(1) || " ";
            if (!comment2)
              comment2 = cb;
            else
              comment2 += commentSep + cb;
            commentSep = "";
            atNewline = false;
            break;
          }
          case "newline":
            if (atNewline) {
              if (comment2)
                comment2 += token.source;
              else if (!found || indicator !== "seq-item-ind")
                spaceBefore = true;
            } else
              commentSep += token.source;
            atNewline = true;
            hasNewline = true;
            if (anchor || tag)
              newlineAfterProp = token;
            hasSpace = true;
            break;
          case "anchor":
            if (anchor)
              onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
            if (token.source.endsWith(":"))
              onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
            anchor = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          case "tag": {
            if (tag)
              onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
            tag = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          }
          case indicator:
            if (anchor || tag)
              onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
            if (found)
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow3 ?? "collection"}`);
            found = token;
            atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
            hasSpace = false;
            break;
          case "comma":
            if (flow3) {
              if (comma)
                onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow3}`);
              comma = token;
              atNewline = false;
              hasSpace = false;
              break;
            }
          default:
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
            atNewline = false;
            hasSpace = false;
        }
      }
      const last = tokens[tokens.length - 1];
      const end = last ? last.offset + last.source.length : offset;
      if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
        onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      }
      if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      return {
        comma,
        found,
        spaceBefore,
        comment: comment2,
        hasNewline,
        anchor,
        tag,
        newlineAfterProp,
        end,
        start: start ?? end
      };
    }
    exports.resolveProps = resolveProps;
  }
});

var require_util_contains_newline = __commonJS({
  "node_modules/yaml/dist/compose/util-contains-newline.js"(exports) {
    "use strict";
    function containsNewline(key) {
      if (!key)
        return null;
      switch (key.type) {
        case "alias":
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          if (key.source.includes("\n"))
            return true;
          if (key.end) {
            for (const st of key.end)
              if (st.type === "newline")
                return true;
          }
          return false;
        case "flow-collection":
          for (const it of key.items) {
            for (const st of it.start)
              if (st.type === "newline")
                return true;
            if (it.sep) {
              for (const st of it.sep)
                if (st.type === "newline")
                  return true;
            }
            if (containsNewline(it.key) || containsNewline(it.value))
              return true;
          }
          return false;
        default:
          return true;
      }
    }
    exports.containsNewline = containsNewline;
  }
});

var require_util_flow_indent_check = __commonJS({
  "node_modules/yaml/dist/compose/util-flow-indent-check.js"(exports) {
    "use strict";
    var utilContainsNewline = require_util_contains_newline();
    function flowIndentCheck(indent2, fc, onError) {
      if (fc?.type === "flow-collection") {
        const end = fc.end[0];
        if (end.indent === indent2 && (end.source === "]" || end.source === "}") && utilContainsNewline.containsNewline(fc)) {
          const msg = "Flow end indicator should be more indented than parent";
          onError(end, "BAD_INDENT", msg, true);
        }
      }
    }
    exports.flowIndentCheck = flowIndentCheck;
  }
});

var require_util_map_includes = __commonJS({
  "node_modules/yaml/dist/compose/util-map-includes.js"(exports) {
    "use strict";
    var identity = require_identity();
    function mapIncludes(ctx, items, search2) {
      const { uniqueKeys } = ctx.options;
      if (uniqueKeys === false)
        return false;
      const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || identity.isScalar(a) && identity.isScalar(b) && a.value === b.value;
      return items.some((pair2) => isEqual(pair2.key, search2));
    }
    exports.mapIncludes = mapIncludes;
  }
});

var require_resolve_block_map = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-map.js"(exports) {
    "use strict";
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    var utilMapIncludes = require_util_map_includes();
    var startColMsg = "All mapping items must start at the same column";
    function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLMap.YAMLMap;
      const map3 = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      let offset = bm.offset;
      let commentEnd = null;
      for (const collItem of bm.items) {
        const { start, key, sep, value } = collItem;
        const keyProps = resolveProps.resolveProps(start, {
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: bm.indent,
          startOnNewline: true
        });
        const implicitKey = !keyProps.found;
        if (implicitKey) {
          if (key) {
            if (key.type === "block-seq")
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
            else if ("indent" in key && key.indent !== bm.indent)
              onError(offset, "BAD_INDENT", startColMsg);
          }
          if (!keyProps.anchor && !keyProps.tag && !sep) {
            commentEnd = keyProps.end;
            if (keyProps.comment) {
              if (map3.comment)
                map3.comment += "\n" + keyProps.comment;
              else
                map3.comment = keyProps.comment;
            }
            continue;
          }
          if (keyProps.newlineAfterProp || utilContainsNewline.containsNewline(key)) {
            onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
          }
        } else if (keyProps.found?.indent !== bm.indent) {
          onError(offset, "BAD_INDENT", startColMsg);
        }
        ctx.atKey = true;
        const keyStart = keyProps.end;
        const keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bm.indent, key, onError);
        ctx.atKey = false;
        if (utilMapIncludes.mapIncludes(ctx, map3.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        const valueProps = resolveProps.resolveProps(sep ?? [], {
          indicator: "map-value-ind",
          next: value,
          offset: keyNode.range[2],
          onError,
          parentIndent: bm.indent,
          startOnNewline: !key || key.type === "block-scalar"
        });
        offset = valueProps.end;
        if (valueProps.found) {
          if (implicitKey) {
            if (value?.type === "block-map" && !valueProps.hasNewline)
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
            if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
              onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
          if (ctx.schema.compat)
            utilFlowIndentCheck.flowIndentCheck(bm.indent, value, onError);
          offset = valueNode.range[2];
          const pair2 = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair2.srcToken = collItem;
          map3.items.push(pair2);
        } else {
          if (implicitKey)
            onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
          if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair2 = new Pair.Pair(keyNode);
          if (ctx.options.keepSourceTokens)
            pair2.srcToken = collItem;
          map3.items.push(pair2);
        }
      }
      if (commentEnd && commentEnd < offset)
        onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
      map3.range = [bm.offset, offset, commentEnd ?? offset];
      return map3;
    }
    exports.resolveBlockMap = resolveBlockMap;
  }
});

var require_resolve_block_seq = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-seq.js"(exports) {
    "use strict";
    var YAMLSeq = require_YAMLSeq();
    var resolveProps = require_resolve_props();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLSeq.YAMLSeq;
      const seq = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = bs.offset;
      let commentEnd = null;
      for (const { start, value } of bs.items) {
        const props = resolveProps.resolveProps(start, {
          indicator: "seq-item-ind",
          next: value,
          offset,
          onError,
          parentIndent: bs.indent,
          startOnNewline: true
        });
        if (!props.found) {
          if (props.anchor || props.tag || value) {
            if (value?.type === "block-seq")
              onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
            else
              onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
          } else {
            commentEnd = props.end;
            if (props.comment)
              seq.comment = props.comment;
            continue;
          }
        }
        const node2 = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bs.indent, value, onError);
        offset = node2.range[2];
        seq.items.push(node2);
      }
      seq.range = [bs.offset, offset, commentEnd ?? offset];
      return seq;
    }
    exports.resolveBlockSeq = resolveBlockSeq;
  }
});

var require_resolve_end = __commonJS({
  "node_modules/yaml/dist/compose/resolve-end.js"(exports) {
    "use strict";
    function resolveEnd(end, offset, reqSpace, onError) {
      let comment2 = "";
      if (end) {
        let hasSpace = false;
        let sep = "";
        for (const token of end) {
          const { source, type } = token;
          switch (type) {
            case "space":
              hasSpace = true;
              break;
            case "comment": {
              if (reqSpace && !hasSpace)
                onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
              const cb = source.substring(1) || " ";
              if (!comment2)
                comment2 = cb;
              else
                comment2 += sep + cb;
              sep = "";
              break;
            }
            case "newline":
              if (comment2)
                sep += source;
              hasSpace = true;
              break;
            default:
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
          }
          offset += source.length;
        }
      }
      return { comment: comment2, offset };
    }
    exports.resolveEnd = resolveEnd;
  }
});

var require_resolve_flow_collection = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilMapIncludes = require_util_map_includes();
    var blockMsg = "Block collections are not allowed within flow collections";
    var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
    function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
      const isMap = fc.start.source === "{";
      const fcName = isMap ? "flow map" : "flow sequence";
      const NodeClass = tag?.nodeClass ?? (isMap ? YAMLMap.YAMLMap : YAMLSeq.YAMLSeq);
      const coll = new NodeClass(ctx.schema);
      coll.flow = true;
      const atRoot = ctx.atRoot;
      if (atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = fc.offset + fc.start.source.length;
      for (let i = 0; i < fc.items.length; ++i) {
        const collItem = fc.items[i];
        const { start, key, sep, value } = collItem;
        const props = resolveProps.resolveProps(start, {
          flow: fcName,
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: fc.indent,
          startOnNewline: false
        });
        if (!props.found) {
          if (!props.anchor && !props.tag && !sep && !value) {
            if (i === 0 && props.comma)
              onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
            else if (i < fc.items.length - 1)
              onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
            if (props.comment) {
              if (coll.comment)
                coll.comment += "\n" + props.comment;
              else
                coll.comment = props.comment;
            }
            offset = props.end;
            continue;
          }
          if (!isMap && ctx.options.strict && utilContainsNewline.containsNewline(key))
            onError(
              key,
              "MULTILINE_IMPLICIT_KEY",
              "Implicit keys of flow sequence pairs need to be on a single line"
            );
        }
        if (i === 0) {
          if (props.comma)
            onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        } else {
          if (!props.comma)
            onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
          if (props.comment) {
            let prevItemComment = "";
            loop: for (const st of start) {
              switch (st.type) {
                case "comma":
                case "space":
                  break;
                case "comment":
                  prevItemComment = st.source.substring(1);
                  break loop;
                default:
                  break loop;
              }
            }
            if (prevItemComment) {
              let prev = coll.items[coll.items.length - 1];
              if (identity.isPair(prev))
                prev = prev.value ?? prev.key;
              if (prev.comment)
                prev.comment += "\n" + prevItemComment;
              else
                prev.comment = prevItemComment;
              props.comment = props.comment.substring(prevItemComment.length + 1);
            }
          }
        }
        if (!isMap && !sep && !props.found) {
          const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
          coll.items.push(valueNode);
          offset = valueNode.range[2];
          if (isBlock(value))
            onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
        } else {
          ctx.atKey = true;
          const keyStart = props.end;
          const keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
          if (isBlock(key))
            onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
          ctx.atKey = false;
          const valueProps = resolveProps.resolveProps(sep ?? [], {
            flow: fcName,
            indicator: "map-value-ind",
            next: value,
            offset: keyNode.range[2],
            onError,
            parentIndent: fc.indent,
            startOnNewline: false
          });
          if (valueProps.found) {
            if (!isMap && !props.found && ctx.options.strict) {
              if (sep)
                for (const st of sep) {
                  if (st === valueProps.found)
                    break;
                  if (st.type === "newline") {
                    onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                    break;
                  }
                }
              if (props.start < valueProps.found.offset - 1024)
                onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
            }
          } else if (value) {
            if ("source" in value && value.source?.[0] === ":")
              onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
            else
              onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
          if (valueNode) {
            if (isBlock(value))
              onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
          } else if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair2 = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair2.srcToken = collItem;
          if (isMap) {
            const map3 = coll;
            if (utilMapIncludes.mapIncludes(ctx, map3.items, keyNode))
              onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
            map3.items.push(pair2);
          } else {
            const map3 = new YAMLMap.YAMLMap(ctx.schema);
            map3.flow = true;
            map3.items.push(pair2);
            const endRange = (valueNode ?? keyNode).range;
            map3.range = [keyNode.range[0], endRange[1], endRange[2]];
            coll.items.push(map3);
          }
          offset = valueNode ? valueNode.range[2] : valueProps.end;
        }
      }
      const expectedEnd = isMap ? "}" : "]";
      const [ce, ...ee] = fc.end;
      let cePos = offset;
      if (ce?.source === expectedEnd)
        cePos = ce.offset + ce.source.length;
      else {
        const name = fcName[0].toUpperCase() + fcName.substring(1);
        const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
        onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
        if (ce && ce.source.length !== 1)
          ee.unshift(ce);
      }
      if (ee.length > 0) {
        const end = resolveEnd.resolveEnd(ee, cePos, ctx.options.strict, onError);
        if (end.comment) {
          if (coll.comment)
            coll.comment += "\n" + end.comment;
          else
            coll.comment = end.comment;
        }
        coll.range = [fc.offset, cePos, end.offset];
      } else {
        coll.range = [fc.offset, cePos, cePos];
      }
      return coll;
    }
    exports.resolveFlowCollection = resolveFlowCollection;
  }
});

var require_compose_collection = __commonJS({
  "node_modules/yaml/dist/compose/compose-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveBlockMap = require_resolve_block_map();
    var resolveBlockSeq = require_resolve_block_seq();
    var resolveFlowCollection = require_resolve_flow_collection();
    function resolveCollection(CN, ctx, token, onError, tagName, tag) {
      const coll = token.type === "block-map" ? resolveBlockMap.resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq.resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection.resolveFlowCollection(CN, ctx, token, onError, tag);
      const Coll = coll.constructor;
      if (tagName === "!" || tagName === Coll.tagName) {
        coll.tag = Coll.tagName;
        return coll;
      }
      if (tagName)
        coll.tag = tagName;
      return coll;
    }
    function composeCollection(CN, ctx, token, props, onError) {
      const tagToken = props.tag;
      const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
      if (token.type === "block-seq") {
        const { anchor, newlineAfterProp: nl } = props;
        const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
        if (lastProp && (!nl || nl.offset < lastProp.offset)) {
          const message = "Missing newline after block sequence props";
          onError(lastProp, "MISSING_CHAR", message);
        }
      }
      const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
      if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.YAMLSeq.tagName && expType === "seq") {
        return resolveCollection(CN, ctx, token, onError, tagName);
      }
      let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
      if (!tag) {
        const kt = ctx.schema.knownTags[tagName];
        if (kt?.collection === expType) {
          ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
          tag = kt;
        } else {
          if (kt) {
            onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
          } else {
            onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
          }
          return resolveCollection(CN, ctx, token, onError, tagName);
        }
      }
      const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
      const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
      const node2 = identity.isNode(res) ? res : new Scalar.Scalar(res);
      node2.range = coll.range;
      node2.tag = tagName;
      if (tag?.format)
        node2.format = tag.format;
      return node2;
    }
    exports.composeCollection = composeCollection;
  }
});

var require_resolve_block_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function resolveBlockScalar(ctx, scalar, onError) {
      const start = scalar.offset;
      const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
      if (!header)
        return { value: "", type: null, comment: "", range: [start, start, start] };
      const type = header.mode === ">" ? Scalar.Scalar.BLOCK_FOLDED : Scalar.Scalar.BLOCK_LITERAL;
      const lines = scalar.source ? splitLines(scalar.source) : [];
      let chompStart = lines.length;
      for (let i = lines.length - 1; i >= 0; --i) {
        const content3 = lines[i][1];
        if (content3 === "" || content3 === "\r")
          chompStart = i;
        else
          break;
      }
      if (chompStart === 0) {
        const value2 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
        let end2 = start + header.length;
        if (scalar.source)
          end2 += scalar.source.length;
        return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
      }
      let trimIndent = scalar.indent + header.indent;
      let offset = scalar.offset + header.length;
      let contentStart = 0;
      for (let i = 0; i < chompStart; ++i) {
        const [indent2, content3] = lines[i];
        if (content3 === "" || content3 === "\r") {
          if (header.indent === 0 && indent2.length > trimIndent)
            trimIndent = indent2.length;
        } else {
          if (indent2.length < trimIndent) {
            const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
            onError(offset + indent2.length, "MISSING_CHAR", message);
          }
          if (header.indent === 0)
            trimIndent = indent2.length;
          contentStart = i;
          if (trimIndent === 0 && !ctx.atRoot) {
            const message = "Block scalar values in collections must be indented";
            onError(offset, "BAD_INDENT", message);
          }
          break;
        }
        offset += indent2.length + content3.length + 1;
      }
      for (let i = lines.length - 1; i >= chompStart; --i) {
        if (lines[i][0].length > trimIndent)
          chompStart = i + 1;
      }
      let value = "";
      let sep = "";
      let prevMoreIndented = false;
      for (let i = 0; i < contentStart; ++i)
        value += lines[i][0].slice(trimIndent) + "\n";
      for (let i = contentStart; i < chompStart; ++i) {
        let [indent2, content3] = lines[i];
        offset += indent2.length + content3.length + 1;
        const crlf = content3[content3.length - 1] === "\r";
        if (crlf)
          content3 = content3.slice(0, -1);
        if (content3 && indent2.length < trimIndent) {
          const src = header.indent ? "explicit indentation indicator" : "first line";
          const message = `Block scalar lines must not be less indented than their ${src}`;
          onError(offset - content3.length - (crlf ? 2 : 1), "BAD_INDENT", message);
          indent2 = "";
        }
        if (type === Scalar.Scalar.BLOCK_LITERAL) {
          value += sep + indent2.slice(trimIndent) + content3;
          sep = "\n";
        } else if (indent2.length > trimIndent || content3[0] === "	") {
          if (sep === " ")
            sep = "\n";
          else if (!prevMoreIndented && sep === "\n")
            sep = "\n\n";
          value += sep + indent2.slice(trimIndent) + content3;
          sep = "\n";
          prevMoreIndented = true;
        } else if (content3 === "") {
          if (sep === "\n")
            value += "\n";
          else
            sep = "\n";
        } else {
          value += sep + content3;
          sep = " ";
          prevMoreIndented = false;
        }
      }
      switch (header.chomp) {
        case "-":
          break;
        case "+":
          for (let i = chompStart; i < lines.length; ++i)
            value += "\n" + lines[i][0].slice(trimIndent);
          if (value[value.length - 1] !== "\n")
            value += "\n";
          break;
        default:
          value += "\n";
      }
      const end = start + header.length + scalar.source.length;
      return { value, type, comment: header.comment, range: [start, end, end] };
    }
    function parseBlockScalarHeader({ offset, props }, strict, onError) {
      if (props[0].type !== "block-scalar-header") {
        onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
        return null;
      }
      const { source } = props[0];
      const mode = source[0];
      let indent2 = 0;
      let chomp = "";
      let error = -1;
      for (let i = 1; i < source.length; ++i) {
        const ch = source[i];
        if (!chomp && (ch === "-" || ch === "+"))
          chomp = ch;
        else {
          const n = Number(ch);
          if (!indent2 && n)
            indent2 = n;
          else if (error === -1)
            error = offset + i;
        }
      }
      if (error !== -1)
        onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
      let hasSpace = false;
      let comment2 = "";
      let length = source.length;
      for (let i = 1; i < props.length; ++i) {
        const token = props[i];
        switch (token.type) {
          case "space":
            hasSpace = true;
          case "newline":
            length += token.source.length;
            break;
          case "comment":
            if (strict && !hasSpace) {
              const message = "Comments must be separated from other tokens by white space characters";
              onError(token, "MISSING_CHAR", message);
            }
            length += token.source.length;
            comment2 = token.source.substring(1);
            break;
          case "error":
            onError(token, "UNEXPECTED_TOKEN", token.message);
            length += token.source.length;
            break;
          default: {
            const message = `Unexpected token in block scalar header: ${token.type}`;
            onError(token, "UNEXPECTED_TOKEN", message);
            const ts = token.source;
            if (ts && typeof ts === "string")
              length += ts.length;
          }
        }
      }
      return { mode, indent: indent2, chomp, comment: comment2, length };
    }
    function splitLines(source) {
      const split = source.split(/\n( *)/);
      const first = split[0];
      const m = first.match(/^( *)/);
      const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
      const lines = [line0];
      for (let i = 1; i < split.length; i += 2)
        lines.push([split[i], split[i + 1]]);
      return lines;
    }
    exports.resolveBlockScalar = resolveBlockScalar;
  }
});

var require_resolve_flow_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var resolveEnd = require_resolve_end();
    function resolveFlowScalar(scalar, strict, onError) {
      const { offset, type, source, end } = scalar;
      let _type;
      let value;
      const _onError = (rel, code3, msg) => onError(offset + rel, code3, msg);
      switch (type) {
        case "scalar":
          _type = Scalar.Scalar.PLAIN;
          value = plainValue(source, _onError);
          break;
        case "single-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_SINGLE;
          value = singleQuotedValue(source, _onError);
          break;
        case "double-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_DOUBLE;
          value = doubleQuotedValue(source, _onError);
          break;
        default:
          onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
          return {
            value: "",
            type: null,
            comment: "",
            range: [offset, offset + source.length, offset + source.length]
          };
      }
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, strict, onError);
      return {
        value,
        type: _type,
        comment: re.comment,
        range: [offset, valueEnd, re.offset]
      };
    }
    function plainValue(source, onError) {
      let badChar = "";
      switch (source[0]) {
        case "	":
          badChar = "a tab character";
          break;
        case ",":
          badChar = "flow indicator character ,";
          break;
        case "%":
          badChar = "directive indicator character %";
          break;
        case "|":
        case ">": {
          badChar = `block scalar indicator ${source[0]}`;
          break;
        }
        case "@":
        case "`": {
          badChar = `reserved character ${source[0]}`;
          break;
        }
      }
      if (badChar)
        onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
      return unfoldLines(source);
    }
    function singleQuotedValue(source, onError) {
      if (source[source.length - 1] !== "'" || source.length === 1)
        onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
      return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
    }
    function unfoldLines(source) {
      const line = /(.*?)\r?\n/sy;
      let match = line.exec(source);
      if (!match)
        return source;
      let trimEnd, trimBoth;
      try {
        trimEnd = new RegExp("(?<![ 	])[ 	]+$");
        trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
      } catch {
        trimEnd = /[ \t]+$/;
        trimBoth = /^[ \t]+|[ \t]+$/g;
      }
      let res = match[1].replace(trimEnd, "");
      let sep = " ";
      let pos = line.lastIndex;
      while (match = line.exec(source)) {
        const lm = match[1].replace(trimBoth, "");
        if (lm === "") {
          if (sep === "\n")
            res += sep;
          else
            sep = "\n";
        } else {
          res += sep + lm;
          sep = " ";
        }
        pos = line.lastIndex;
      }
      const last = /[ \t]*(.*)/sy;
      last.lastIndex = pos;
      match = last.exec(source);
      return res + sep + (match?.[1] ?? "");
    }
    function doubleQuotedValue(source, onError) {
      let res = "";
      for (let i = 1; i < source.length - 1; ++i) {
        const ch = source[i];
        if (ch === "\r" && source[i + 1] === "\n")
          continue;
        if (ch === "\n") {
          const { fold, offset } = foldNewline(source, i);
          res += fold;
          i = offset;
        } else if (ch === "\\") {
          let next = source[++i];
          const cc = escapeCodes[next];
          if (cc)
            res += cc;
          else if (next === "\n") {
            next = source[i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "\r" && source[i + 1] === "\n") {
            next = source[++i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "x" || next === "u" || next === "U") {
            const length = next === "x" ? 2 : next === "u" ? 4 : 8;
            res += parseCharCode(source, i + 1, length, onError);
            i += length;
          } else {
            const raw = source.substr(i - 1, 2);
            onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
            res += raw;
          }
        } else if (ch === " " || ch === "	") {
          const wsStart = i;
          let next = source[i + 1];
          while (next === " " || next === "	")
            next = source[++i + 1];
          if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
            res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
        } else {
          res += ch;
        }
      }
      if (source[source.length - 1] !== '"' || source.length === 1)
        onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
      return res;
    }
    function foldNewline(source, offset) {
      let fold = "";
      let ch = source[offset + 1];
      while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
        if (ch === "\r" && source[offset + 2] !== "\n")
          break;
        if (ch === "\n")
          fold += "\n";
        offset += 1;
        ch = source[offset + 1];
      }
      if (!fold)
        fold = " ";
      return { fold, offset };
    }
    var escapeCodes = {
      "0": "\0",
      a: "\x07",
      b: "\b",
      e: "\x1B",
      f: "\f",
      n: "\n",
      r: "\r",
      t: "	",
      v: "\v",
      N: "\x85",
      _: "\xA0",
      L: "\u2028",
      P: "\u2029",
      " ": " ",
      '"': '"',
      "/": "/",
      "\\": "\\",
      "	": "	"
    };
    function parseCharCode(source, offset, length, onError) {
      const cc = source.substr(offset, length);
      const ok3 = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
      const code3 = ok3 ? parseInt(cc, 16) : NaN;
      try {
        return String.fromCodePoint(code3);
      } catch {
        const raw = source.substr(offset - 2, length + 2);
        onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        return raw;
      }
    }
    exports.resolveFlowScalar = resolveFlowScalar;
  }
});

var require_compose_scalar = __commonJS({
  "node_modules/yaml/dist/compose/compose-scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    function composeScalar(ctx, token, tagToken, onError) {
      const { value, type, comment: comment2, range } = token.type === "block-scalar" ? resolveBlockScalar.resolveBlockScalar(ctx, token, onError) : resolveFlowScalar.resolveFlowScalar(token, ctx.options.strict, onError);
      const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
      let tag;
      if (ctx.options.stringKeys && ctx.atKey) {
        tag = ctx.schema[identity.SCALAR];
      } else if (tagName)
        tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
      else if (token.type === "scalar")
        tag = findScalarTagByTest(ctx, value, token, onError);
      else
        tag = ctx.schema[identity.SCALAR];
      let scalar;
      try {
        const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
        scalar = identity.isScalar(res) ? res : new Scalar.Scalar(res);
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
        scalar = new Scalar.Scalar(value);
      }
      scalar.range = range;
      scalar.source = value;
      if (type)
        scalar.type = type;
      if (tagName)
        scalar.tag = tagName;
      if (tag.format)
        scalar.format = tag.format;
      if (comment2)
        scalar.comment = comment2;
      return scalar;
    }
    function findScalarTagByName(schema, value, tagName, tagToken, onError) {
      if (tagName === "!")
        return schema[identity.SCALAR];
      const matchWithTest = [];
      for (const tag of schema.tags) {
        if (!tag.collection && tag.tag === tagName) {
          if (tag.default && tag.test)
            matchWithTest.push(tag);
          else
            return tag;
        }
      }
      for (const tag of matchWithTest)
        if (tag.test?.test(value))
          return tag;
      const kt = schema.knownTags[tagName];
      if (kt && !kt.collection) {
        schema.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
        return kt;
      }
      onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
      return schema[identity.SCALAR];
    }
    function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
      const tag = schema.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema[identity.SCALAR];
      if (schema.compat) {
        const compat = schema.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema[identity.SCALAR];
        if (tag.tag !== compat.tag) {
          const ts = directives.tagString(tag.tag);
          const cs = directives.tagString(compat.tag);
          const msg = `Value may be parsed as either ${ts} or ${cs}`;
          onError(token, "TAG_RESOLVE_FAILED", msg, true);
        }
      }
      return tag;
    }
    exports.composeScalar = composeScalar;
  }
});

var require_util_empty_scalar_position = __commonJS({
  "node_modules/yaml/dist/compose/util-empty-scalar-position.js"(exports) {
    "use strict";
    function emptyScalarPosition(offset, before, pos) {
      if (before) {
        pos ?? (pos = before.length);
        for (let i = pos - 1; i >= 0; --i) {
          let st = before[i];
          switch (st.type) {
            case "space":
            case "comment":
            case "newline":
              offset -= st.source.length;
              continue;
          }
          st = before[++i];
          while (st?.type === "space") {
            offset += st.source.length;
            st = before[++i];
          }
          break;
        }
      }
      return offset;
    }
    exports.emptyScalarPosition = emptyScalarPosition;
  }
});

var require_compose_node = __commonJS({
  "node_modules/yaml/dist/compose/compose-node.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var composeCollection = require_compose_collection();
    var composeScalar = require_compose_scalar();
    var resolveEnd = require_resolve_end();
    var utilEmptyScalarPosition = require_util_empty_scalar_position();
    var CN = { composeNode, composeEmptyNode };
    function composeNode(ctx, token, props, onError) {
      const atKey = ctx.atKey;
      const { spaceBefore, comment: comment2, anchor, tag } = props;
      let node2;
      let isSrcToken = true;
      switch (token.type) {
        case "alias":
          node2 = composeAlias(ctx, token, onError);
          if (anchor || tag)
            onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
          break;
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "block-scalar":
          node2 = composeScalar.composeScalar(ctx, token, tag, onError);
          if (anchor)
            node2.anchor = anchor.source.substring(1);
          break;
        case "block-map":
        case "block-seq":
        case "flow-collection":
          try {
            node2 = composeCollection.composeCollection(CN, ctx, token, props, onError);
            if (anchor)
              node2.anchor = anchor.source.substring(1);
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            onError(token, "RESOURCE_EXHAUSTION", message);
          }
          break;
        default: {
          const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
          onError(token, "UNEXPECTED_TOKEN", message);
          isSrcToken = false;
        }
      }
      node2 ?? (node2 = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
      if (anchor && node2.anchor === "")
        onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      if (atKey && ctx.options.stringKeys && (!identity.isScalar(node2) || typeof node2.value !== "string" || node2.tag && node2.tag !== "tag:yaml.org,2002:str")) {
        const msg = "With stringKeys, all keys must be strings";
        onError(tag ?? token, "NON_STRING_KEY", msg);
      }
      if (spaceBefore)
        node2.spaceBefore = true;
      if (comment2) {
        if (token.type === "scalar" && token.source === "")
          node2.comment = comment2;
        else
          node2.commentBefore = comment2;
      }
      if (ctx.options.keepSourceTokens && isSrcToken)
        node2.srcToken = token;
      return node2;
    }
    function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment: comment2, anchor, tag, end }, onError) {
      const token = {
        type: "scalar",
        offset: utilEmptyScalarPosition.emptyScalarPosition(offset, before, pos),
        indent: -1,
        source: ""
      };
      const node2 = composeScalar.composeScalar(ctx, token, tag, onError);
      if (anchor) {
        node2.anchor = anchor.source.substring(1);
        if (node2.anchor === "")
          onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      }
      if (spaceBefore)
        node2.spaceBefore = true;
      if (comment2) {
        node2.comment = comment2;
        node2.range[2] = end;
      }
      return node2;
    }
    function composeAlias({ options }, { offset, source, end }, onError) {
      const alias = new Alias.Alias(source.substring(1));
      if (alias.source === "")
        onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
      if (alias.source.endsWith(":"))
        onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, options.strict, onError);
      alias.range = [offset, valueEnd, re.offset];
      if (re.comment)
        alias.comment = re.comment;
      return alias;
    }
    exports.composeEmptyNode = composeEmptyNode;
    exports.composeNode = composeNode;
  }
});

var require_compose_doc = __commonJS({
  "node_modules/yaml/dist/compose/compose-doc.js"(exports) {
    "use strict";
    var Document = require_Document();
    var composeNode = require_compose_node();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    function composeDoc(options, directives, { offset, start, value, end }, onError) {
      const opts = Object.assign({ _directives: directives }, options);
      const doc = new Document.Document(void 0, opts);
      const ctx = {
        atKey: false,
        atRoot: true,
        directives: doc.directives,
        options: doc.options,
        schema: doc.schema
      };
      const props = resolveProps.resolveProps(start, {
        indicator: "doc-start",
        next: value ?? end?.[0],
        offset,
        onError,
        parentIndent: 0,
        startOnNewline: true
      });
      if (props.found) {
        doc.directives.docStart = true;
        if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
          onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
      }
      doc.contents = value ? composeNode.composeNode(ctx, value, props, onError) : composeNode.composeEmptyNode(ctx, props.end, start, null, props, onError);
      const contentEnd = doc.contents.range[2];
      const re = resolveEnd.resolveEnd(end, contentEnd, false, onError);
      if (re.comment)
        doc.comment = re.comment;
      doc.range = [offset, contentEnd, re.offset];
      return doc;
    }
    exports.composeDoc = composeDoc;
  }
});

var require_composer = __commonJS({
  "node_modules/yaml/dist/compose/composer.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var directives = require_directives();
    var Document = require_Document();
    var errors = require_errors();
    var identity = require_identity();
    var composeDoc = require_compose_doc();
    var resolveEnd = require_resolve_end();
    function getErrorPos(src) {
      if (typeof src === "number")
        return [src, src + 1];
      if (Array.isArray(src))
        return src.length === 2 ? src : [src[0], src[1]];
      const { offset, source } = src;
      return [offset, offset + (typeof source === "string" ? source.length : 1)];
    }
    function parsePrelude(prelude) {
      let comment2 = "";
      let atComment = false;
      let afterEmptyLine = false;
      for (let i = 0; i < prelude.length; ++i) {
        const source = prelude[i];
        switch (source[0]) {
          case "#":
            comment2 += (comment2 === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
            atComment = true;
            afterEmptyLine = false;
            break;
          case "%":
            if (prelude[i + 1]?.[0] !== "#")
              i += 1;
            atComment = false;
            break;
          default:
            if (!atComment)
              afterEmptyLine = true;
            atComment = false;
        }
      }
      return { comment: comment2, afterEmptyLine };
    }
    var Composer = class {
      constructor(options = {}) {
        this.doc = null;
        this.atDirectives = false;
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
        this.onError = (source, code3, message, warning) => {
          const pos = getErrorPos(source);
          if (warning)
            this.warnings.push(new errors.YAMLWarning(pos, code3, message));
          else
            this.errors.push(new errors.YAMLParseError(pos, code3, message));
        };
        this.directives = new directives.Directives({ version: options.version || "1.2" });
        this.options = options;
      }
      decorate(doc, afterDoc) {
        const { comment: comment2, afterEmptyLine } = parsePrelude(this.prelude);
        if (comment2) {
          const dc = doc.contents;
          if (afterDoc) {
            doc.comment = doc.comment ? `${doc.comment}
${comment2}` : comment2;
          } else if (afterEmptyLine || doc.directives.docStart || !dc) {
            doc.commentBefore = comment2;
          } else if (identity.isCollection(dc) && !dc.flow && dc.items.length > 0) {
            let it = dc.items[0];
            if (identity.isPair(it))
              it = it.key;
            const cb = it.commentBefore;
            it.commentBefore = cb ? `${comment2}
${cb}` : comment2;
          } else {
            const cb = dc.commentBefore;
            dc.commentBefore = cb ? `${comment2}
${cb}` : comment2;
          }
        }
        if (afterDoc) {
          for (let i = 0; i < this.errors.length; ++i)
            doc.errors.push(this.errors[i]);
          for (let i = 0; i < this.warnings.length; ++i)
            doc.warnings.push(this.warnings[i]);
        } else {
          doc.errors = this.errors;
          doc.warnings = this.warnings;
        }
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
      }
      streamInfo() {
        return {
          comment: parsePrelude(this.prelude).comment,
          directives: this.directives,
          errors: this.errors,
          warnings: this.warnings
        };
      }
      *compose(tokens, forceDoc = false, endOffset = -1) {
        for (const token of tokens)
          yield* this.next(token);
        yield* this.end(forceDoc, endOffset);
      }
      *next(token) {
        if (node_process.env.LOG_STREAM)
          console.dir(token, { depth: null });
        switch (token.type) {
          case "directive":
            this.directives.add(token.source, (offset, message, warning) => {
              const pos = getErrorPos(token);
              pos[0] += offset;
              this.onError(pos, "BAD_DIRECTIVE", message, warning);
            });
            this.prelude.push(token.source);
            this.atDirectives = true;
            break;
          case "document": {
            const doc = composeDoc.composeDoc(this.options, this.directives, token, this.onError);
            if (this.atDirectives && !doc.directives.docStart)
              this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
            this.decorate(doc, false);
            if (this.doc)
              yield this.doc;
            this.doc = doc;
            this.atDirectives = false;
            break;
          }
          case "byte-order-mark":
          case "space":
            break;
          case "comment":
          case "newline":
            this.prelude.push(token.source);
            break;
          case "error": {
            const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
            const error = new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
            if (this.atDirectives || !this.doc)
              this.errors.push(error);
            else
              this.doc.errors.push(error);
            break;
          }
          case "doc-end": {
            if (!this.doc) {
              const msg = "Unexpected doc-end without preceding document";
              this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
              break;
            }
            this.doc.directives.docEnd = true;
            const end = resolveEnd.resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
            this.decorate(this.doc, true);
            if (end.comment) {
              const dc = this.doc.comment;
              this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
            }
            this.doc.range[2] = end.offset;
            break;
          }
          default:
            this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
        }
      }
      *end(forceDoc = false, endOffset = -1) {
        if (this.doc) {
          this.decorate(this.doc, true);
          yield this.doc;
          this.doc = null;
        } else if (forceDoc) {
          const opts = Object.assign({ _directives: this.directives }, this.options);
          const doc = new Document.Document(void 0, opts);
          if (this.atDirectives)
            this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
          doc.range = [0, endOffset, endOffset];
          this.decorate(doc, false);
          yield doc;
        }
      }
    };
    exports.Composer = Composer;
  }
});

var require_cst_scalar = __commonJS({
  "node_modules/yaml/dist/parse/cst-scalar.js"(exports) {
    "use strict";
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    var errors = require_errors();
    var stringifyString = require_stringifyString();
    function resolveAsScalar(token, strict = true, onError) {
      if (token) {
        const _onError = (pos, code3, message) => {
          const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
          if (onError)
            onError(offset, code3, message);
          else
            throw new errors.YAMLParseError([offset, offset + 1], code3, message);
        };
        switch (token.type) {
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return resolveFlowScalar.resolveFlowScalar(token, strict, _onError);
          case "block-scalar":
            return resolveBlockScalar.resolveBlockScalar({ options: { strict } }, token, _onError);
        }
      }
      return null;
    }
    function createScalarToken(value, context) {
      const { implicitKey = false, indent: indent2, inFlow = false, offset = -1, type = "PLAIN" } = context;
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey,
        indent: indent2 > 0 ? " ".repeat(indent2) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      const end = context.end ?? [
        { type: "newline", offset: -1, indent: indent2, source: "\n" }
      ];
      switch (source[0]) {
        case "|":
        case ">": {
          const he = source.indexOf("\n");
          const head = source.substring(0, he);
          const body = source.substring(he + 1) + "\n";
          const props = [
            { type: "block-scalar-header", offset, indent: indent2, source: head }
          ];
          if (!addEndtoBlockProps(props, end))
            props.push({ type: "newline", offset: -1, indent: indent2, source: "\n" });
          return { type: "block-scalar", offset, indent: indent2, props, source: body };
        }
        case '"':
          return { type: "double-quoted-scalar", offset, indent: indent2, source, end };
        case "'":
          return { type: "single-quoted-scalar", offset, indent: indent2, source, end };
        default:
          return { type: "scalar", offset, indent: indent2, source, end };
      }
    }
    function setScalarValue(token, value, context = {}) {
      let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
      let indent2 = "indent" in token ? token.indent : null;
      if (afterKey && typeof indent2 === "number")
        indent2 += 2;
      if (!type)
        switch (token.type) {
          case "single-quoted-scalar":
            type = "QUOTE_SINGLE";
            break;
          case "double-quoted-scalar":
            type = "QUOTE_DOUBLE";
            break;
          case "block-scalar": {
            const header = token.props[0];
            if (header.type !== "block-scalar-header")
              throw new Error("Invalid block scalar header");
            type = header.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
            break;
          }
          default:
            type = "PLAIN";
        }
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey: implicitKey || indent2 === null,
        indent: indent2 !== null && indent2 > 0 ? " ".repeat(indent2) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      switch (source[0]) {
        case "|":
        case ">":
          setBlockScalarValue(token, source);
          break;
        case '"':
          setFlowScalarValue(token, source, "double-quoted-scalar");
          break;
        case "'":
          setFlowScalarValue(token, source, "single-quoted-scalar");
          break;
        default:
          setFlowScalarValue(token, source, "scalar");
      }
    }
    function setBlockScalarValue(token, source) {
      const he = source.indexOf("\n");
      const head = source.substring(0, he);
      const body = source.substring(he + 1) + "\n";
      if (token.type === "block-scalar") {
        const header = token.props[0];
        if (header.type !== "block-scalar-header")
          throw new Error("Invalid block scalar header");
        header.source = head;
        token.source = body;
      } else {
        const { offset } = token;
        const indent2 = "indent" in token ? token.indent : -1;
        const props = [
          { type: "block-scalar-header", offset, indent: indent2, source: head }
        ];
        if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0))
          props.push({ type: "newline", offset: -1, indent: indent2, source: "\n" });
        for (const key of Object.keys(token))
          if (key !== "type" && key !== "offset")
            delete token[key];
        Object.assign(token, { type: "block-scalar", indent: indent2, props, source: body });
      }
    }
    function addEndtoBlockProps(props, end) {
      if (end)
        for (const st of end)
          switch (st.type) {
            case "space":
            case "comment":
              props.push(st);
              break;
            case "newline":
              props.push(st);
              return true;
          }
      return false;
    }
    function setFlowScalarValue(token, source, type) {
      switch (token.type) {
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          token.type = type;
          token.source = source;
          break;
        case "block-scalar": {
          const end = token.props.slice(1);
          let oa = source.length;
          if (token.props[0].type === "block-scalar-header")
            oa -= token.props[0].source.length;
          for (const tok of end)
            tok.offset += oa;
          delete token.props;
          Object.assign(token, { type, source, end });
          break;
        }
        case "block-map":
        case "block-seq": {
          const offset = token.offset + source.length;
          const nl = { type: "newline", offset, indent: token.indent, source: "\n" };
          delete token.items;
          Object.assign(token, { type, source, end: [nl] });
          break;
        }
        default: {
          const indent2 = "indent" in token ? token.indent : -1;
          const end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
          for (const key of Object.keys(token))
            if (key !== "type" && key !== "offset")
              delete token[key];
          Object.assign(token, { type, indent: indent2, source, end });
        }
      }
    }
    exports.createScalarToken = createScalarToken;
    exports.resolveAsScalar = resolveAsScalar;
    exports.setScalarValue = setScalarValue;
  }
});

var require_cst_stringify = __commonJS({
  "node_modules/yaml/dist/parse/cst-stringify.js"(exports) {
    "use strict";
    var stringify = (cst) => "type" in cst ? stringifyToken(cst) : stringifyItem(cst);
    function stringifyToken(token) {
      switch (token.type) {
        case "block-scalar": {
          let res = "";
          for (const tok of token.props)
            res += stringifyToken(tok);
          return res + token.source;
        }
        case "block-map":
        case "block-seq": {
          let res = "";
          for (const item of token.items)
            res += stringifyItem(item);
          return res;
        }
        case "flow-collection": {
          let res = token.start.source;
          for (const item of token.items)
            res += stringifyItem(item);
          for (const st of token.end)
            res += st.source;
          return res;
        }
        case "document": {
          let res = stringifyItem(token);
          if (token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
        default: {
          let res = token.source;
          if ("end" in token && token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
      }
    }
    function stringifyItem({ start, key, sep, value }) {
      let res = "";
      for (const st of start)
        res += st.source;
      if (key)
        res += stringifyToken(key);
      if (sep)
        for (const st of sep)
          res += st.source;
      if (value)
        res += stringifyToken(value);
      return res;
    }
    exports.stringify = stringify;
  }
});

var require_cst_visit = __commonJS({
  "node_modules/yaml/dist/parse/cst-visit.js"(exports) {
    "use strict";
    var BREAK = Symbol("break visit");
    var SKIP2 = Symbol("skip children");
    var REMOVE = Symbol("remove item");
    function visit2(cst, visitor) {
      if ("type" in cst && cst.type === "document")
        cst = { start: cst.start, value: cst.value };
      _visit(Object.freeze([]), cst, visitor);
    }
    visit2.BREAK = BREAK;
    visit2.SKIP = SKIP2;
    visit2.REMOVE = REMOVE;
    visit2.itemAtPath = (cst, path2) => {
      let item = cst;
      for (const [field, index2] of path2) {
        const tok = item?.[field];
        if (tok && "items" in tok) {
          item = tok.items[index2];
        } else
          return void 0;
      }
      return item;
    };
    visit2.parentCollection = (cst, path2) => {
      const parent = visit2.itemAtPath(cst, path2.slice(0, -1));
      const field = path2[path2.length - 1][0];
      const coll = parent?.[field];
      if (coll && "items" in coll)
        return coll;
      throw new Error("Parent collection not found");
    };
    function _visit(path2, item, visitor) {
      let ctrl = visitor(item, path2);
      if (typeof ctrl === "symbol")
        return ctrl;
      for (const field of ["key", "value"]) {
        const token = item[field];
        if (token && "items" in token) {
          for (let i = 0; i < token.items.length; ++i) {
            const ci = _visit(Object.freeze(path2.concat([[field, i]])), token.items[i], visitor);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              token.items.splice(i, 1);
              i -= 1;
            }
          }
          if (typeof ctrl === "function" && field === "key")
            ctrl = ctrl(item, path2);
        }
      }
      return typeof ctrl === "function" ? ctrl(item, path2) : ctrl;
    }
    exports.visit = visit2;
  }
});

var require_cst = __commonJS({
  "node_modules/yaml/dist/parse/cst.js"(exports) {
    "use strict";
    var cstScalar = require_cst_scalar();
    var cstStringify = require_cst_stringify();
    var cstVisit = require_cst_visit();
    var BOM2 = "\uFEFF";
    var DOCUMENT = "";
    var FLOW_END = "";
    var SCALAR = "";
    var isCollection = (token) => !!token && "items" in token;
    var isScalar = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
    function prettyToken(token) {
      switch (token) {
        case BOM2:
          return "<BOM>";
        case DOCUMENT:
          return "<DOC>";
        case FLOW_END:
          return "<FLOW_END>";
        case SCALAR:
          return "<SCALAR>";
        default:
          return JSON.stringify(token);
      }
    }
    function tokenType(source) {
      switch (source) {
        case BOM2:
          return "byte-order-mark";
        case DOCUMENT:
          return "doc-mode";
        case FLOW_END:
          return "flow-error-end";
        case SCALAR:
          return "scalar";
        case "---":
          return "doc-start";
        case "...":
          return "doc-end";
        case "":
        case "\n":
        case "\r\n":
          return "newline";
        case "-":
          return "seq-item-ind";
        case "?":
          return "explicit-key-ind";
        case ":":
          return "map-value-ind";
        case "{":
          return "flow-map-start";
        case "}":
          return "flow-map-end";
        case "[":
          return "flow-seq-start";
        case "]":
          return "flow-seq-end";
        case ",":
          return "comma";
      }
      switch (source[0]) {
        case " ":
        case "	":
          return "space";
        case "#":
          return "comment";
        case "%":
          return "directive-line";
        case "*":
          return "alias";
        case "&":
          return "anchor";
        case "!":
          return "tag";
        case "'":
          return "single-quoted-scalar";
        case '"':
          return "double-quoted-scalar";
        case "|":
        case ">":
          return "block-scalar-header";
      }
      return null;
    }
    exports.createScalarToken = cstScalar.createScalarToken;
    exports.resolveAsScalar = cstScalar.resolveAsScalar;
    exports.setScalarValue = cstScalar.setScalarValue;
    exports.stringify = cstStringify.stringify;
    exports.visit = cstVisit.visit;
    exports.BOM = BOM2;
    exports.DOCUMENT = DOCUMENT;
    exports.FLOW_END = FLOW_END;
    exports.SCALAR = SCALAR;
    exports.isCollection = isCollection;
    exports.isScalar = isScalar;
    exports.prettyToken = prettyToken;
    exports.tokenType = tokenType;
  }
});

var require_lexer = __commonJS({
  "node_modules/yaml/dist/parse/lexer.js"(exports) {
    "use strict";
    var cst = require_cst();
    function isEmpty(ch) {
      switch (ch) {
        case void 0:
        case " ":
        case "\n":
        case "\r":
        case "	":
          return true;
        default:
          return false;
      }
    }
    var hexDigits = new Set("0123456789ABCDEFabcdef");
    var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
    var flowIndicatorChars = new Set(",[]{}");
    var invalidAnchorChars = new Set(" ,[]{}\n\r	");
    var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
    var Lexer = class {
      constructor() {
        this.atEnd = false;
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        this.buffer = "";
        this.flowKey = false;
        this.flowLevel = 0;
        this.indentNext = 0;
        this.indentValue = 0;
        this.lineEndPos = null;
        this.next = null;
        this.pos = 0;
      }
      *lex(source, incomplete = false) {
        if (source) {
          if (typeof source !== "string")
            throw TypeError("source is not a string");
          this.buffer = this.buffer ? this.buffer + source : source;
          this.lineEndPos = null;
        }
        this.atEnd = !incomplete;
        let next = this.next ?? "stream";
        while (next && (incomplete || this.hasChars(1)))
          next = yield* this.parseNext(next);
      }
      atLineEnd() {
        let i = this.pos;
        let ch = this.buffer[i];
        while (ch === " " || ch === "	")
          ch = this.buffer[++i];
        if (!ch || ch === "#" || ch === "\n")
          return true;
        if (ch === "\r")
          return this.buffer[i + 1] === "\n";
        return false;
      }
      charAt(n) {
        return this.buffer[this.pos + n];
      }
      continueScalar(offset) {
        let ch = this.buffer[offset];
        if (this.indentNext > 0) {
          let indent2 = 0;
          while (ch === " ")
            ch = this.buffer[++indent2 + offset];
          if (ch === "\r") {
            const next = this.buffer[indent2 + offset + 1];
            if (next === "\n" || !next && !this.atEnd)
              return offset + indent2 + 1;
          }
          return ch === "\n" || indent2 >= this.indentNext || !ch && !this.atEnd ? offset + indent2 : -1;
        }
        if (ch === "-" || ch === ".") {
          const dt = this.buffer.substr(offset, 3);
          if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
            return -1;
        }
        return offset;
      }
      getLine() {
        let end = this.lineEndPos;
        if (typeof end !== "number" || end !== -1 && end < this.pos) {
          end = this.buffer.indexOf("\n", this.pos);
          this.lineEndPos = end;
        }
        if (end === -1)
          return this.atEnd ? this.buffer.substring(this.pos) : null;
        if (this.buffer[end - 1] === "\r")
          end -= 1;
        return this.buffer.substring(this.pos, end);
      }
      hasChars(n) {
        return this.pos + n <= this.buffer.length;
      }
      setNext(state) {
        this.buffer = this.buffer.substring(this.pos);
        this.pos = 0;
        this.lineEndPos = null;
        this.next = state;
        return null;
      }
      peek(n) {
        return this.buffer.substr(this.pos, n);
      }
      *parseNext(next) {
        switch (next) {
          case "stream":
            return yield* this.parseStream();
          case "line-start":
            return yield* this.parseLineStart();
          case "block-start":
            return yield* this.parseBlockStart();
          case "doc":
            return yield* this.parseDocument();
          case "flow":
            return yield* this.parseFlowCollection();
          case "quoted-scalar":
            return yield* this.parseQuotedScalar();
          case "block-scalar":
            return yield* this.parseBlockScalar();
          case "plain-scalar":
            return yield* this.parsePlainScalar();
        }
      }
      *parseStream() {
        let line = this.getLine();
        if (line === null)
          return this.setNext("stream");
        if (line[0] === cst.BOM) {
          yield* this.pushCount(1);
          line = line.substring(1);
        }
        if (line[0] === "%") {
          let dirEnd = line.length;
          let cs = line.indexOf("#");
          while (cs !== -1) {
            const ch = line[cs - 1];
            if (ch === " " || ch === "	") {
              dirEnd = cs - 1;
              break;
            } else {
              cs = line.indexOf("#", cs + 1);
            }
          }
          while (true) {
            const ch = line[dirEnd - 1];
            if (ch === " " || ch === "	")
              dirEnd -= 1;
            else
              break;
          }
          const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
          yield* this.pushCount(line.length - n);
          this.pushNewline();
          return "stream";
        }
        if (this.atLineEnd()) {
          const sp = yield* this.pushSpaces(true);
          yield* this.pushCount(line.length - sp);
          yield* this.pushNewline();
          return "stream";
        }
        yield cst.DOCUMENT;
        return yield* this.parseLineStart();
      }
      *parseLineStart() {
        const ch = this.charAt(0);
        if (!ch && !this.atEnd)
          return this.setNext("line-start");
        if (ch === "-" || ch === ".") {
          if (!this.atEnd && !this.hasChars(4))
            return this.setNext("line-start");
          const s2 = this.peek(3);
          if ((s2 === "---" || s2 === "...") && isEmpty(this.charAt(3))) {
            yield* this.pushCount(3);
            this.indentValue = 0;
            this.indentNext = 0;
            return s2 === "---" ? "doc" : "stream";
          }
        }
        this.indentValue = yield* this.pushSpaces(false);
        if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
          this.indentNext = this.indentValue;
        return yield* this.parseBlockStart();
      }
      *parseBlockStart() {
        const [ch0, ch1] = this.peek(2);
        if (!ch1 && !this.atEnd)
          return this.setNext("block-start");
        if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
          const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
          this.indentNext = this.indentValue + 1;
          this.indentValue += n;
          return "block-start";
        }
        return "doc";
      }
      *parseDocument() {
        yield* this.pushSpaces(true);
        const line = this.getLine();
        if (line === null)
          return this.setNext("doc");
        let n = yield* this.pushIndicators();
        switch (line[n]) {
          case "#":
            yield* this.pushCount(line.length - n);
          case void 0:
            yield* this.pushNewline();
            return yield* this.parseLineStart();
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel = 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            return "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "doc";
          case '"':
          case "'":
            return yield* this.parseQuotedScalar();
          case "|":
          case ">":
            n += yield* this.parseBlockScalarHeader();
            n += yield* this.pushSpaces(true);
            yield* this.pushCount(line.length - n);
            yield* this.pushNewline();
            return yield* this.parseBlockScalar();
          default:
            return yield* this.parsePlainScalar();
        }
      }
      *parseFlowCollection() {
        let nl, sp;
        let indent2 = -1;
        do {
          nl = yield* this.pushNewline();
          if (nl > 0) {
            sp = yield* this.pushSpaces(false);
            this.indentValue = indent2 = sp;
          } else {
            sp = 0;
          }
          sp += yield* this.pushSpaces(true);
        } while (nl + sp > 0);
        const line = this.getLine();
        if (line === null)
          return this.setNext("flow");
        if (indent2 !== -1 && indent2 < this.indentNext && line[0] !== "#" || indent2 === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
          const atFlowEndMarker = indent2 === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
          if (!atFlowEndMarker) {
            this.flowLevel = 0;
            yield cst.FLOW_END;
            return yield* this.parseLineStart();
          }
        }
        let n = 0;
        while (line[n] === ",") {
          n += yield* this.pushCount(1);
          n += yield* this.pushSpaces(true);
          this.flowKey = false;
        }
        n += yield* this.pushIndicators();
        switch (line[n]) {
          case void 0:
            return "flow";
          case "#":
            yield* this.pushCount(line.length - n);
            return "flow";
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel += 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            this.flowKey = true;
            this.flowLevel -= 1;
            return this.flowLevel ? "flow" : "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "flow";
          case '"':
          case "'":
            this.flowKey = true;
            return yield* this.parseQuotedScalar();
          case ":": {
            const next = this.charAt(1);
            if (this.flowKey || isEmpty(next) || next === ",") {
              this.flowKey = false;
              yield* this.pushCount(1);
              yield* this.pushSpaces(true);
              return "flow";
            }
          }
          default:
            this.flowKey = false;
            return yield* this.parsePlainScalar();
        }
      }
      *parseQuotedScalar() {
        const quote = this.charAt(0);
        let end = this.buffer.indexOf(quote, this.pos + 1);
        if (quote === "'") {
          while (end !== -1 && this.buffer[end + 1] === "'")
            end = this.buffer.indexOf("'", end + 2);
        } else {
          while (end !== -1) {
            let n = 0;
            while (this.buffer[end - 1 - n] === "\\")
              n += 1;
            if (n % 2 === 0)
              break;
            end = this.buffer.indexOf('"', end + 1);
          }
        }
        const qb = this.buffer.substring(0, end);
        let nl = qb.indexOf("\n", this.pos);
        if (nl !== -1) {
          while (nl !== -1) {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = qb.indexOf("\n", cs);
          }
          if (nl !== -1) {
            end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
          }
        }
        if (end === -1) {
          if (!this.atEnd)
            return this.setNext("quoted-scalar");
          end = this.buffer.length;
        }
        yield* this.pushToIndex(end + 1, false);
        return this.flowLevel ? "flow" : "doc";
      }
      *parseBlockScalarHeader() {
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        let i = this.pos;
        while (true) {
          const ch = this.buffer[++i];
          if (ch === "+")
            this.blockScalarKeep = true;
          else if (ch > "0" && ch <= "9")
            this.blockScalarIndent = Number(ch) - 1;
          else if (ch !== "-")
            break;
        }
        return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
      }
      *parseBlockScalar() {
        let nl = this.pos - 1;
        let indent2 = 0;
        let ch;
        loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
          switch (ch) {
            case " ":
              indent2 += 1;
              break;
            case "\n":
              nl = i2;
              indent2 = 0;
              break;
            case "\r": {
              const next = this.buffer[i2 + 1];
              if (!next && !this.atEnd)
                return this.setNext("block-scalar");
              if (next === "\n")
                break;
            }
            default:
              break loop;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("block-scalar");
        if (indent2 >= this.indentNext) {
          if (this.blockScalarIndent === -1)
            this.indentNext = indent2;
          else {
            this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
          }
          do {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = this.buffer.indexOf("\n", cs);
          } while (nl !== -1);
          if (nl === -1) {
            if (!this.atEnd)
              return this.setNext("block-scalar");
            nl = this.buffer.length;
          }
        }
        let i = nl + 1;
        ch = this.buffer[i];
        while (ch === " ")
          ch = this.buffer[++i];
        if (ch === "	") {
          while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
            ch = this.buffer[++i];
          nl = i - 1;
        } else if (!this.blockScalarKeep) {
          do {
            let i2 = nl - 1;
            let ch2 = this.buffer[i2];
            if (ch2 === "\r")
              ch2 = this.buffer[--i2];
            const lastChar = i2;
            while (ch2 === " ")
              ch2 = this.buffer[--i2];
            if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent2 > lastChar)
              nl = i2;
            else
              break;
          } while (true);
        }
        yield cst.SCALAR;
        yield* this.pushToIndex(nl + 1, true);
        return yield* this.parseLineStart();
      }
      *parsePlainScalar() {
        const inFlow = this.flowLevel > 0;
        let end = this.pos - 1;
        let i = this.pos - 1;
        let ch;
        while (ch = this.buffer[++i]) {
          if (ch === ":") {
            const next = this.buffer[i + 1];
            if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
              break;
            end = i;
          } else if (isEmpty(ch)) {
            let next = this.buffer[i + 1];
            if (ch === "\r") {
              if (next === "\n") {
                i += 1;
                ch = "\n";
                next = this.buffer[i + 1];
              } else
                end = i;
            }
            if (next === "#" || inFlow && flowIndicatorChars.has(next))
              break;
            if (ch === "\n") {
              const cs = this.continueScalar(i + 1);
              if (cs === -1)
                break;
              i = Math.max(i, cs - 2);
            }
          } else {
            if (inFlow && flowIndicatorChars.has(ch))
              break;
            end = i;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("plain-scalar");
        yield cst.SCALAR;
        yield* this.pushToIndex(end + 1, true);
        return inFlow ? "flow" : "doc";
      }
      *pushCount(n) {
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos += n;
          return n;
        }
        return 0;
      }
      *pushToIndex(i, allowEmpty) {
        const s2 = this.buffer.slice(this.pos, i);
        if (s2) {
          yield s2;
          this.pos += s2.length;
          return s2.length;
        } else if (allowEmpty)
          yield "";
        return 0;
      }
      *pushIndicators() {
        let n = 0;
        loop: while (true) {
          switch (this.charAt(0)) {
            case "!":
              n += yield* this.pushTag();
              n += yield* this.pushSpaces(true);
              continue loop;
            case "&":
              n += yield* this.pushUntil(isNotAnchorChar);
              n += yield* this.pushSpaces(true);
              continue loop;
            case "-":
            case "?":
            case ":": {
              const inFlow = this.flowLevel > 0;
              const ch1 = this.charAt(1);
              if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
                if (!inFlow)
                  this.indentNext = this.indentValue + 1;
                else if (this.flowKey)
                  this.flowKey = false;
                n += yield* this.pushCount(1);
                n += yield* this.pushSpaces(true);
                continue loop;
              }
            }
          }
          break loop;
        }
        return n;
      }
      *pushTag() {
        if (this.charAt(1) === "<") {
          let i = this.pos + 2;
          let ch = this.buffer[i];
          while (!isEmpty(ch) && ch !== ">")
            ch = this.buffer[++i];
          return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
        } else {
          let i = this.pos + 1;
          let ch = this.buffer[i];
          while (ch) {
            if (tagChars.has(ch))
              ch = this.buffer[++i];
            else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
              ch = this.buffer[i += 3];
            } else
              break;
          }
          return yield* this.pushToIndex(i, false);
        }
      }
      *pushNewline() {
        const ch = this.buffer[this.pos];
        if (ch === "\n")
          return yield* this.pushCount(1);
        else if (ch === "\r" && this.charAt(1) === "\n")
          return yield* this.pushCount(2);
        else
          return 0;
      }
      *pushSpaces(allowTabs) {
        let i = this.pos - 1;
        let ch;
        do {
          ch = this.buffer[++i];
        } while (ch === " " || allowTabs && ch === "	");
        const n = i - this.pos;
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos = i;
        }
        return n;
      }
      *pushUntil(test) {
        let i = this.pos;
        let ch = this.buffer[i];
        while (!test(ch))
          ch = this.buffer[++i];
        return yield* this.pushToIndex(i, false);
      }
    };
    exports.Lexer = Lexer;
  }
});

var require_line_counter = __commonJS({
  "node_modules/yaml/dist/parse/line-counter.js"(exports) {
    "use strict";
    var LineCounter = class {
      constructor() {
        this.lineStarts = [];
        this.addNewLine = (offset) => this.lineStarts.push(offset);
        this.linePos = (offset) => {
          let low = 0;
          let high = this.lineStarts.length;
          while (low < high) {
            const mid = low + high >> 1;
            if (this.lineStarts[mid] < offset)
              low = mid + 1;
            else
              high = mid;
          }
          if (this.lineStarts[low] === offset)
            return { line: low + 1, col: 1 };
          if (low === 0)
            return { line: 0, col: offset };
          const start = this.lineStarts[low - 1];
          return { line: low, col: offset - start + 1 };
        };
      }
    };
    exports.LineCounter = LineCounter;
  }
});

var require_parser = __commonJS({
  "node_modules/yaml/dist/parse/parser.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var cst = require_cst();
    var lexer = require_lexer();
    function includesToken(list3, type) {
      for (let i = 0; i < list3.length; ++i)
        if (list3[i].type === type)
          return true;
      return false;
    }
    function findNonEmptyIndex(list3) {
      for (let i = 0; i < list3.length; ++i) {
        switch (list3[i].type) {
          case "space":
          case "comment":
          case "newline":
            break;
          default:
            return i;
        }
      }
      return -1;
    }
    function isFlowToken(token) {
      switch (token?.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "flow-collection":
          return true;
        default:
          return false;
      }
    }
    function getPrevProps(parent) {
      switch (parent.type) {
        case "document":
          return parent.start;
        case "block-map": {
          const it = parent.items[parent.items.length - 1];
          return it.sep ?? it.start;
        }
        case "block-seq":
          return parent.items[parent.items.length - 1].start;
        default:
          return [];
      }
    }
    function getFirstKeyStartProps(prev) {
      if (prev.length === 0)
        return [];
      let i = prev.length;
      loop: while (--i >= 0) {
        switch (prev[i].type) {
          case "doc-start":
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
          case "newline":
            break loop;
        }
      }
      while (prev[++i]?.type === "space") {
      }
      return prev.splice(i, prev.length);
    }
    function arrayPushArray(target, source) {
      if (source.length < 1e5)
        Array.prototype.push.apply(target, source);
      else
        for (let i = 0; i < source.length; ++i)
          target.push(source[i]);
    }
    function fixFlowSeqItems(fc) {
      if (fc.start.type === "flow-seq-start") {
        for (const it of fc.items) {
          if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
            if (it.key)
              it.value = it.key;
            delete it.key;
            if (isFlowToken(it.value)) {
              if (it.value.end)
                arrayPushArray(it.value.end, it.sep);
              else
                it.value.end = it.sep;
            } else
              arrayPushArray(it.start, it.sep);
            delete it.sep;
          }
        }
      }
    }
    var Parser = class {
      constructor(onNewLine) {
        this.atNewLine = true;
        this.atScalar = false;
        this.indent = 0;
        this.offset = 0;
        this.onKeyLine = false;
        this.stack = [];
        this.source = "";
        this.type = "";
        this.lexer = new lexer.Lexer();
        this.onNewLine = onNewLine;
      }
      *parse(source, incomplete = false) {
        if (this.onNewLine && this.offset === 0)
          this.onNewLine(0);
        for (const lexeme of this.lexer.lex(source, incomplete))
          yield* this.next(lexeme);
        if (!incomplete)
          yield* this.end();
      }
      *next(source) {
        this.source = source;
        if (node_process.env.LOG_TOKENS)
          console.log("|", cst.prettyToken(source));
        if (this.atScalar) {
          this.atScalar = false;
          yield* this.step();
          this.offset += source.length;
          return;
        }
        const type = cst.tokenType(source);
        if (!type) {
          const message = `Not a YAML token: ${source}`;
          yield* this.pop({ type: "error", offset: this.offset, message, source });
          this.offset += source.length;
        } else if (type === "scalar") {
          this.atNewLine = false;
          this.atScalar = true;
          this.type = "scalar";
        } else {
          this.type = type;
          yield* this.step();
          switch (type) {
            case "newline":
              this.atNewLine = true;
              this.indent = 0;
              if (this.onNewLine)
                this.onNewLine(this.offset + source.length);
              break;
            case "space":
              if (this.atNewLine && source[0] === " ")
                this.indent += source.length;
              break;
            case "explicit-key-ind":
            case "map-value-ind":
            case "seq-item-ind":
              if (this.atNewLine)
                this.indent += source.length;
              break;
            case "doc-mode":
            case "flow-error-end":
              return;
            default:
              this.atNewLine = false;
          }
          this.offset += source.length;
        }
      }
      *end() {
        while (this.stack.length > 0)
          yield* this.pop();
      }
      get sourceToken() {
        const st = {
          type: this.type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
        return st;
      }
      *step() {
        const top = this.peek(1);
        if (this.type === "doc-end" && top?.type !== "doc-end") {
          while (this.stack.length > 0)
            yield* this.pop();
          this.stack.push({
            type: "doc-end",
            offset: this.offset,
            source: this.source
          });
          return;
        }
        if (!top)
          return yield* this.stream();
        switch (top.type) {
          case "document":
            return yield* this.document(top);
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return yield* this.scalar(top);
          case "block-scalar":
            return yield* this.blockScalar(top);
          case "block-map":
            return yield* this.blockMap(top);
          case "block-seq":
            return yield* this.blockSequence(top);
          case "flow-collection":
            return yield* this.flowCollection(top);
          case "doc-end":
            return yield* this.documentEnd(top);
        }
        yield* this.pop();
      }
      peek(n) {
        return this.stack[this.stack.length - n];
      }
      *pop(error) {
        const token = error ?? this.stack.pop();
        if (!token) {
          const message = "Tried to pop an empty stack";
          yield { type: "error", offset: this.offset, source: "", message };
        } else if (this.stack.length === 0) {
          yield token;
        } else {
          const top = this.peek(1);
          if (token.type === "block-scalar") {
            token.indent = "indent" in top ? top.indent : 0;
          } else if (token.type === "flow-collection" && top.type === "document") {
            token.indent = 0;
          }
          if (token.type === "flow-collection")
            fixFlowSeqItems(token);
          switch (top.type) {
            case "document":
              top.value = token;
              break;
            case "block-scalar":
              top.props.push(token);
              break;
            case "block-map": {
              const it = top.items[top.items.length - 1];
              if (it.value) {
                top.items.push({ start: [], key: token, sep: [] });
                this.onKeyLine = true;
                return;
              } else if (it.sep) {
                it.value = token;
              } else {
                Object.assign(it, { key: token, sep: [] });
                this.onKeyLine = !it.explicitKey;
                return;
              }
              break;
            }
            case "block-seq": {
              const it = top.items[top.items.length - 1];
              if (it.value)
                top.items.push({ start: [], value: token });
              else
                it.value = token;
              break;
            }
            case "flow-collection": {
              const it = top.items[top.items.length - 1];
              if (!it || it.value)
                top.items.push({ start: [], key: token, sep: [] });
              else if (it.sep)
                it.value = token;
              else
                Object.assign(it, { key: token, sep: [] });
              return;
            }
            default:
              yield* this.pop();
              yield* this.pop(token);
          }
          if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
            const last = token.items[token.items.length - 1];
            if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
              if (top.type === "document")
                top.end = last.start;
              else
                top.items.push({ start: last.start });
              token.items.splice(-1, 1);
            }
          }
        }
      }
      *stream() {
        switch (this.type) {
          case "directive-line":
            yield { type: "directive", offset: this.offset, source: this.source };
            return;
          case "byte-order-mark":
          case "space":
          case "comment":
          case "newline":
            yield this.sourceToken;
            return;
          case "doc-mode":
          case "doc-start": {
            const doc = {
              type: "document",
              offset: this.offset,
              start: []
            };
            if (this.type === "doc-start")
              doc.start.push(this.sourceToken);
            this.stack.push(doc);
            return;
          }
        }
        yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML stream`,
          source: this.source
        };
      }
      *document(doc) {
        if (doc.value)
          return yield* this.lineEnd(doc);
        switch (this.type) {
          case "doc-start": {
            if (findNonEmptyIndex(doc.start) !== -1) {
              yield* this.pop();
              yield* this.step();
            } else
              doc.start.push(this.sourceToken);
            return;
          }
          case "anchor":
          case "tag":
          case "space":
          case "comment":
          case "newline":
            doc.start.push(this.sourceToken);
            return;
        }
        const bv = this.startBlockValue(doc);
        if (bv)
          this.stack.push(bv);
        else {
          yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source
          };
        }
      }
      *scalar(scalar) {
        if (this.type === "map-value-ind") {
          const prev = getPrevProps(this.peek(2));
          const start = getFirstKeyStartProps(prev);
          let sep;
          if (scalar.end) {
            sep = scalar.end;
            sep.push(this.sourceToken);
            delete scalar.end;
          } else
            sep = [this.sourceToken];
          const map3 = {
            type: "block-map",
            offset: scalar.offset,
            indent: scalar.indent,
            items: [{ start, key: scalar, sep }]
          };
          this.onKeyLine = true;
          this.stack[this.stack.length - 1] = map3;
        } else
          yield* this.lineEnd(scalar);
      }
      *blockScalar(scalar) {
        switch (this.type) {
          case "space":
          case "comment":
          case "newline":
            scalar.props.push(this.sourceToken);
            return;
          case "scalar":
            scalar.source = this.source;
            this.atNewLine = true;
            this.indent = 0;
            if (this.onNewLine) {
              let nl = this.source.indexOf("\n") + 1;
              while (nl !== 0) {
                this.onNewLine(this.offset + nl);
                nl = this.source.indexOf("\n", nl) + 1;
              }
            }
            yield* this.pop();
            break;
          default:
            yield* this.pop();
            yield* this.step();
        }
      }
      *blockMap(map3) {
        const it = map3.items[map3.items.length - 1];
        switch (this.type) {
          case "newline":
            this.onKeyLine = false;
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                map3.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              it.start.push(this.sourceToken);
            }
            return;
          case "space":
          case "comment":
            if (it.value) {
              map3.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              if (this.atIndentedComment(it.start, map3.indent)) {
                const prev = map3.items[map3.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  map3.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
        }
        if (this.indent >= map3.indent) {
          const atMapIndent = !this.onKeyLine && this.indent === map3.indent;
          const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
          let start = [];
          if (atNextItem && it.sep && !it.value) {
            const nl = [];
            for (let i = 0; i < it.sep.length; ++i) {
              const st = it.sep[i];
              switch (st.type) {
                case "newline":
                  nl.push(i);
                  break;
                case "space":
                  break;
                case "comment":
                  if (st.indent > map3.indent)
                    nl.length = 0;
                  break;
                default:
                  nl.length = 0;
              }
            }
            if (nl.length >= 2)
              start = it.sep.splice(nl[1]);
          }
          switch (this.type) {
            case "anchor":
            case "tag":
              if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map3.items.push({ start });
                this.onKeyLine = true;
              } else if (it.sep) {
                it.sep.push(this.sourceToken);
              } else {
                it.start.push(this.sourceToken);
              }
              return;
            case "explicit-key-ind":
              if (!it.sep && !it.explicitKey) {
                it.start.push(this.sourceToken);
                it.explicitKey = true;
              } else if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map3.items.push({ start, explicitKey: true });
              } else {
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [this.sourceToken], explicitKey: true }]
                });
              }
              this.onKeyLine = true;
              return;
            case "map-value-ind":
              if (it.explicitKey) {
                if (!it.sep) {
                  if (includesToken(it.start, "newline")) {
                    Object.assign(it, { key: null, sep: [this.sourceToken] });
                  } else {
                    const start2 = getFirstKeyStartProps(it.start);
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                    });
                  }
                } else if (it.value) {
                  map3.items.push({ start: [], key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start, key: null, sep: [this.sourceToken] }]
                  });
                } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
                  const start2 = getFirstKeyStartProps(it.start);
                  const key = it.key;
                  const sep = it.sep;
                  sep.push(this.sourceToken);
                  delete it.key;
                  delete it.sep;
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: start2, key, sep }]
                  });
                } else if (start.length > 0) {
                  it.sep = it.sep.concat(start, this.sourceToken);
                } else {
                  it.sep.push(this.sourceToken);
                }
              } else {
                if (!it.sep) {
                  Object.assign(it, { key: null, sep: [this.sourceToken] });
                } else if (it.value || atNextItem) {
                  map3.items.push({ start, key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: [], key: null, sep: [this.sourceToken] }]
                  });
                } else {
                  it.sep.push(this.sourceToken);
                }
              }
              this.onKeyLine = true;
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (atNextItem || it.value) {
                map3.items.push({ start, key: fs, sep: [] });
                this.onKeyLine = true;
              } else if (it.sep) {
                this.stack.push(fs);
              } else {
                Object.assign(it, { key: fs, sep: [] });
                this.onKeyLine = true;
              }
              return;
            }
            default: {
              const bv = this.startBlockValue(map3);
              if (bv) {
                if (bv.type === "block-seq") {
                  if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                    yield* this.pop({
                      type: "error",
                      offset: this.offset,
                      message: "Unexpected block-seq-ind on same line with key",
                      source: this.source
                    });
                    return;
                  }
                } else if (atMapIndent) {
                  map3.items.push({ start });
                }
                this.stack.push(bv);
                return;
              }
            }
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *blockSequence(seq) {
        const it = seq.items[seq.items.length - 1];
        switch (this.type) {
          case "newline":
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                seq.items.push({ start: [this.sourceToken] });
            } else
              it.start.push(this.sourceToken);
            return;
          case "space":
          case "comment":
            if (it.value)
              seq.items.push({ start: [this.sourceToken] });
            else {
              if (this.atIndentedComment(it.start, seq.indent)) {
                const prev = seq.items[seq.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  seq.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
          case "anchor":
          case "tag":
            if (it.value || this.indent <= seq.indent)
              break;
            it.start.push(this.sourceToken);
            return;
          case "seq-item-ind":
            if (this.indent !== seq.indent)
              break;
            if (it.value || includesToken(it.start, "seq-item-ind"))
              seq.items.push({ start: [this.sourceToken] });
            else
              it.start.push(this.sourceToken);
            return;
        }
        if (this.indent > seq.indent) {
          const bv = this.startBlockValue(seq);
          if (bv) {
            this.stack.push(bv);
            return;
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *flowCollection(fc) {
        const it = fc.items[fc.items.length - 1];
        if (this.type === "flow-error-end") {
          let top;
          do {
            yield* this.pop();
            top = this.peek(1);
          } while (top?.type === "flow-collection");
        } else if (fc.end.length === 0) {
          switch (this.type) {
            case "comma":
            case "explicit-key-ind":
              if (!it || it.sep)
                fc.items.push({ start: [this.sourceToken] });
              else
                it.start.push(this.sourceToken);
              return;
            case "map-value-ind":
              if (!it || it.value)
                fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              return;
            case "space":
            case "comment":
            case "newline":
            case "anchor":
            case "tag":
              if (!it || it.value)
                fc.items.push({ start: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                it.start.push(this.sourceToken);
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (!it || it.value)
                fc.items.push({ start: [], key: fs, sep: [] });
              else if (it.sep)
                this.stack.push(fs);
              else
                Object.assign(it, { key: fs, sep: [] });
              return;
            }
            case "flow-map-end":
            case "flow-seq-end":
              fc.end.push(this.sourceToken);
              return;
          }
          const bv = this.startBlockValue(fc);
          if (bv)
            this.stack.push(bv);
          else {
            yield* this.pop();
            yield* this.step();
          }
        } else {
          const parent = this.peek(2);
          if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
            yield* this.pop();
            yield* this.step();
          } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            fixFlowSeqItems(fc);
            const sep = fc.end.splice(1, fc.end.length);
            sep.push(this.sourceToken);
            const map3 = {
              type: "block-map",
              offset: fc.offset,
              indent: fc.indent,
              items: [{ start, key: fc, sep }]
            };
            this.onKeyLine = true;
            this.stack[this.stack.length - 1] = map3;
          } else {
            yield* this.lineEnd(fc);
          }
        }
      }
      flowScalar(type) {
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        return {
          type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
      }
      startBlockValue(parent) {
        switch (this.type) {
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return this.flowScalar(this.type);
          case "block-scalar-header":
            return {
              type: "block-scalar",
              offset: this.offset,
              indent: this.indent,
              props: [this.sourceToken],
              source: ""
            };
          case "flow-map-start":
          case "flow-seq-start":
            return {
              type: "flow-collection",
              offset: this.offset,
              indent: this.indent,
              start: this.sourceToken,
              items: [],
              end: []
            };
          case "seq-item-ind":
            return {
              type: "block-seq",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken] }]
            };
          case "explicit-key-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            start.push(this.sourceToken);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, explicitKey: true }]
            };
          }
          case "map-value-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, key: null, sep: [this.sourceToken] }]
            };
          }
        }
        return null;
      }
      atIndentedComment(start, indent2) {
        if (this.type !== "comment")
          return false;
        if (this.indent <= indent2)
          return false;
        return start.every((st) => st.type === "newline" || st.type === "space");
      }
      *documentEnd(docEnd) {
        if (this.type !== "doc-mode") {
          if (docEnd.end)
            docEnd.end.push(this.sourceToken);
          else
            docEnd.end = [this.sourceToken];
          if (this.type === "newline")
            yield* this.pop();
        }
      }
      *lineEnd(token) {
        switch (this.type) {
          case "comma":
          case "doc-start":
          case "doc-end":
          case "flow-seq-end":
          case "flow-map-end":
          case "map-value-ind":
            yield* this.pop();
            yield* this.step();
            break;
          case "newline":
            this.onKeyLine = false;
          case "space":
          case "comment":
          default:
            if (token.end)
              token.end.push(this.sourceToken);
            else
              token.end = [this.sourceToken];
            if (this.type === "newline")
              yield* this.pop();
        }
      }
    };
    exports.Parser = Parser;
  }
});

var require_public_api = __commonJS({
  "node_modules/yaml/dist/public-api.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var errors = require_errors();
    var log = require_log();
    var identity = require_identity();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    function parseOptions(options) {
      const prettyErrors = options.prettyErrors !== false;
      const lineCounter$1 = options.lineCounter || prettyErrors && new lineCounter.LineCounter() || null;
      return { lineCounter: lineCounter$1, prettyErrors };
    }
    function parseAllDocuments(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      const docs = Array.from(composer$1.compose(parser$1.parse(source)));
      if (prettyErrors && lineCounter2)
        for (const doc of docs) {
          doc.errors.forEach(errors.prettifyError(source, lineCounter2));
          doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
        }
      if (docs.length > 0)
        return docs;
      return Object.assign([], { empty: true }, composer$1.streamInfo());
    }
    function parseDocument2(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      let doc = null;
      for (const _doc of composer$1.compose(parser$1.parse(source), true, source.length)) {
        if (!doc)
          doc = _doc;
        else if (doc.options.logLevel !== "silent") {
          doc.errors.push(new errors.YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
          break;
        }
      }
      if (prettyErrors && lineCounter2) {
        doc.errors.forEach(errors.prettifyError(source, lineCounter2));
        doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
      }
      return doc;
    }
    function parse3(src, reviver, options) {
      let _reviver = void 0;
      if (typeof reviver === "function") {
        _reviver = reviver;
      } else if (options === void 0 && reviver && typeof reviver === "object") {
        options = reviver;
      }
      const doc = parseDocument2(src, options);
      if (!doc)
        return null;
      doc.warnings.forEach((warning) => log.warn(doc.options.logLevel, warning));
      if (doc.errors.length > 0) {
        if (doc.options.logLevel !== "silent")
          throw doc.errors[0];
        else
          doc.errors = [];
      }
      return doc.toJS(Object.assign({ reviver: _reviver }, options));
    }
    function stringify(value, replacer, options) {
      let _replacer = null;
      if (typeof replacer === "function" || Array.isArray(replacer)) {
        _replacer = replacer;
      } else if (options === void 0 && replacer) {
        options = replacer;
      }
      if (typeof options === "string")
        options = options.length;
      if (typeof options === "number") {
        const indent2 = Math.round(options);
        options = indent2 < 1 ? void 0 : indent2 > 8 ? { indent: 8 } : { indent: indent2 };
      }
      if (value === void 0) {
        const { keepUndefined } = options ?? replacer ?? {};
        if (!keepUndefined)
          return void 0;
      }
      if (identity.isDocument(value) && !_replacer)
        return value.toString(options);
      return new Document.Document(value, _replacer, options).toString(options);
    }
    exports.parse = parse3;
    exports.parseAllDocuments = parseAllDocuments;
    exports.parseDocument = parseDocument2;
    exports.stringify = stringify;
  }
});

var require_dist = __commonJS({
  "node_modules/yaml/dist/index.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var Schema = require_Schema();
    var errors = require_errors();
    var Alias = require_Alias();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var cst = require_cst();
    var lexer = require_lexer();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    var publicApi = require_public_api();
    var visit2 = require_visit();
    exports.Composer = composer.Composer;
    exports.Document = Document.Document;
    exports.Schema = Schema.Schema;
    exports.YAMLError = errors.YAMLError;
    exports.YAMLParseError = errors.YAMLParseError;
    exports.YAMLWarning = errors.YAMLWarning;
    exports.Alias = Alias.Alias;
    exports.isAlias = identity.isAlias;
    exports.isCollection = identity.isCollection;
    exports.isDocument = identity.isDocument;
    exports.isMap = identity.isMap;
    exports.isNode = identity.isNode;
    exports.isPair = identity.isPair;
    exports.isScalar = identity.isScalar;
    exports.isSeq = identity.isSeq;
    exports.Pair = Pair.Pair;
    exports.Scalar = Scalar.Scalar;
    exports.YAMLMap = YAMLMap.YAMLMap;
    exports.YAMLSeq = YAMLSeq.YAMLSeq;
    exports.CST = cst;
    exports.Lexer = lexer.Lexer;
    exports.LineCounter = lineCounter.LineCounter;
    exports.Parser = parser.Parser;
    exports.parse = publicApi.parse;
    exports.parseAllDocuments = publicApi.parseAllDocuments;
    exports.parseDocument = publicApi.parseDocument;
    exports.stringify = publicApi.stringify;
    exports.visit = visit2.visit;
    exports.visitAsync = visit2.visitAsync;
  }
});

var require_extend = __commonJS({
  "node_modules/extend/index.js"(exports, module) {
    "use strict";
    var hasOwn = Object.prototype.hasOwnProperty;
    var toStr = Object.prototype.toString;
    var defineProperty = Object.defineProperty;
    var gOPD = Object.getOwnPropertyDescriptor;
    var isArray = function isArray2(arr) {
      if (typeof Array.isArray === "function") {
        return Array.isArray(arr);
      }
      return toStr.call(arr) === "[object Array]";
    };
    var isPlainObject2 = function isPlainObject3(obj2) {
      if (!obj2 || toStr.call(obj2) !== "[object Object]") {
        return false;
      }
      var hasOwnConstructor = hasOwn.call(obj2, "constructor");
      var hasIsPrototypeOf = obj2.constructor && obj2.constructor.prototype && hasOwn.call(obj2.constructor.prototype, "isPrototypeOf");
      if (obj2.constructor && !hasOwnConstructor && !hasIsPrototypeOf) {
        return false;
      }
      var key;
      for (key in obj2) {
      }
      return typeof key === "undefined" || hasOwn.call(obj2, key);
    };
    var setProperty = function setProperty2(target, options) {
      if (defineProperty && options.name === "__proto__") {
        defineProperty(target, options.name, {
          enumerable: true,
          configurable: true,
          value: options.newValue,
          writable: true
        });
      } else {
        target[options.name] = options.newValue;
      }
    };
    var getProperty = function getProperty2(obj2, name) {
      if (name === "__proto__") {
        if (!hasOwn.call(obj2, name)) {
          return void 0;
        } else if (gOPD) {
          return gOPD(obj2, name).value;
        }
      }
      return obj2[name];
    };
    module.exports = function extend2() {
      var options, name, src, copy, copyIsArray, clone;
      var target = arguments[0];
      var i = 1;
      var length = arguments.length;
      var deep = false;
      if (typeof target === "boolean") {
        deep = target;
        target = arguments[1] || {};
        i = 2;
      }
      if (target == null || typeof target !== "object" && typeof target !== "function") {
        target = {};
      }
      for (; i < length; ++i) {
        options = arguments[i];
        if (options != null) {
          for (name in options) {
            src = getProperty(target, name);
            copy = getProperty(options, name);
            if (target !== copy) {
              if (deep && copy && (isPlainObject2(copy) || (copyIsArray = isArray(copy)))) {
                if (copyIsArray) {
                  copyIsArray = false;
                  clone = src && isArray(src) ? src : [];
                } else {
                  clone = src && isPlainObject2(src) ? src : {};
                }
                setProperty(target, { name, newValue: extend2(deep, clone, copy) });
              } else if (typeof copy !== "undefined") {
                setProperty(target, { name, newValue: copy });
              }
            }
          }
        }
      }
      return target;
    };
  }
});

import { spawnSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { resolve as resolve2 } from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";

var COLON_PARAM = /^:([A-Za-z_][A-Za-z0-9_]{0,63})$/;
function bracketParams(raw) {
  if (!raw.startsWith("/") || !raw.includes(":"))
    return { pattern: raw, changed: false };
  const segments = raw.split("/");
  let changed = false;
  for (const [i, seg] of segments.entries()) {
    if (!seg.startsWith(":")) continue;
    const name = COLON_PARAM.exec(seg)?.[1];
    if (name === void 0) return null;
    segments[i] = `[${name}]`;
    changed = true;
  }
  return { pattern: segments.join("/"), changed };
}
var ROUTE_PATTERN_MAX = 512;
var GO_PATH_MAX = 512;
var SEGMENTS_MAX = 32;
var FORBIDDEN = /[\u0000-\u0020\u007f-\u009f\u00a0\u2028\u2029\\?#]/;
var NAME = "[A-Za-z_][A-Za-z0-9_]{0,63}";
var ONE = new RegExp(`^\\[${NAME}\\]$`);
var REST = new RegExp(`^\\[\\.\\.\\.${NAME}\\]$`);
var OPTIONAL_REST = new RegExp(`^\\[\\[\\.\\.\\.${NAME}\\]\\]$`);
function decode(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}
function segmentsOf(path2) {
  const parts = path2.split("/").slice(1);
  if (parts.length > 0 && parts[parts.length - 1] === "") parts.pop();
  return parts.some((p) => p === "") ? null : parts;
}
function parsePattern(raw) {
  if (typeof raw !== "string" || raw.length === 0 || raw.length > ROUTE_PATTERN_MAX || !raw.startsWith("/") || FORBIDDEN.test(raw))
    return null;
  const parts = segmentsOf(raw);
  if (!parts || parts.length > SEGMENTS_MAX) return null;
  const out = [];
  for (const [i, part] of parts.entries()) {
    const last = i === parts.length - 1;
    if (part === "*" || REST.test(part)) {
      if (!last) return null;
      out.push({ kind: "rest", min: 1, named: part !== "*" });
    } else if (OPTIONAL_REST.test(part)) {
      if (!last) return null;
      out.push({ kind: "rest", min: 0, named: true });
    } else if (ONE.test(part)) {
      out.push({ kind: "one" });
    } else {
      if (/[[\]*]/.test(part)) return null;
      const value = decode(part);
      if (value === null || value === "." || value === "..") return null;
      out.push({ kind: "literal", value });
    }
  }
  return out;
}
function isPathPattern(raw) {
  return parsePattern(raw) !== null;
}
var beforeQuery = (raw) => raw.replace(/[?#][\s\S]*$/, "");
function goPath(raw) {
  if (typeof raw !== "string" || raw.length === 0 || raw.length > GO_PATH_MAX || !raw.startsWith("/") || raw.startsWith("//") || /[\u0000-\u0020\u007f-\u009f\u00a0\u2028\u2029\\]/.test(raw) || /[[\]*]/.test(beforeQuery(raw)) ||
  DOT_SEGMENT.test(beforeQuery(raw)))
    return null;
  try {
    const probe = "https://ilumd.invalid";
    const url = new URL(raw, probe);
    return url.origin === probe && !url.pathname.startsWith("//") ? raw : null;
  } catch {
    return null;
  }
}
var DOT_SEGMENT = /(^|\/)(\.|%2e){1,2}(\/|$)/i;

var NOT_CODE = /^docs\/|(^|\/)package\.json$|(^|\/)(node_modules|\.next|dist|coverage|__fixtures__|__snapshots__|e2e|tests?)\/|\.(md|markdown|mdx|test\.[cm]?[jt]sx?|spec\.[cm]?[jt]sx?|stories\.[cm]?[jt]sx?|snap|lock)$|\.generated\.[^/]+$|(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock)$|^drizzle\/meta\//;
var FOLDER_FILES_MAX = 50;
function isCoverableFile(path2) {
  return !NOT_CODE.test(path2);
}
function matchesCovers(glob, file) {
  const g = glob.split("/");
  const f = file.split("/");
  const seen = new Map();
  const walk = (gi, fi) => {
    const key = gi * (f.length + 1) + fi;
    const known2 = seen.get(key);
    if (known2 !== void 0) return known2;
    let result;
    const pattern = g[gi];
    const part = f[fi];
    if (pattern === void 0) result = part === void 0;
    else if (pattern === "**") {
      result = false;
      for (let k = fi; k <= f.length && !result; k++) result = walk(gi + 1, k);
    } else
      result = part !== void 0 && segmentMatches(pattern, part) && walk(gi + 1, fi + 1);
    seen.set(key, result);
    return result;
  };
  return walk(0, 0);
}
function segmentMatches(pattern, segment) {
  if (!pattern.includes("*")) return pattern === segment;
  const [head, ...middle] = pattern.split("*");
  const last = middle.pop();
  if (head === void 0 || last === void 0)
    throw new Error(`"${pattern}" has no part on each side of a *`);
  if (!segment.startsWith(head)) return false;
  let at = head.length;
  for (const part of middle) {
    const found = segment.indexOf(part, at);
    if (found < 0) return false;
    at = found + part.length;
  }
  return segment.length - at >= last.length && segment.endsWith(last);
}

function codeOwnersPatternMatches(pattern, file) {
  const dirOnly = pattern.endsWith("/");
  const trimmed = pattern.replace(/^\/+/, "").replace(/\/+$/, "");
  if (!trimmed) return pattern.startsWith("/");
  const anchored = pattern.startsWith("/") || trimmed.includes("/");
  const glob = anchored ? trimmed : `**/${trimmed}`;
  const inside = matchesCovers(`${glob}/**`, file) && !matchesCovers(glob, file);
  return dirOnly ? inside : inside || matchesCovers(glob, file);
}
function ownersOf(rules, file) {
  return rules.findLast((r) => codeOwnersPatternMatches(r.pattern, file))?.owners ?? [];
}

var known = new WeakMap();
var knownAnchors = (doc) => known.get(doc);

var FENCE = /^ {0,3}(`{3,}|~{3,})(.*)$/;
var ATX = /^ {0,3}(#{1,6})(?:[ \t]+(.*))?$/;
var SETEXT_1 = /^ {0,3}=+[ \t]*$/;
var SETEXT_2 = /^ {0,3}-+[ \t]*$/;
var NOT_PARAGRAPH = /^\s*(?:$|#|>|[-*+][ \t]|\d+[.)][ \t]|\||<|```|~~~)/;
var ORDERED = /^\s*\d{1,9}[.)][ \t]+\S/;
var DEST = String.raw`\(\s*(<[^<>\n]*>|[^\s()<>]*(?:\([^\s()]*\)[^\s()<>]*)*)(?:\s+(?:"[^"\n]*"|'[^'\n]*'|\([^()\n]*\)))?\s*\)`;
var IMAGE = new RegExp(String.raw`!\[([^\[\]\n]*)\]` + DEST, "g");
var LINK = new RegExp(String.raw`\[([^\[\]\n]*)\]` + DEST, "g");
var REF_DEF = /^ {0,3}\[([^\]\n]+)\]:[ \t]*<?([^\s>]+)>?/;
var HTML_IMG = /<img\b[^>]*>/gi;
var SRC = /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')/i;
var ALT = /\balt\s*=/i;
var HTML_ID = /<[a-z][^>]*?\b(?:id|name)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
var INLINE_CODE = /(`+)[^`]*?\1/g;
var WORD = /[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu;
var LINE_MAX = 2e4;
function stripClosingHashes(text6) {
  let end = text6.length;
  while (end > 0 && text6[end - 1] === "#") end--;
  if (end === text6.length) return text6;
  if (end === 0) return "";
  return /[ \t]/.test(text6.charAt(end - 1)) ? text6.slice(0, end).trimEnd() : text6;
}
function plainHeading(text6) {
  return text6.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]+>/g, "").replace(/[`*]/g, "").replace(/\s+/g, " ").trim();
}
function githubSlug(text6) {
  return plainHeading(text6).toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "").replace(/ /g, "-");
}
var cache = new WeakMap();
function docAnchors(doc) {
  return knownAnchors(doc) ?? scanDoc(doc).anchors;
}
function scanDoc(doc) {
  const known2 = cache.get(doc);
  if (known2) return known2;
  const scan = scanBody(doc.fm.body, doc.bodyLine);
  cache.set(doc, scan);
  return scan;
}
function scanBody(body, firstLine = 1) {
  const raw = body.split(/\r\n|\r|\n/);
  const lines = [];
  const headings = [];
  const links2 = [];
  const fences = [];
  const anchors = new Set();
  const slugCount = new Map();
  let words = 0;
  let orderedList = false;
  let fence = null;
  let comment2 = false;
  const addHeading = (level2, text6, line) => {
    headings.push({ level: level2, text: text6, line });
    const base7 = githubSlug(text6);
    const n = slugCount.get(base7) ?? 0;
    slugCount.set(base7, n + 1);
    anchors.add(n === 0 ? base7 : `${base7}-${n}`);
  };
  for (const [i, text6] of raw.entries()) {
    const line = firstLine + i;
    const [, run, info] = FENCE.exec(text6) ?? [];
    if (fence) {
      if (run !== void 0 && info !== void 0 && run[0] === fence[0] && run.length >= fence.length && !info.trim())
        fence = null;
      lines.push({ text: text6, line, code: true });
      continue;
    }
    if (comment2) {
      if (text6.includes("-->")) comment2 = false;
      lines.push({ text: text6, line, code: true });
      continue;
    }
    if (run !== void 0 && info !== void 0 && !(run[0] === "`" && info.includes("`"))) {
      fence = run;
      fences.push({ line, info: info.trim() });
      lines.push({ text: text6, line, code: true });
      continue;
    }
    let visible = text6.replace(/<!--.*?-->/g, "");
    const open = visible.indexOf("<!--");
    if (open >= 0) {
      comment2 = true;
      visible = visible.slice(0, open);
    }
    lines.push({ text: visible, line, code: false });
    const [, hashes, title] = ATX.exec(visible) ?? [];
    const above = lines[i - 1];
    if (hashes !== void 0)
      addHeading(hashes.length, stripClosingHashes((title ?? "").trim()), line);
    else if (i > 0 && (SETEXT_1.test(visible) || SETEXT_2.test(visible)) && above && !above.code && !NOT_PARAGRAPH.test(above.text) && !ATX.test(above.text)) {
      addHeading(SETEXT_1.test(visible) ? 1 : 2, above.text.trim(), line - 1);
    }
    if (ORDERED.test(visible)) orderedList = true;
    if (visible.length > LINE_MAX) continue;
    for (const m of visible.matchAll(HTML_ID)) {
      const id = (m[1] ?? m[2] ?? "").trim().toLowerCase();
      if (id) anchors.add(id);
    }
    let rest = visible.replace(INLINE_CODE, (s2) => " ".repeat(s2.length));
    const [, label, href] = REF_DEF.exec(rest) ?? [];
    if (label !== void 0 && href !== void 0 && !label.startsWith("^")) {
      links2.push({ href, text: label, image: false, line });
      continue;
    }
    rest = rest.replace(IMAGE, (s2, alt, dest) => {
      links2.push({ href: unbracket(dest), text: alt, image: true, line });
      return "x".repeat(s2.length);
    });
    for (const [, linkText2, dest] of rest.matchAll(LINK))
      if (linkText2 !== void 0 && dest !== void 0)
        links2.push({
          href: unbracket(dest),
          text: linkText2,
          image: false,
          line
        });
    for (const m of rest.matchAll(HTML_IMG)) {
      const src = SRC.exec(m[0]);
      if (!src) continue;
      links2.push({
        href: src[1] ?? src[2] ?? "",
        text: ALT.test(m[0]) ? "(html alt)" : null,
        image: true,
        line
      });
    }
    if (hashes === void 0)
      words += (rest.replace(/\]\([^)]*\)/g, "]").match(WORD) ?? []).length;
  }
  return { lines, headings, links: links2, fences, anchors, words, orderedList };
}
function unbracket(dest) {
  return dest.startsWith("<") && dest.endsWith(">") ? dest.slice(1, -1) : dest;
}
function frontmatterLines(doc) {
  if (doc.fm.frontmatter === null) return [];
  return doc.fm.frontmatter.split(/\r\n|\r|\n/);
}
function fmKeyLine(doc, key, parent) {
  const lines = frontmatterLines(doc);
  const keyAt = (indent2) => new RegExp(`^${indent2}["']?${escapeRe(key)}["']?[ \\t]*:(?:[ \\t]|$)`);
  if (!parent) {
    const re = keyAt("");
    const i = lines.findIndex((l) => re.test(l));
    return i >= 0 ? i + 1 : 1;
  }
  const top = new RegExp(`^["']?${escapeRe(parent)}["']?[ \\t]*:`);
  const start = lines.findIndex((l) => top.test(l));
  if (start < 0) return 1;
  const nested = keyAt("[ \\t]+");
  for (const [k, l] of lines.slice(start + 1).entries()) {
    if (/^\S/.test(l)) break;
    if (nested.test(l)) return start + k + 2;
  }
  return start + 1;
}
function fmLineMatching(doc, re) {
  const lines = frontmatterLines(doc);
  const i = lines.slice(1, -1).findIndex((l) => re.test(l));
  return i >= 0 ? i + 2 : 1;
}
function escapeRe(s2) {
  return s2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

var DEP = {
  file: (path2) => `f:${path2}`,
  folder: (path2) => `d:${path2}`,
  doc: (path2) => `doc:${path2}`,
  read: (path2) => `r:${path2}`,
  basename: (name) => `bn:${name}`,
  folderTail: (tail) => `ds:${tail}`,
  lowercase: (path2) => `ci:${path2}`,
  coversAny: (glob) => `cov:${glob}`,
  coversCount: (glob) => `covn:${glob}`,
  derived: (name) => `dv:${name}`,
  derivedLookup: (name, arg, answer) => `dl:${name}|${arg}|${answer}`,
  owners: "owners",
  allFiles: "files:*",
  allDocs: "docs:*"
};
var tracking = new WeakMap();
var baseOf = (ctx) => tracking.get(ctx)?.base ?? ctx;
var note = (ctx, key) => tracking.get(ctx)?.record(key);
var basenameCache = new WeakMap();
var baseName = (path2) => path2.slice(path2.lastIndexOf("/") + 1);
function filesNamed(ctx, name) {
  note(ctx, DEP.basename(name));
  const base7 = baseOf(ctx);
  let map3 = basenameCache.get(base7.fileSet);
  if (!map3) {
    map3 = new Map();
    for (const f of base7.input.files) {
      const b = baseName(f);
      const list3 = map3.get(b);
      if (list3) list3.push(f);
      else map3.set(b, [f]);
    }
    basenameCache.set(base7.fileSet, map3);
  }
  return map3.get(name) ?? [];
}
function folderEndsWith(ctx, tail) {
  note(ctx, DEP.folderTail(tail));
  for (const f of baseOf(ctx).folderSet) if (f.endsWith(tail)) return true;
  return false;
}
function filesByLowercase(ctx, lowered) {
  for (const l of lowered) note(ctx, DEP.lowercase(l));
  return baseOf(ctx).input.files.filter(
    (f) => lowered.includes(f.toLowerCase())
  );
}
function coversAnyFile(ctx, glob) {
  note(ctx, DEP.coversAny(glob));
  return baseOf(ctx).input.files.some((f) => matchesCovers(glob, f));
}
function coversFileCount(ctx, glob) {
  note(ctx, DEP.coversCount(glob));
  return baseOf(ctx).input.files.filter((f) => matchesCovers(glob, f)).length;
}
var DERIVED = new Map();
function registerDerived(name, compute) {
  DERIVED.set(name, compute);
  return (ctx) => {
    note(ctx, DEP.derived(name));
    return compute(baseOf(ctx));
  };
}
var LOOKUPS = new Map();
function registerDerivedLookup(name, compute, look) {
  registerDerived(name, compute);
  const answer = (ctx, arg) => look(compute(ctx), arg);
  LOOKUPS.set(name, (ctx, arg) => String(answer(ctx, arg)));
  return (ctx, arg) => {
    const base7 = baseOf(ctx);
    const value = answer(base7, arg);
    note(ctx, DEP.derivedLookup(name, arg, String(value)));
    return value;
  };
}

function coversOf(doc) {
  const v = doc.fm.problem === null ? doc.fm.data?.covers : void 0;
  const list3 = Array.isArray(v) ? v : v === void 0 ? [] : [v];
  const keyLine = fmKeyLine(doc, "covers");
  const lines = (doc.fm.frontmatter ?? "").split(/\r\n|\r|\n/);
  return list3.filter((g) => typeof g === "string" && g.trim() !== "").map((g) => {
    const glob = g.trim();
    const at = lines.findIndex((l, i) => i + 1 > keyLine && l.includes(glob));
    return { glob, line: at >= 0 ? at + 1 : keyLine };
  });
}
function describesCurrentBehaviour(doc, freshnessExclude) {
  if (doc.docType === "adr") return false;
  return !freshnessExclude.some((g) => matchesCovers(g, doc.path));
}
var base = {
  fixable: false,
  context: "repo",
  scope: "doc",
  dimension: "freshness"
};
var coversNoMatch = {
  ...base,
  id: "freshness/covers-no-match",
  defaultSeverity: "warn",
  docs: "Every `covers` glob matches at least one file, or the doc is never flagged when its code changes.",
  check(doc, ctx) {
    if (!describesCurrentBehaviour(doc, ctx.freshnessExclude)) return [];
    const out = [];
    for (const { glob, line } of coversOf(doc))
      if (!coversAnyFile(ctx, glob))
        out.push({
          file: doc.path,
          line,
          message: `The \`covers\` glob \`${glob}\` matches no file, so changes to the code this doc describes never flag it. Fix the path (was the code moved or renamed?), or remove the glob.`
        });
    return out;
  }
};
var WHOLE_TOP_FOLDER = /^[^/*]+(?:\/\*\*?)?\/?$/;
var coversTooBroad = {
  ...base,
  id: "covers/too-broad",
  defaultSeverity: "warn",
  docs: "A `covers` glob names the code the doc describes, not a whole folder of unrelated files.",
  check(doc, ctx) {
    const out = [];
    for (const { glob, line } of coversOf(doc)) {
      const n = coversFileCount(ctx, glob);
      const top = WHOLE_TOP_FOLDER.test(glob) && ctx.folderSet.has(glob.replace(/\/.*$/, ""));
      if (n <= FOLDER_FILES_MAX && !top) continue;
      out.push({
        file: doc.path,
        line,
        message: top ? `The \`covers\` glob \`${glob}\` is a whole top-level folder (${n} files), so almost any change flags this doc. Name the files or the narrow folder the doc describes.` : `The \`covers\` glob \`${glob}\` matches ${n} files (more than ${FOLDER_FILES_MAX}), so most changes flag this doc. Narrow it to what the doc describes.`
      });
    }
    return out;
  }
};
var COVERS_RULES = [coversNoMatch, coversTooBroad];

var CODE_CHANGED_RULE = "docs/code-changed-without-doc";
var DOCS_NOT_NEEDED_LABEL = "docs-not-needed";
var DOCS_REVIEWED_TRAILER = "Docs-reviewed";
var PATHS_IN_MESSAGE = 3;
var NO_SETTINGS = {
  ignore: [],
  errorDocTypes: [],
  errorPaths: []
};
var repoPath = (p) => p.trim().replace(/\\/g, "/").replace(/^(\.\/)+/, "").replace(/^\/+/, "");
function patchLines(patch) {
  const added = [];
  const removed = [];
  let inHunk = false;
  for (const line of patch.split(/\r\n|\r|\n/)) {
    if (line.startsWith("@@")) inHunk = true;
    else if (line.startsWith("diff --git ")) inHunk = false;
    else if (!inHunk) continue;
    else if (line.startsWith("+")) added.push(line.slice(1));
    else if (line.startsWith("-")) removed.push(line.slice(1));
  }
  return { added, removed };
}
function patchIsFormattingOnly(patch) {
  const { added, removed } = patchLines(patch);
  if (added.length === 0 && removed.length === 0) return false;
  const squash = (ls) => ls.join("").replace(/\s+/g, "");
  return squash(added) === squash(removed);
}
var LAST_REVIEWED_LINE = /^[ \t]*["']?(?:last_reviewed|last_verified)["']?[ \t]*:[ \t]*\S/;
function patchBumpsLastReviewed(patch) {
  return patchLines(patch).added.some((l) => LAST_REVIEWED_LINE.test(l));
}
function docOwners(doc, codeOwners) {
  const v = doc.fm.problem === null ? doc.fm.data?.owner : void 0;
  const list3 = (Array.isArray(v) ? v : [v]).filter((x) => typeof x === "string" && x.trim() !== "").map((x) => x.trim());
  if (list3.length > 0) return list3;
  return codeOwners ? ownersOf(codeOwners.rules, doc.path) : [];
}
function linesNaming(doc, path2) {
  const out = [];
  const lines = doc.raw.split(/\r\n|\r|\n/);
  const boundary = /[A-Za-z0-9_.\-/]/;
  for (const [k, l] of lines.slice(doc.bodyLine - 1).entries()) {
    for (let at = l.indexOf(path2); at >= 0; at = l.indexOf(path2, at + 1)) {
      let j = at;
      while (j > 0 && (l[j - 1] === "/" || l[j - 1] === ".")) j--;
      const before = l.charAt(j - 1);
      const after = l.charAt(at + path2.length);
      if (!boundary.test(before) && (after === "" || !boundary.test(after))) {
        out.push(doc.bodyLine + k);
        break;
      }
    }
  }
  return out;
}
var WHITESPACE_MATTERS = /\.(py|pyi|ya?ml|haml|pug|jade|slim|sass|styl|coffee|nim|fs|fsx)$|(^|\/)(Makefile|GNUmakefile|[^/]*\.mk)$/i;
function ignoredByPath(f, settings) {
  if (f.pureRename) return true;
  const paths = f.from ? [f.from, f.path] : [f.path];
  if (paths.some((p) => !isCoverableFile(p))) return true;
  return settings.ignore.some((g) => paths.some((p) => matchesCovers(g, p)));
}
function formattingOnlyCheck(patch) {
  const seen = new Map();
  return (f) => {
    let v = seen.get(f);
    if (v === void 0) {
      const text6 = (f.status === "modified" || f.status === "renamed") && !WHITESPACE_MATTERS.test(f.path) ? patch?.(f.path) ?? null : null;
      v = text6 !== null && patchIsFormattingOnly(text6);
      seen.set(f, v);
    }
    return v;
  };
}
function docsForChange(input) {
  const { changes } = input;
  const files = changes.files;
  if (!files) return [];
  const settings = input.settings ?? NO_SETTINGS;
  const counted = files.filter((f) => !ignoredByPath(f, settings));
  const formattingOnly = formattingOnlyCheck(changes.patch);
  const moves = files.filter(
    (f) => f.status === "renamed" && f.from !== void 0 && isCoverableFile(f.from) && isCoverableFile(f.path)
  );
  const edited = new Map();
  for (const f of files) if (f.status !== "removed") edited.set(f.path, f);
  const reviewed = new Set((changes.docsReviewed ?? []).map(repoPath));
  const labelled = (changes.labels ?? []).some(
    (l) => l.trim().toLowerCase() === DOCS_NOT_NEEDED_LABEL
  );
  const out = [];
  for (const doc of input.docs) {
    if (!describesCurrentBehaviour(doc, input.freshnessExclude)) continue;
    const globs = coversOf(doc);
    if (globs.length === 0) continue;
    const firstLine = (p) => globs.find((g) => matchesCovers(g.glob, p))?.line;
    const paths = [];
    let line;
    for (const f of counted) {
      const at = firstLine(f.path) ?? (f.from ? firstLine(f.from) : void 0);
      if (at === void 0 || formattingOnly(f)) continue;
      if (!paths.includes(f.path)) paths.push(f.path);
      line = Math.min(line ?? at, at);
    }
    const renames = [];
    for (const f of moves) {
      if (globs.some((g2) => matchesCovers(g2.glob, f.path))) continue;
      const g = globs.find((x) => matchesCovers(x.glob, f.from));
      if (!g) continue;
      renames.push({
        from: f.from,
        to: f.path,
        glob: g.glob,
        globLine: g.line,
        replace: g.glob === f.from,
        links: linesNaming(doc, f.from)
      });
      line = Math.min(line ?? g.line, g.line);
    }
    if (line === void 0) continue;
    const own4 = edited.get(doc.path);
    const ownPatch = own4 ? changes.patch?.(doc.path) ?? null : null;
    const satisfied = own4 && !own4.pureRename ? ownPatch !== null && patchBumpsLastReviewed(ownPatch) ? "last-reviewed" : "edited" : reviewed.has(doc.path) ? "trailer" : labelled ? "label" : null;
    out.push({
      path: doc.path,
      title: doc.title,
      owners: docOwners(doc, input.codeOwners),
      paths,
      renames,
      satisfied,
      line,
      error: doc.docType !== null && settings.errorDocTypes.includes(doc.docType) || settings.errorPaths.some((g) => matchesCovers(g, doc.path))
    });
  }
  return out.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
}
var SATISFIED_WORDS = {
  edited: "updated in this PR",
  "last-reviewed": "confirmed in this PR (`last_reviewed` bumped)",
  trailer: `confirmed by a \`${DOCS_REVIEWED_TRAILER}:\` trailer`,
  label: `not needed (labeled \`${DOCS_NOT_NEEDED_LABEL}\`)`,
  open: "to update or confirm"
};
var CODE_CHANGED_HINT = `To confirm a doc is still right, bump its \`last_reviewed\`, add a \`${DOCS_REVIEWED_TRAILER}: <doc path>\` trailer to a commit message, or label the pull request \`${DOCS_NOT_NEEDED_LABEL}\` for a change with no behavior change. Your coding agent can draft the update with the \`ilumd-docs-for-change\` skill.`;
var listed = (paths) => {
  const shown = paths.slice(0, PATHS_IN_MESSAGE).map((p) => `\`${p}\``);
  const more = paths.length - shown.length;
  if (more > 0) return `${shown.join(", ")} and ${more} more`;
  return shown.length > 1 ? `${shown.slice(0, -1).join(", ")} and ${shown.at(-1)}` : shown.join("");
};
function renameSentence(r) {
  const fix = r.replace ? `in \`covers\`, replace \`${r.from}\` with \`${r.to}\`` : `add \`${r.to}\` to \`covers\``;
  const links2 = r.links.length === 0 ? "" : `, and change the path on line${r.links.length === 1 ? "" : "s"} ${r.links.join(", ")}`;
  return `\`${r.from}\` moved to \`${r.to}\`: ${fix}${links2}.`;
}
function codeChangedMessage(d) {
  const owner = d.owners.length === 0 ? "" : ` (owner${d.owners.length === 1 ? "" : "s"} ${d.owners.join(", ")})`;
  const parts = [];
  if (d.paths.length > 0)
    parts.push(
      `This PR changes ${listed(d.paths)}. \`${d.path}\`${owner} describes ${d.paths.length === 1 ? "it" : "them"}. Update it, or confirm it's still right.`
    );
  else
    parts.push(
      `This PR moves code that \`${d.path}\`${owner} covers, so its \`covers\` no longer finds it.`
    );
  for (const r of d.renames) parts.push(renameSentence(r));
  return parts.join(" ");
}
var codeChangedWithoutDoc = {
  id: CODE_CHANGED_RULE,
  defaultSeverity: "warn",
  fixable: false,
  dimension: "freshness",
  context: "repo",
  scope: "repo",
  needs: "changes",
  docs: "A change to code a doc's `covers` matches updates that doc, or says it is still right.",
  check(input, ctx) {
    if (!input.changes) return [];
    const docs = docsForChange({
      docs: input.docs,
      changes: input.changes,
      codeOwners: ctx.codeOwners,
      freshnessExclude: ctx.freshnessExclude,
      settings: ctx.codeChanged
    });
    const out = [];
    for (const d of docs) {
      if (d.satisfied) continue;
      out.push({
        file: d.path,
        line: d.line,
        message: codeChangedMessage(d),
        ...d.error ? { minSeverity: "error" } : {}
      });
    }
    return out;
  }
};

var ANNOTATIONS_MAX = 10;
var esc = (v) => v.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
var prop = (v) => esc(v).replace(/:/g, "%3A").replace(/,/g, "%2C");
var level = (s2) => s2 === "error" ? "error" : s2 === "warn" ? "warning" : "notice";
function githubAnnotations(fresh) {
  return fresh.slice(0, ANNOTATIONS_MAX).map(
    (f) => `::${level(f.severity)} file=${prop(f.file)}${f.line ? `,line=${f.line}` : ""},title=${prop(f.ruleId)}::${esc(f.message)}`
  );
}
function reviewerLines(changeDocs, fresh, style) {
  if (!changeDocs) return [];
  if (changeDocs.length === 0)
    return ["", "Docs checked: no covered docs affected."];
  const code3 = (s2) => style === "markdown" ? `\`${s2}\`` : s2;
  const out = [
    "",
    "Docs for the reviewer (this change touches their `covers`):"
  ];
  for (const d of changeDocs) {
    const owner = d.owners.length ? ` (owner ${d.owners.join(", ")})` : "";
    const paths = [...d.paths, ...d.renames.map((r) => r.to)];
    out.push(
      `${style === "markdown" ? "-" : " "} ${code3(d.path)}${owner}: ${SATISFIED_WORDS[d.satisfied ?? "open"]}. Covers ${paths.map(code3).join(", ")}.`
    );
  }
  if (fresh.some((f) => f.ruleId === CODE_CHANGED_RULE))
    out.push("", CODE_CHANGED_HINT);
  return out;
}
function githubSummary(input) {
  const { fresh, baselined } = input;
  return [
    `### ${input.title ?? "Docs check"}: ${fresh.length} new finding${fresh.length === 1 ? "" : "s"}${baselined ? `, ${baselined} already in the baseline` : ""}`,
    "",
    ...fresh.length ? [
      "| File | Line | Severity | Rule | What to do |",
      "|---|---|---|---|---|",
      ...fresh.map(
        (f) => `| \`${f.file}\` | ${f.line ?? ""} | ${f.severity} | \`${f.ruleId}\` | ${f.message.replace(/\|/g, "\\|").replace(/\r?\n/g, " ")} |`
      )
    ] : ["No new problems."],
    ...reviewerLines(input.changeDocs, fresh, "markdown")
  ].join("\n");
}

var import_yaml = __toESM(require_dist());

var BOM = "\uFEFF";
var YAML_LINE = /^(?:#|-(?:[ \t]|$)|\.\.\.[ \t]*$|[^\s#:][^:]*:(?:[ \t]|$)|["'][^"']*["'][ \t]*:(?:[ \t]|$))/;
var TOML_LINE = /^(?:#|\[{1,2}[^\]]+\]{1,2}[ \t]*(?:#.*)?$|["']?[\w.-]+["']?[ \t]*(?:\.[ \t]*["']?[\w-]+["']?[ \t]*)*=|[\]}]|"""|''')/;
function looksLikeMetadata(lines, toml) {
  const [first] = lines;
  if (first === void 0) return true;
  if (first.trim() === "") return false;
  const line = toml ? TOML_LINE : YAML_LINE;
  return lines.every(
    (l) => l.trim() === "" || /^[ \t]/.test(l) || line.test(l)
  );
}
function splitFrontmatter(raw) {
  const none = { frontmatter: null, body: raw };
  const start = raw.startsWith(BOM) ? 1 : 0;
  const fence = raw.slice(start, start + 3);
  if (fence !== "---" && fence !== "+++") return none;
  const lines = [];
  const eol = /\r\n|\r|\n/g;
  let from = start;
  for (let m = eol.exec(raw); m; m = eol.exec(raw)) {
    lines.push({ text: raw.slice(from, m.index), end: m.index + m[0].length });
    from = m.index + m[0].length;
  }
  lines.push({ text: raw.slice(from), end: raw.length });
  const isFence = (l) => l.startsWith(fence) && /^[ \t]*$/.test(l.slice(3));
  const [opening] = lines;
  if (!opening || !isFence(opening.text) || lines.length < 2) return none;
  for (const [i, closing] of lines.entries()) {
    if (i === 0 || !isFence(closing.text)) continue;
    const content3 = lines.slice(1, i).map((l) => l.text);
    if (!looksLikeMetadata(content3, fence === "+++")) return none;
    return {
      frontmatter: raw.slice(0, closing.end),
      body: raw.slice(closing.end)
    };
  }
  return none;
}

var FRONTMATTER_MAX_CHARS = 16 * 1024;
function frontmatterText(frontmatter) {
  const lines = frontmatter.replace(/^﻿/, "").split(/\r\n|\r|\n/);
  if (lines[lines.length - 1] === "") lines.pop();
  return lines.slice(1, -1).join("\n");
}
var isMapping = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function readFrontmatter(raw) {
  const { frontmatter, body } = splitFrontmatter(raw);
  if (frontmatter === null)
    return { frontmatter, text: null, data: null, problem: null, body };
  const text6 = frontmatterText(frontmatter);
  const fail = (problem) => ({
    frontmatter,
    text: text6,
    data: null,
    problem,
    body
  });
  if (frontmatter.replace(/^﻿/, "").startsWith("+++")) return fail("toml");
  if (text6.length > FRONTMATTER_MAX_CHARS) return fail("too-large");
  if (text6.trim() === "")
    return { frontmatter, text: text6, data: {}, problem: null, body };
  let doc;
  try {
    doc = (0, import_yaml.parseDocument)(text6, {
      schema: "core",
      customTags: [],
      uniqueKeys: true,
      prettyErrors: false
    });
  } catch {
    return fail("invalid");
  }
  const problems = [...doc.errors, ...doc.warnings];
  if (problems.length > 0) {
    if (problems.some((p) => p.code === "DUPLICATE_KEY"))
      return fail("duplicate-key");
    if (problems.some((p) => /tag/i.test(p.message))) return fail("tag");
    return fail("invalid");
  }
  let data;
  try {
    data = doc.toJS({ maxAliasCount: 0 });
  } catch {
    return fail("alias");
  }
  if (!isMapping(data)) return fail("not-mapping");
  return { frontmatter, text: text6, data, problem: null, body };
}
var FENCE2 = /^ {0,3}(`{3,}|~{3,})/;
var ATX_H1 = /^ {0,3}#[ \t]+(.*)$/;
function stripClosingHashes2(text6) {
  let end = text6.length;
  while (end > 0 && text6[end - 1] === "#") end--;
  if (end === text6.length || end === 0) return text6;
  return /[ \t]/.test(text6.charAt(end - 1)) ? text6.slice(0, end).trimEnd() : text6;
}
function firstBodyH1(body) {
  let fence = null;
  for (const line of body.split(/\r\n|\r|\n/)) {
    const run = FENCE2.exec(line)?.[1];
    if (fence) {
      if (run !== void 0 && run[0] === fence[0] && run.length >= fence.length)
        fence = null;
      continue;
    }
    if (run !== void 0) {
      fence = run;
      continue;
    }
    const heading2 = ATX_H1.exec(line)?.[1];
    if (heading2 !== void 0) {
      const title = stripClosingHashes2(heading2.trim());
      if (title) return title;
    }
  }
  return null;
}

var SYNCED = /\.(?:md|markdown|mdown|mkdn)$/i;
var NOT_SYNCED = /\.mdx$/i;
function isSyncedMarkdown(path2) {
  return SYNCED.test(path2);
}
function isUnsyncedDocument(path2) {
  return NOT_SYNCED.test(path2);
}
function markdownBaseName(path2) {
  const file = path2.split("/").pop() ?? path2;
  return file.replace(SYNCED, "");
}

var RELEASE_FOLDER = /^(changelogs?|release[-_]?notes|releases|whats[-_]?new|updates)$/i;
function inReleaseFolder(path2) {
  return path2.split("/").slice(0, -1).slice(0, 3).some((s2) => RELEASE_FOLDER.test(s2));
}
function isReleaseNote(doc) {
  if (doc.docType === "release-note") return true;
  if (doc.implied || /^index$/i.test(markdownBaseName(doc.path))) return false;
  return inReleaseFolder(doc.path);
}

var KEEPER_REJECT_REASONS = [
  "too_small",
  "self_explanatory",
  "duplicate",
  "already_documented",
  "wrong",
  "other"
];
var CLOSED_UNMERGED = "closed_unmerged";
var REVERTED = "reverted";
function rejectCode(origin, reason) {
  if (origin === "closed")
    return reason === null ? CLOSED_UNMERGED : `closed_${reason}`;
  return reason === null ? REVERTED : `${REVERTED}_${reason}`;
}
var PERSON_REJECT_CODES = [
  CLOSED_UNMERGED,
  REVERTED,
  ...KEEPER_REJECT_REASONS.flatMap((r) => [
    rejectCode("closed", r),
    rejectCode("reverted", r)
  ])
];

var INDEX_START = "<!-- ilumd:docs-index -->";
var INDEX_END = "<!-- /ilumd:docs-index -->";
var INDEX_MAX_LINES = 40;
var DOCS_PER_LINE = 6;
var POINTER_PREFIX = "ilumd-docs-";
var POINTER_HEADER = "<!-- Generated by ilumd-docs from each doc's `covers`. Don't edit by hand: run `ilumd-docs agents export`. -->";
var AGENT_TOOLS = [
  "claude",
  "copilot",
  "cursor"
];
var TOOL_NAME = {
  claude: "Claude Code",
  copilot: "Copilot",
  cursor: "Cursor"
};
var TOOL_DIR = {
  claude: { dir: ".claude/rules", ext: ".md" },
  copilot: { dir: ".github/instructions", ext: ".instructions.md" },
  cursor: { dir: ".cursor/rules", ext: ".mdc" }
};
var INDEX_OVERHEAD = 8;
var INDEX_AREA_LINES = INDEX_MAX_LINES - INDEX_OVERHEAD;
var byText = (a, b) => a < b ? -1 : a > b ? 1 : 0;
var CONTROL = /[\u0000-\u001f\u007f]/;
function indexedDocs(docs, exclude = []) {
  const out = [];
  for (const d of docs) {
    if (d.fm.problem !== null || d.implied === "agents" || d.implied === "skill")
      continue;
    if (CONTROL.test(d.path)) continue;
    if (exclude.some((g) => matchesCovers(g, d.path))) continue;
    const v = d.fm.data?.covers;
    const list3 = Array.isArray(v) ? v : v === void 0 ? [] : [v];
    const covers = [
      ...new Set(
        list3.filter((g) => typeof g === "string").map((g) => g.trim()).filter((g) => g !== "" && !CONTROL.test(g))
      )
    ].sort(byText);
    if (covers.length === 0) continue;
    out.push({ path: d.path, title: d.title, covers });
  }
  return out.sort((a, b) => byText(a.path, b.path));
}
function areaOf(glob) {
  const parts = glob.replace(/^\.\//, "").split("/");
  const firstWild = parts.findIndex((p) => p.includes("*"));
  const fixed = firstWild < 0 ? parts.slice(0, -1) : parts.slice(0, firstWild);
  const segs = fixed.filter((p) => p !== "" && p !== ".");
  return segs.length === 0 ? "" : `${segs.join("/")}/`;
}
var depthOf = (prefix) => prefix === "" ? 0 : prefix.split("/").length - 1;
var parentOf = (prefix) => {
  if (prefix === "") return "";
  const segs = prefix.slice(0, -1).split("/");
  return segs.length === 1 ? "" : `${segs.slice(0, -1).join("/")}/`;
};
function docsAreas(docs, maxAreas = INDEX_AREA_LINES) {
  const areas = new Map();
  for (const doc of docs)
    for (const glob of doc.covers) {
      const prefix = areaOf(glob);
      areas.set(prefix, [
        ...areas.get(prefix) ?? [],
        { doc, glob, depth: depthOf(prefix) }
      ]);
    }
  const limit = Math.max(1, maxAreas);
  while (areas.size > limit) {
    const deepest = Math.max(...[...areas.keys()].map(depthOf));
    if (deepest <= 1) break;
    const groups = new Map();
    for (const prefix of areas.keys())
      if (depthOf(prefix) === deepest) {
        const p = parentOf(prefix);
        groups.set(p, [...groups.get(p) ?? [], prefix]);
      }
    const saving = (parent2, members2) => members2.length - (areas.has(parent2) ? 0 : 1);
    const best = [...groups].sort(
      ([pa, ma], [pb, mb]) => saving(pb, mb) - saving(pa, ma) || byText(pa, pb)
    )[0];
    if (!best) throw new Error(`No areas at depth ${deepest} to fold`);
    const [parent, members] = best;
    const merged = [...areas.get(parent) ?? []];
    for (const m of members) {
      merged.push(...areas.get(m) ?? []);
      areas.delete(m);
    }
    areas.set(parent, merged);
  }
  return [...areas].map(([prefix, entries]) => {
    const byDoc = new Map();
    for (const e of entries) {
      const seen = byDoc.get(e.doc.path);
      if (!seen || e.depth > seen.depth)
        byDoc.set(e.doc.path, { doc: e.doc, depth: e.depth });
    }
    return {
      prefix,
      docs: [...byDoc.values()].sort((a, b) => b.depth - a.depth || byText(a.doc.path, b.doc.path)).map(({ doc, depth }) => ({
        path: doc.path,
        title: doc.title,
        depth
      })),
      globs: [...new Set(entries.map((e) => e.glob))].sort(byText)
    };
  }).sort((a, b) => byText(a.prefix, b.prefix));
}
function linkText(title) {
  const one3 = title.replace(/[\r\n\t]+/g, " ").replace(/[[\]<>`]/g, "").replace(/\s{2,}/g, " ").trim();
  const t = one3 || "Untitled";
  return t.length > 80 ? `${t.slice(0, 79)}\u2026` : t;
}
function linkDest(path2) {
  return /[\s()]/.test(path2) ? `<${path2}>` : path2;
}
var LABEL_GLOBS_MAX = 3;
var areaLabel = (a) => a.globs.length <= LABEL_GLOBS_MAX ? a.globs.map((g) => `\`${g}\``).join(", ") : a.prefix === "" ? "Files at the root" : `\`${a.prefix}\``;
var moreDocs = (n) => n > 0 ? `, and ${n} more` : "";
function buildIndexSection(areas) {
  const lines = [
    INDEX_START,
    "",
    "## Docs by area",
    "",
    "Generated by `ilumd-docs agents export` from each doc's `covers`: don't edit it by hand. Before changing code in an area, read its docs.",
    ""
  ];
  if (areas.length === 0)
    lines.push("No doc declares `covers` yet, so there is nothing to index.");
  const shown = areas.length > INDEX_AREA_LINES ? areas.slice(0, INDEX_AREA_LINES - 1) : areas;
  for (const a of shown) {
    const docs = a.docs.slice(0, DOCS_PER_LINE);
    lines.push(
      `- ${areaLabel(a)}: ${docs.map((d) => `[${linkText(d.title)}](${linkDest(d.path)})`).join(", ")}${moreDocs(a.docs.length - docs.length)}`
    );
  }
  if (shown.length < areas.length) {
    const n = areas.length - shown.length;
    lines.push(
      `- ${n} more ${n === 1 ? "area" : "areas"}: each doc names the code it describes in its \`covers\` front matter.`
    );
  }
  lines.push("", INDEX_END);
  return lines;
}
var FENCE3 = /^ {0,3}(`{3,}|~{3,})/;
function findIndexMarkers(raw) {
  const lines = raw.replace(/^﻿/, "").split(/\r\n|\r|\n/);
  const starts = [];
  const ends = [];
  let fence = null;
  lines.forEach((text6, i) => {
    const run = FENCE3.exec(text6)?.[1];
    if (run !== void 0) {
      if (fence === null) fence = run.charAt(0);
      else if (run.startsWith(fence)) fence = null;
      return;
    }
    if (fence !== null) return;
    const t = text6.trim();
    if (t === INDEX_START) starts.push(i + 1);
    else if (t === INDEX_END) ends.push(i + 1);
  });
  const [start, secondStart] = starts;
  const [end, secondEnd] = ends;
  if (secondStart !== void 0)
    return {
      state: "broken",
      line: secondStart,
      problem: `\`${INDEX_START}\` is there ${starts.length} times`
    };
  if (secondEnd !== void 0)
    return {
      state: "broken",
      line: secondEnd,
      problem: `\`${INDEX_END}\` is there ${ends.length} times`
    };
  if (start === void 0)
    return end === void 0 ? { state: "none" } : {
      state: "broken",
      line: end,
      problem: `\`${INDEX_END}\` has no \`${INDEX_START}\` before it`
    };
  if (end === void 0)
    return {
      state: "broken",
      line: start,
      problem: `\`${INDEX_START}\` has no \`${INDEX_END}\` after it`
    };
  if (end < start)
    return {
      state: "broken",
      line: end,
      problem: `\`${INDEX_END}\` comes before \`${INDEX_START}\``
    };
  return { state: "ok", start, end };
}
var LINE_BREAK = /\r\n|\r|\n/;
function withIndexSection(raw, section) {
  const bom = raw.startsWith("\uFEFF") ? "\uFEFF" : "";
  const text6 = bom ? raw.slice(1) : raw;
  const eol = /\r\n|\r|\n/.exec(text6)?.[0] ?? "\n";
  const markers2 = findIndexMarkers(text6);
  if (markers2.state === "broken") return null;
  if (markers2.state === "none") {
    const body = text6.replace(/(?:\r\n|\r|\n)+$/, "");
    return `${bom}${body}${body ? `${eol}${eol}` : ""}${section.join(eol)}${eol}`;
  }
  const lines = text6.split(LINE_BREAK);
  const before = lines.slice(0, markers2.start - 1);
  const after = lines.slice(markers2.end);
  return bom + [...before, ...section, ...after].join(eol);
}
function currentIndexSection(raw) {
  const text6 = raw.replace(/^﻿/, "");
  const m = findIndexMarkers(text6);
  if (m.state !== "ok") return null;
  return text6.split(LINE_BREAK).slice(m.start - 1, m.end);
}
function toolGlob(glob) {
  return glob.replace(/^\.\//, "").replace(/[[\](){}?!+@,\\"']+/g, "*").replace(/\*{3,}/g, "**");
}
function areaSlug(prefix) {
  const s2 = prefix.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");
  return s2 || "root";
}
function areaStems(areas) {
  const used = new Map();
  return areas.map((a) => {
    const base7 = areaSlug(a.prefix);
    const n = (used.get(base7) ?? 0) + 1;
    used.set(base7, n);
    return n === 1 ? base7 : `${base7}-${n}`;
  });
}
var yamlQuoted = (s2) => `"${s2.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
function pointerLine(area) {
  const docs = area.docs.slice(0, DOCS_PER_LINE * 2);
  const named = docs.map((d) => `\`${d.path}\` (${linkText(d.title)})`);
  const list3 = named.length <= 1 ? named.join("") : `${named.slice(0, -1).join(", ")} and ${named[named.length - 1]}`;
  const more = area.docs.length - docs.length;
  return `Before changing this code, read ${list3}${more > 0 ? `, and ${more} more listed under "Docs by area" in AGENTS.md` : ""}.`;
}
function buildPointerFiles(areas, tools) {
  const stems = areaStems(areas);
  const out = [];
  for (const tool of AGENT_TOOLS) {
    if (!tools.includes(tool)) continue;
    const { dir, ext } = TOOL_DIR[tool];
    areas.forEach((area, i) => {
      const globs = [...new Set(area.globs.map(toolGlob))].sort(byText);
      const where2 = area.prefix === "" ? "files at the root" : area.prefix;
      const head = tool === "claude" ? [
        "---",
        "paths:",
        ...globs.map((g) => `  - ${yamlQuoted(g)}`),
        "---"
      ] : tool === "copilot" ? ["---", `applyTo: ${yamlQuoted(globs.join(","))}`, "---"] : [
        "---",
        `description: Docs to read before changing ${where2}`,
        `globs: ${globs.join(",")}`,
        "alwaysApply: false",
        "---"
      ];
      out.push({
        path: `${dir}/${POINTER_PREFIX}${stems[i]}${ext}`,
        tool,
        content: [...head, "", POINTER_HEADER, "", pointerLine(area), ""].join(
          "\n"
        )
      });
    });
  }
  return out.sort((a, b) => byText(a.path, b.path));
}
function pointerToolOf(path2) {
  for (const tool of AGENT_TOOLS) {
    const { dir, ext } = TOOL_DIR[tool];
    const prefix = `${dir}/${POINTER_PREFIX}`;
    if (path2.startsWith(prefix) && path2.endsWith(ext) && !path2.slice(prefix.length).includes("/"))
      return tool;
  }
  return null;
}
function detectAgentTools(fileSet, folderSet) {
  const out = [];
  if (folderSet.has(".claude")) out.push("claude");
  if (folderSet.has(".github/instructions") || fileSet.has(".github/copilot-instructions.md"))
    out.push("copilot");
  if (folderSet.has(".cursor") || fileSet.has(".cursorrules"))
    out.push("cursor");
  return out;
}
function sameText(a, b) {
  const norm = (s2) => s2.replace(/^﻿/, "").replace(/\r\n|\r/g, "\n").replace(/\n+$/, "");
  return norm(a) === norm(b);
}

var base2 = {
  dimension: "accuracy",
  context: "repo",
  scope: "doc"
};
var LINE_MAX2 = 2e4;
function codeSpans(line) {
  const out = [];
  if (line.length > LINE_MAX2) return out;
  let i = 0;
  while (i < line.length) {
    if (line[i] !== "`") {
      i++;
      continue;
    }
    let j = i;
    while (j < line.length && line[j] === "`") j++;
    const n = j - i;
    let close = -1;
    let k = j;
    while (k < line.length) {
      if (line[k] !== "`") {
        k++;
        continue;
      }
      let m = k;
      while (m < line.length && line[m] === "`") m++;
      if (m - k === n) {
        close = k;
        break;
      }
      k = m;
    }
    if (close < 0) {
      i = j;
      continue;
    }
    let text6 = line.slice(j, close);
    if (text6.length >= 2 && text6.startsWith(" ") && text6.endsWith(" ") && text6.trim())
      text6 = text6.slice(1, -1);
    out.push({ text: text6, raw: line.slice(i, close + n), start: i, end: close + n });
    i = close + n;
  }
  return out;
}
function proseOf(line, spans) {
  let out = line;
  for (const s2 of spans)
    out = out.slice(0, s2.start) + " ".repeat(s2.end - s2.start) + out.slice(s2.end);
  return out;
}
var proseCache = new WeakMap();
function proseLines(doc) {
  const known2 = proseCache.get(doc);
  if (known2) return known2;
  const out = [];
  for (const line of scanDoc(doc).lines) {
    if (line.code || !line.text.includes("`")) continue;
    const spans = codeSpans(line.text);
    if (spans.length)
      out.push({ line, spans, prose: proseOf(line.text, spans) });
  }
  proseCache.set(doc, out);
  return out;
}
var CLOSE_FENCE = /^ {0,3}(`{3,}|~{3,})[ \t]*$/;
function fencedLines(doc) {
  const scan = scanDoc(doc);
  const byLine = new Map(scan.lines.map((l, i) => [l.line, i]));
  const out = [];
  for (const f of scan.fences) {
    const info = (f.info.split(/[\s{]/)[0] ?? "").toLowerCase();
    const i = (byLine.get(f.line) ?? -1) + 1;
    if (i <= 0) continue;
    for (let k = i; k < scan.lines.length; k++) {
      const l = scan.lines[k];
      if (!l || !l.code || CLOSE_FENCE.test(l.text)) break;
      if (l.text.length <= LINE_MAX2)
        out.push({ text: l.text, line: l.line, info });
    }
  }
  return out;
}
var SHELL_FENCE = new Set([
  "",
  "sh",
  "bash",
  "shell",
  "console",
  "zsh",
  "fish",
  "powershell",
  "pwsh",
  "ps1",
  "cmd",
  "bat",
  "terminal"
]);
var unprompt = (s2) => s2.replace(/^\s*(?:PS[^>]*>|[$>%#])\s+/, "");
var DECISION_FOLDER = /(?:^|\/)(?:adrs?|decisions)\//i;
function isRecord(doc, ctx) {
  return doc.docType === "adr" || !doc.implied && DECISION_FOLDER.test(doc.path) || isReleaseNote(doc) || ctx.freshnessExclude.some((g) => matchesCovers(g, doc.path));
}
var NOT_NOW = /\b(?:doesn['’]?t|does not|don['’]?t|do not|isn['’]?t|is not|aren['’]?t|no longer|not exist|never|retired?|retiring|removed?|removing|deleted?|deleting|moved|renamed|replaced|superseded|deprecated|obsolete|gone|was|were|used to|previously|formerly|old|legacy|will|would|planned|later|future|follow-?up|to do|todo|instead of|no)\b/i;
var TO_MAKE = /\b(?:new|create[sd]?|add(?:s|ed)?|extract(?:s|ed)?|introduc(?:e|es|ed)|stub(?:bed)?)\b[^`]{0,20}$/i;
var EXAMPLE = /\b(?:e\.g\.|for example|for instance|such as|examples?|look(?:s)? like)(?![\w])/i;
function quoted(line, at) {
  const before = line.slice(0, at);
  const straight = (before.match(/"/g) ?? []).length;
  const open = (before.match(/“/g) ?? []).length;
  const close = (before.match(/”/g) ?? []).length;
  return straight % 2 === 1 || open > close;
}
function notAClaim(prose, lineText, span) {
  const before = prose.slice(0, span.start);
  return NOT_NOW.test(prose) || EXAMPLE.test(prose) || quoted(lineText, span.start) || ILLUSTRATION.test(before) || TO_MAKE.test(before) || OTHER_REPO.test(lineText.slice(0, span.start + 1));
}
var ILLUSTRATION = /\b(?:paths|files|folders|directories|commands|scripts|names|vars|variables|keys|functions|components|types|identifiers)\s*\(\s*$/i;
var OTHER_REPO = /(?:^|[\s(])[a-z0-9]+(?:[-/][a-z0-9]+)+(?:['’]s)?[ \t]+`/;
var dirOf = (path2) => path2.includes("/") ? path2.slice(0, path2.lastIndexOf("/")) : "";
var baseName2 = (path2) => path2.slice(path2.lastIndexOf("/") + 1);
var KNOWN_EXT = new Set(
  "md mdx markdown txt ts tsx js jsx mjs cjs mts cts json jsonc yml yaml toml sql css scss sass less html htm py rb go rs java kt swift php cs sh bash zsh ps1 svg png jpg jpeg gif webp ico pdf csv xml ini cfg conf env lock prisma graphql gql proto vue svelte astro".split(
    " "
  )
);
var MODULE_EXT = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".mts"];
var PLACEHOLDER = /^(?:x|y|z|a|b|c|foo|bar|baz|qux|example|examples?-.*|sample|my[-_].*|your[-_].*|some[-_].*|path|to|name|file|folder|dir|thing|stuff|xxx+|NNNN.*|YYYY.*|\d{4}-x+.*|n+)(?:\.[A-Za-z0-9]+)*$/i;
var UNTRACKED_DIR = /^(?:node_modules|dist|build|out|\.next|\.nuxt|\.vercel|\.turbo|\.git|coverage|target|tmp|\.cache|\.svelte-kit)(?:\/|$)/;
function pathClaim(span) {
  let p = span.trim();
  if (!p || /\s/.test(p) || p.length > 200) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(p) || /^www\./i.test(p)) return null;
  if (/^[~$%/\\]/.test(p) || p.includes("\\")) return null;
  if (/[<>{}*?|"'`,;=()!…^]/.test(p) || p.includes("...")) return null;
  p = p.replace(/^(?:\.\/)+/, "");
  p = p.replace(/(?::\d+(?:[-:]\d+)?|#L\d+(?:-L?\d+)?)$/, "");
  if (p.includes("#")) return null;
  const alias = p.startsWith("@/");
  if (alias)
    p = p.slice(2);
  else if (p.startsWith("@")) return null;
  if (!p || /^\.+$/.test(p)) return null;
  const folder = p.endsWith("/");
  const segs = (folder ? p.slice(0, -1) : p).split("/");
  if (segs.some((g) => g === "" || g === ".")) return null;
  if (segs.some((g) => g !== ".." && PLACEHOLDER.test(g))) return null;
  if (UNTRACKED_DIR.test(segs.filter((g) => g !== "..").join("/"))) return null;
  if (segs.filter((g) => g !== "..").length < 2) return null;
  const last = segs.at(-1);
  if (last === void 0) return null;
  const ext = /\.([A-Za-z0-9]{1,10})$/.exec(last)?.[1]?.toLowerCase();
  const hasExt = !!ext && KNOWN_EXT.has(ext);
  if (!folder && !hasExt && !alias) return null;
  return p;
}
var GITIGNORE_MAX_PATTERNS = 500;
var GITIGNORE_MAX_PATTERN_CHARS = 256;
function ignoreTokens(body) {
  const out = [];
  for (let i = 0; i < body.length; i++) {
    const ch = body.charAt(i);
    if (ch === "*") {
      let j = i;
      while (body[j + 1] === "*") j++;
      out.push({ kind: j > i ? "globstar" : "star" });
      i = j;
    } else if (ch === "?") out.push({ kind: "one" });
    else out.push({ kind: "char", ch });
  }
  return out;
}
function ignoreMatchFrom(tokens, path2, from) {
  let at = new Set([from]);
  for (const t of tokens) {
    const next = new Set();
    for (const i of at) {
      if (t.kind === "char") {
        if (path2[i] === t.ch) next.add(i + 1);
      } else if (t.kind === "one") {
        if (i < path2.length && path2[i] !== "/") next.add(i + 1);
      } else if (t.kind === "star") {
        next.add(i);
        for (let j = i; j < path2.length && path2[j] !== "/"; j++)
          next.add(j + 1);
      } else for (let j = i; j <= path2.length; j++) next.add(j);
    }
    if (next.size === 0) return false;
    at = next;
  }
  for (const i of at) if (i === path2.length || path2[i] === "/") return true;
  return false;
}
function gitignored(ctx) {
  if (!ctx.fileSet.has(".gitignore")) return () => false;
  const text6 = ctx.input.read?.(".gitignore");
  if (text6 == null) return null;
  const patterns = [];
  for (const raw of text6.split(/\r\n|\r|\n/)) {
    if (patterns.length >= GITIGNORE_MAX_PATTERNS) break;
    let line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith("!")) continue;
    if (line.length > GITIGNORE_MAX_PATTERN_CHARS) continue;
    line = line.replace(/\/+$/, "");
    const rooted = line.includes("/");
    line = line.replace(/^\//, "");
    if (line) patterns.push({ tokens: ignoreTokens(line), rooted });
  }
  return (path2) => patterns.some(({ tokens, rooted }) => {
    if (ignoreMatchFrom(tokens, path2, 0)) return true;
    if (rooted) return false;
    for (let i = 0; i < path2.length; i++)
      if (path2[i] === "/" && ignoreMatchFrom(tokens, path2, i + 1))
        return true;
    return false;
  });
}
function normalise(path2) {
  const out = [];
  for (const g of path2.split("/")) {
    if (g === "..") {
      if (out.length === 0) return null;
      out.pop();
    } else if (g && g !== ".") out.push(g);
  }
  return out.join("/");
}
function judgePath(claim, doc, ctx, ignored) {
  const folder = claim.endsWith("/");
  const p = folder ? claim.slice(0, -1) : claim;
  const segs = p.split("/");
  const up = segs.findIndex((g) => g !== "..");
  const docDir = dirOf(doc.path);
  const bases = up > 0 ? [docDir] : [""];
  if (up === 0) for (let d = docDir; d; d = dirOf(d)) bases.push(d);
  const join2 = (b, rest) => normalise(b ? `${b}/${rest}` : rest);
  const exists = (full) => folder ? ctx.folderSet.has(full) : ctx.fileSet.has(full) || ctx.folderSet.has(full) || !/\.[A-Za-z0-9]+$/.test(baseName2(full)) && MODULE_EXT.some(
    (e) => ctx.fileSet.has(full + e) || ctx.fileSet.has(`${full}/index${e}`)
  );
  for (const b of bases) {
    const full = join2(b, p);
    if (!full) continue;
    if (exists(full)) return "holds";
    if (ignored(full)) return "unknown";
  }
  if (up === 0) {
    const tail = `/${p}`;
    const name = segs.at(-1);
    if (folder ? folderEndsWith(ctx, tail) : name !== void 0 && filesNamed(ctx, name).some((f) => f.endsWith(tail)))
      return "holds";
  }
  const first = segs.slice(0, up + 1).join("/");
  const anchored = (up > 0 ? [docDir] : ["", docDir]).some((b) => {
    const a = join2(b, first);
    return !!a && (ctx.folderSet.has(a) || ctx.fileSet.has(a));
  });
  return anchored ? "missing" : "unknown";
}
var pathMissing = {
  ...base2,
  id: "accuracy/path-missing",
  defaultSeverity: "warn",
  fixable: true,
  docs: "Every repository path a doc puts in code font (`src/app.ts`, `docs/adr/`) exists.",
  check(doc, ctx) {
    const reports = [];
    let claims = 0;
    let unsettled = 0;
    if (isRecord(doc, ctx)) return { reports, claims };
    const ignoredOrUnknown = gitignored(ctx);
    const ignored = ignoredOrUnknown ?? (() => false);
    for (const { line, spans, prose } of proseLines(doc))
      for (const span of spans) {
        const claim = pathClaim(span.text);
        if (!claim || notAClaim(prose, line.text, span)) continue;
        const verdict = judgePath(claim, doc, ctx, ignored);
        if (verdict === "unknown" || verdict === "missing" && ignoredOrUnknown === null) {
          unsettled++;
          continue;
        }
        claims++;
        if (verdict === "holds") continue;
        const name = baseName2(claim.replace(/\/$/, ""));
        const moved = claim.endsWith("/") ? [] : filesNamed(ctx, name).filter((f) => f !== claim);
        const one3 = moved.length === 1 ? moved[0] : null;
        const fixable = one3 && span.raw === `\`${span.text}\``;
        reports.push({
          file: doc.path,
          line: line.line,
          message: one3 ? `\`${claim}\` doesn't exist, but one file in the repository has its name. Fix the path (\`ilumd-docs fix\` can), or remove it if the file is gone.` : `\`${claim}\` doesn't exist in the repository. Fix the path, or remove it if the ${claim.endsWith("/") ? "folder" : "file"} is gone.`,
          ...fixable ? {
            fix: [
              {
                kind: "replace-line",
                line: line.line,
                from: span.raw,
                to: `\`${one3}\``
              }
            ],
            fixReview: `Check that \`${one3}\` is the file meant: it is the only file named ${name}.`
          } : {}
        });
      }
    return { reports, claims, unsettled };
  }
};
var BUILTIN = {
  pnpm: new Set(
    "add install i update up upgrade remove rm uninstall un link ln unlink import rebuild rb prune fetch patch patch-commit patch-remove exec dlx create init publish pack outdated list ls why audit store config c env setup server root bin licenses deploy doctor recursive m multi help store-path approve-builds ignored-builds self-update dedupe cat-file cat-index find-hash run".split(
      " "
    )
  ),
  yarn: new Set(
    "add install remove upgrade up upgrade-interactive init info why dlx exec workspace workspaces global link unlink pack publish config cache set version node bin create audit outdated list licenses login logout import constraints plugin patch patch-commit npm rebuild explain search tag team owner policies generate-lock-entry check autoclean help dedupe stage unplug run".split(
      " "
    )
  ),
  bun: new Set()
};
var LOCKFILE = [
  [/(?:^|\/)(?:package-lock\.json|npm-shrinkwrap\.json)$/, "npm"],
  [/(?:^|\/)(?:pnpm-lock\.yaml|pnpm-workspace\.yaml)$/, "pnpm"],
  [/(?:^|\/)(?:yarn\.lock|\.yarnrc\.yml)$/, "yarn"],
  [/(?:^|\/)bun\.lockb?$/, "bun"]
];
var PACKAGE_JSON = /(?:^|\/)package\.json$/;
var SKIP_PACKAGE = /(?:^|\/)(?:node_modules|vendor|fixtures?|__fixtures__)\//;
var MAKEFILE = /(?:^|\/)(?:GNUmakefile|[Mm]akefile)$/;
var PACKAGE_JSON_MAX = 200;
var BIN_OF = {
  typescript: ["tsc", "tsserver"],
  "@playwright/test": ["playwright"],
  "dependency-cruiser": ["depcruise"],
  "@biomejs/biome": ["biome"],
  "@storybook/cli": ["storybook", "sb"],
  "@angular/cli": ["ng"],
  "@nestjs/cli": ["nest"],
  "@vue/cli": ["vue"],
  "@sveltejs/kit": ["svelte-kit"],
  "@changesets/cli": ["changeset"],
  "@commitlint/cli": ["commitlint"],
  "@electron-forge/cli": ["electron-forge"]
};
var commandsCache = new WeakMap();
var commandTools = registerDerived("accuracy/command-tools", (ctx) => {
  const { managers, scripts, targets } = computeCommands(ctx);
  const usable = [];
  if (scripts) for (const m of managers) usable.push(m);
  if (targets) usable.push("make");
  return usable;
});
var hasCommand = registerDerivedLookup(
  "accuracy/commands",
  computeCommands,
  (t, arg) => {
    const at = arg.indexOf(":");
    const kind = arg.slice(0, at);
    const name = arg.slice(at + 1);
    if (kind === "target") return t.targets?.has(name) ?? false;
    if (kind === "script") return t.scripts?.has(name) ?? false;
    return t.bins.has(name);
  }
);
function computeCommands(ctx) {
  const known2 = commandsCache.get(ctx.fileSet);
  if (known2) return known2;
  const files = ctx.input.files;
  const managers = new Set();
  const packages = files.filter(
    (f) => PACKAGE_JSON.test(f) && !SKIP_PACKAGE.test(f)
  );
  let scripts = new Set();
  const bins = new Set();
  if (packages.length > PACKAGE_JSON_MAX) scripts = null;
  else
    for (const path2 of packages) {
      const text6 = ctx.input.read?.(path2) ?? null;
      if (text6 === null) {
        scripts = null;
        break;
      }
      try {
        const pkg = JSON.parse(text6);
        if (typeof pkg.scripts === "object" && pkg.scripts !== null)
          for (const k of Object.keys(pkg.scripts)) scripts.add(k);
        for (const field of [
          "dependencies",
          "devDependencies",
          "optionalDependencies",
          "peerDependencies"
        ]) {
          const deps = pkg[field];
          if (typeof deps !== "object" || deps === null) continue;
          for (const name of Object.keys(deps)) {
            bins.add(name);
            for (const b of BIN_OF[name] ?? []) bins.add(b);
          }
        }
        if (typeof pkg.packageManager === "string") {
          const m = /^(npm|pnpm|yarn|bun)@/.exec(pkg.packageManager);
          if (m) managers.add(m[1]);
        }
      } catch {
      }
    }
  for (const f of files)
    for (const [re, m] of LOCKFILE) if (re.test(f)) managers.add(m);
  if (managers.size === 0 && packages.length > 0) managers.add("npm");
  let targets = null;
  const makefiles = files.filter((f) => MAKEFILE.test(f));
  if (makefiles.length > 0) {
    targets = new Set();
    for (const path2 of makefiles) {
      const text6 = ctx.input.read?.(path2) ?? null;
      const found = text6 === null ? null : makeTargets(text6);
      if (found === null) {
        targets = null;
        break;
      }
      for (const t of found) targets.add(t);
    }
  }
  const out = { managers, scripts, targets, bins };
  commandsCache.set(ctx.fileSet, out);
  return out;
}
function makeTargets(text6) {
  const out = new Set();
  for (const line of text6.split(/\r\n|\r|\n/)) {
    if (/^-?s?include\s/.test(line)) return null;
    const names = /^([^\s:#=\t][^:=#]*?)\s*::?(?!=)/.exec(line)?.[1];
    if (names === void 0) continue;
    for (const t of names.split(/\s+/)) {
      if (!t) continue;
      if (t.includes("%") || t.includes("$(")) return null;
      out.add(t);
    }
  }
  return out;
}
var CLEAN_NAME = /^[A-Za-z0-9][A-Za-z0-9:_.@/+-]*$/;
function commandClaims(shell, managers) {
  const out = [];
  for (const part of shell.split(/&&|\|\||[;|]/)) {
    const words = unprompt(part).trim().split(/\s+/);
    const tool = words[0];
    let name;
    let viaRun = false;
    let kind = "script";
    if (tool === "npm") {
      if ((words[1] === "run" || words[1] === "run-script") && words[2]) {
        name = words[2];
        viaRun = true;
      } else if (words[1] === "test" || words[1] === "t") name = "test";
    } else if (tool === "pnpm" || tool === "yarn") {
      if (words[1] === "run" && words[2]) {
        name = words[2];
        viaRun = true;
      } else if (words[1] && !BUILTIN[tool].has(words[1])) name = words[1];
    } else if (tool === "bun") {
      if (words[1] === "run" && words[2]) {
        name = words[2];
        viaRun = true;
      }
    } else if (tool === "make") {
      kind = "make";
      name = words.slice(1).find((w) => !w.startsWith("-") && !w.includes("="));
    } else continue;
    if (!managers.has(tool) || !name) continue;
    name = name.replace(/[.,:;)]+$/, "");
    if (!CLEAN_NAME.test(name)) continue;
    if (PLACEHOLDER.test(name)) continue;
    out.push({
      kind,
      shown: `${tool}${viaRun ? " run" : ""} ${name}`,
      name,
      viaRun
    });
  }
  return out;
}
var commandMissing = {
  ...base2,
  id: "accuracy/command-missing",
  defaultSeverity: "warn",
  fixable: false,
  docs: "Every `npm run`, `pnpm`, `yarn` or `make` command a doc names is a package.json script or Make target, for the package managers the repository uses.",
  check(doc, ctx) {
    const usable = new Set(commandTools(ctx));
    if (usable.size === 0 || isRecord(doc, ctx))
      return { reports: [], claims: 0 };
    const agentsFile = markdownBaseName(doc.path).toUpperCase() === "AGENTS";
    const reports = [];
    let claims = 0;
    const judge = (text6, line) => {
      for (const c of commandClaims(text6, usable)) {
        if (agentsFile && c.viaRun) continue;
        claims++;
        const ok3 = c.kind === "make" ? hasCommand(ctx, `target:${c.name}`) : hasCommand(ctx, `script:${c.name}`) || !c.viaRun && hasCommand(ctx, `bin:${c.name}`);
        if (ok3) continue;
        reports.push({
          file: doc.path,
          line,
          message: c.kind === "make" ? `\`make ${c.name}\` isn't a target in the Makefile. Fix the command, or add the target.` : `\`${c.shown}\` isn't a script in package.json. Fix the command, or add the script.`
        });
      }
    };
    for (const { line, spans, prose } of proseLines(doc))
      for (const span of spans)
        if (!notAClaim(prose, line.text, span)) judge(span.text, line.line);
    for (const f of fencedLines(doc))
      if (SHELL_FENCE.has(f.info)) judge(f.text, f.line);
    return { reports, claims };
  }
};
var ENV_BARE = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+$/;
var ENV_ANY = /^[A-Z][A-Z0-9_]*[A-Z0-9]$/;
var ENV_PLATFORM = /^(?:NODE_ENV|NODE_OPTIONS|NODE_AUTH_TOKEN|NPM_TOKEN|CI|PATH|HOME|USER|SHELL|PWD|TMPDIR|TEMP|TMP|LANG|TZ|DEBUG|EDITOR|FORCE_COLOR|NO_COLOR|HTTP_PROXY|HTTPS_PROXY|NO_PROXY|PORT|HOSTNAME|NEXT_RUNTIME|NEXT_TELEMETRY_DISABLED|GOOGLE_APPLICATION_CREDENTIALS|SENTRY_AUTH_TOKEN|CODECOV_TOKEN|SUPABASE_ACCESS_TOKEN|MSYSTEM|(?:GITHUB|RUNNER|ACTIONS|VERCEL|NPM_CONFIG|AWS|DOCKER|PLAYWRIGHT|TURBO|COREPACK|PNPM|YARN|XDG|LC|ANDROID|JAVA|PYTHON|GIT|MSYS)_[A-Z0-9_]*)$/;
var ENV_CONTEXT = /\b(?:env|environment|variables?|secrets?)\b|\.env\b/i;
var ENV_HEADING = /\b(?:env|environment|variables?|secrets?)\b/i;
var ENV_FENCE = new Set([
  ...SHELL_FENCE,
  "env",
  "dotenv",
  "ini",
  "properties"
]);
function explicitEnv(span) {
  const t = span.trim();
  const m = /^(?:process\.env|import\.meta\.env|Deno\.env)\.([A-Z][A-Z0-9_]*)\b/.exec(
    t
  ) ?? /^(?:process\.env|import\.meta\.env|os\.environ|ENV)\[\s*["']([A-Z][A-Z0-9_]*)["']\s*\]/.exec(
    t
  ) ?? /^(?:Deno\.env\.get|os\.getenv|os\.environ\.get|getenv|env)\(\s*["']([A-Z][A-Z0-9_]*)["']/.exec(
    t
  ) ?? /^(?:export\s+)?([A-Z][A-Z0-9_]*)=/.exec(t) ?? /^\$\{?([A-Z][A-Z0-9_]*)\}?$/.exec(t) ?? /^\$env:([A-Z][A-Z0-9_]*)$/i.exec(t) ?? /^%([A-Z][A-Z0-9_]*)%$/.exec(t);
  const name = m?.[1];
  return name !== void 0 && ENV_ANY.test(name) ? name : null;
}
function headingAt(doc) {
  const headings = scanDoc(doc).headings;
  return (line) => {
    let text6 = "";
    for (const h of headings) {
      if (h.line > line) break;
      text6 = h.text;
    }
    return text6;
  };
}
var envUnread = {
  ...base2,
  id: "accuracy/env-unread",
  defaultSeverity: "warn",
  fixable: false,
  needs: "code",
  docs: "Every env var a doc names (`process.env.X`, `X=\u2026`, or set as a variable) is read somewhere in the code.",
  check(doc, ctx) {
    const code3 = ctx.code();
    if (!code3 || isRecord(doc, ctx)) return { reports: [], claims: 0 };
    const reports = [];
    let claims = 0;
    const heading2 = headingAt(doc);
    const judge = (name, line) => {
      if (ENV_PLATFORM.test(name)) return;
      claims++;
      if (code3.words.has(name)) return;
      reports.push({
        file: doc.path,
        line,
        message: `\`${name}\` isn't read anywhere in the code. Fix the name, or remove it if nothing uses it any more.`
      });
    };
    for (const { line, spans, prose } of proseLines(doc))
      for (const span of spans) {
        if (notAClaim(prose, line.text, span)) continue;
        const explicit = explicitEnv(span.text);
        if (explicit) {
          judge(explicit, line.line);
          continue;
        }
        const t = span.text.trim();
        if (!ENV_BARE.test(t)) continue;
        const said = ENV_CONTEXT.test(prose) || /\bset\s*$/i.test(prose.slice(0, span.start)) || ENV_HEADING.test(heading2(line.line));
        if (said) judge(t, line.line);
      }
    for (const f of fencedLines(doc)) {
      if (!ENV_FENCE.has(f.info)) continue;
      const name = /^\s*(?:export\s+)?([A-Z][A-Z0-9_]*[A-Z0-9])=/.exec(
        unprompt(f.text)
      )?.[1];
      if (name !== void 0) judge(name, f.line);
    }
    return { reports, claims };
  }
};
var GLOBALS = new Set(
  "fetch require import setTimeout setInterval clearTimeout clearInterval queueMicrotask structuredClone console JSON Promise Array Object Map Set WeakMap WeakSet Date Math String Number Boolean Error TypeError RegExp Symbol BigInt Proxy Reflect Intl URL URLSearchParams Response Request Headers FormData Blob File AbortController AbortSignal TextEncoder TextDecoder ReadableStream parseInt parseFloat isNaN encodeURIComponent decodeURIComponent atob btoa alert confirm prompt eval Record Partial Required Pick Omit Readonly ReturnType Awaited NonNullable Exclude Extract Parameters ReadonlyArray ReadonlyMap ReadonlySet InstanceType Uppercase Lowercase Capitalize Uncapitalize Function Iterable AsyncIterable Generator HTMLElement Element Event Node Window Document".split(
    " "
  )
);
var IDENT = /^[A-Za-z_$][\w$]*$/;
var CALL = /^(?:new\s+|await\s+)?([A-Za-z_$][\w$]*)(?:<[^<>]*>)?\((.*)\)$/;
var JSX = /^<\/?([A-Z][A-Za-z0-9_]*)(?:\s[^<>]*)?\/?>$/;
var CODE_KIND = /\b(?:types?|interfaces?|functions?|components?|class(?:es)?|hooks?|enums?|methods?|helpers?|props|constructors?)\b/i;
var CAMEL = /^[A-Za-z_$][a-z0-9_$]*[A-Z][\w$]*$/;
function identifierClaim(span, prose) {
  const t = span.trim();
  if (!t || t.length > 120) return null;
  let claim = null;
  const call = CALL.exec(t)?.[1];
  const jsx = JSX.exec(t)?.[1];
  if (call !== void 0) claim = { name: call, shape: "call" };
  else if (jsx !== void 0) claim = { name: jsx, shape: "jsx" };
  else if (IDENT.test(t) && CAMEL.test(t) && /[a-z]/.test(t) && CODE_KIND.test(prose))
    claim = { name: t, shape: "bare" };
  if (!claim) return null;
  const { name } = claim;
  if (name.length < 3 || GLOBALS.has(name) || PLACEHOLDER.test(name))
    return null;
  if (/^(?:my|your|some|example)[A-Z_]/.test(name)) return null;
  if (ENV_ANY.test(name) && name.includes("_")) return null;
  return claim;
}
function caseFix(name, code3) {
  const hits = (code3.declared.get(name.toLowerCase()) ?? []).filter(
    (n) => n !== name
  );
  const [only] = hits;
  return hits.length === 1 && only !== void 0 ? only : null;
}
var identifierMissing = {
  ...base2,
  id: "accuracy/identifier-missing",
  defaultSeverity: "warn",
  fixable: true,
  needs: "code",
  docs: "Every function, component or type a doc names in code font (`createInvoice()`, `<DocRow>`) is in the code.",
  check(doc, ctx) {
    const code3 = ctx.code();
    if (!code3 || !code3.hasScript || isRecord(doc, ctx))
      return { reports: [], claims: 0 };
    const reports = [];
    let claims = 0;
    for (const { line, spans, prose } of proseLines(doc))
      for (const span of spans) {
        const claim = identifierClaim(span.text, prose);
        if (!claim || notAClaim(prose, line.text, span)) continue;
        claims++;
        if (code3.words.has(claim.name)) continue;
        const fixed = caseFix(claim.name, code3);
        const what = claim.shape === "jsx" ? "component" : claim.shape === "call" ? "function" : "name";
        const to = fixed ? span.raw.replace(
          new RegExp(
            `(?<![\\w$])${claim.name.replace(/\$/g, "\\$")}(?![\\w$])`
          ),
          fixed
        ) : null;
        reports.push({
          file: doc.path,
          line: line.line,
          message: fixed ? `The ${what} \`${claim.name}\` isn't in the code; \`${fixed}\` is. Fix the name.` : `The ${what} \`${claim.name}\` isn't in the code. Fix the name, or remove it if it is gone.`,
          ...fixed && to && to !== span.raw ? {
            fix: [
              {
                kind: "replace-line",
                line: line.line,
                from: span.raw,
                to
              }
            ],
            fixReview: `Check that \`${fixed}\` is the ${what} meant.`
          } : {}
        });
      }
    return { reports, claims };
  }
};
var UNVERIFIED = "[UNVERIFIED]";
var unverifiedMarker = {
  ...base2,
  id: "accuracy/unverified-marker",
  defaultSeverity: "error",
  fixable: false,
  docs: "No `[UNVERIFIED]` marker is left in a doc: a drafted claim nobody could check doesn't merge.",
  check(doc) {
    const reports = [];
    for (const line of scanDoc(doc).lines) {
      if (line.code || !line.text.includes(UNVERIFIED)) continue;
      const prose = proseOf(line.text, codeSpans(line.text));
      if (!prose.includes(UNVERIFIED)) continue;
      reports.push({
        file: doc.path,
        line: line.line,
        message: "`[UNVERIFIED]` is still here: a claim nobody could check. Check it against the code and remove the marker, or remove the claim."
      });
    }
    return { reports, claims: reports.length > 0 ? 1 : 0 };
  }
};
var ACCURACY_RULES = [
  pathMissing,
  commandMissing,
  envUnread,
  identifierMissing,
  unverifiedMarker
];

var AGENTS_MD_MAX_LINES = 200;
var AGENTS_CHAIN_MAX_BYTES = 32 * 1024;
var COPILOT_INSTRUCTIONS_MAX_CHARS = 4e3;
var COPILOT_INSTRUCTIONS = ".github/copilot-instructions.md";
var base3 = {
  fixable: false,
  dimension: "agent-ready",
  context: "repo"
};
var dirOf2 = (path2) => path2.includes("/") ? path2.slice(0, path2.lastIndexOf("/")) : "";
var isNamed = (doc, name) => markdownBaseName(doc.path).toUpperCase() === name;
var rootMarkdown = registerDerived(
  "agents/root-markdown",
  (ctx) => ctx.input.files.filter(
    (f) => !f.includes("/") && /\.(?:md|markdown|mdown|mkdn)$/i.test(f)
  )
);
var pointerFiles = registerDerived(
  "agents/pointer-files",
  (ctx) => ctx.input.files.filter((p) => pointerToolOf(p) !== null)
);
var rootFile = (ctx, name) => rootMarkdown(ctx).find((f) => markdownBaseName(f).toUpperCase() === name) ?? null;
var readmeMissing = {
  ...base3,
  id: "agents/readme-missing",
  defaultSeverity: "warn",
  scope: "repo",
  docs: "The repository has a root README: the first thing people and agents read.",
  check(_input, ctx) {
    if (rootFile(ctx, "README")) return [];
    return [
      {
        file: "README.md",
        message: "The repository has no README.md at its root. Add one saying what this is and how to run it."
      }
    ];
  }
};
var agentsMdMissing = {
  ...base3,
  id: "agents/agents-md-missing",
  defaultSeverity: "info",
  scope: "repo",
  docs: "The repository has a root AGENTS.md (or CLAUDE.md) with the commands and rules agents need.",
  check(_input, ctx) {
    if (rootFile(ctx, "AGENTS") || rootFile(ctx, "CLAUDE")) return [];
    return [
      {
        file: "AGENTS.md",
        message: "The repository has no AGENTS.md. Add one with the commands to build, test and lint, and the rules that aren't obvious from the code."
      }
    ];
  }
};
var utf8Bytes = (s2) => new TextEncoder().encode(s2).length;
var lineCount = (s2) => s2.replace(/(\r\n|\r|\n)$/, "").split(/\r\n|\r|\n/).length;
var agentsMdTooLong = {
  ...base3,
  id: "agents/agents-md-too-long",
  defaultSeverity: "warn",
  scope: "repo",
  docs: "AGENTS.md stays within 200 lines, and the root-to-deepest chain within 32 KiB, so agents load all of it.",
  check(input) {
    const agents = input.docs.filter((d) => isNamed(d, "AGENTS"));
    const byDir = new Map(agents.map((d) => [dirOf2(d.path), d]));
    const out = [];
    for (const doc of agents) {
      const lines = lineCount(doc.raw);
      if (lines > AGENTS_MD_MAX_LINES)
        out.push({
          file: doc.path,
          line: AGENTS_MD_MAX_LINES + 1,
          message: `AGENTS.md is ${lines} lines; keep it to ${AGENTS_MD_MAX_LINES}. Move background into docs and link them; keep commands and rules.`
        });
      const chain = [];
      const parts = dirOf2(doc.path).split("/").filter(Boolean);
      for (let i = 0; i <= parts.length; i++) {
        const above = byDir.get(parts.slice(0, i).join("/"));
        if (above) chain.push(above);
      }
      const bytes = chain.reduce((n, d) => n + utf8Bytes(d.raw), 0);
      if (bytes > AGENTS_CHAIN_MAX_BYTES)
        out.push({
          file: doc.path,
          message: chain.length > 1 ? `The AGENTS.md files from the root to this one total ${Math.ceil(bytes / 1024)} KiB; tools stop reading at 32 KiB. Shorten them.` : `AGENTS.md is ${Math.ceil(bytes / 1024)} KiB; tools stop reading at 32 KiB. Shorten it.`
        });
    }
    return out;
  }
};
var RUN_SCRIPT = /\b(npm|pnpm|yarn|bun)\s+run(?:-script)?\s+([A-Za-z0-9:_.@/-]+)/g;
function scriptsNear(dir, ctx) {
  const parts = dir.split("/").filter(Boolean);
  for (let i = parts.length; i >= 0; i--) {
    const path2 = [...parts.slice(0, i), "package.json"].join("/");
    if (!ctx.fileSet.has(path2)) continue;
    const text6 = ctx.input.read?.(path2);
    if (text6 == null) return null;
    try {
      const scripts = JSON.parse(text6).scripts;
      return new Set(
        typeof scripts === "object" && scripts !== null ? Object.keys(scripts) : []
      );
    } catch {
      return null;
    }
  }
  return null;
}
var commandNotFound = {
  ...base3,
  id: "agents/command-not-found",
  defaultSeverity: "warn",
  scope: "doc",
  docs: "Every `npm run` command in AGENTS.md is a script in package.json, so agents run commands that work.",
  check(doc, ctx) {
    if (!isNamed(doc, "AGENTS")) return [];
    const scripts = scriptsNear(dirOf2(doc.path), ctx);
    if (!scripts) return [];
    const out = [];
    for (const l of scanDoc(doc).lines)
      for (const [, manager, script] of l.text.matchAll(RUN_SCRIPT)) {
        if (manager === void 0 || script === void 0) continue;
        const name = script.replace(/[.:]+$/, "");
        if (!name || scripts.has(name)) continue;
        out.push({
          file: doc.path,
          line: l.line,
          message: `\`${manager} run ${name}\` isn't a script in package.json. Fix the command, or add the script.`
        });
      }
    return out;
  }
};
var IMPORTS_AGENTS = /^\s*@(?:\.\/)?AGENTS\.md\b/im;
var claudeMdNoImport = {
  ...base3,
  id: "agents/claude-md-no-import",
  defaultSeverity: "info",
  fixable: true,
  scope: "repo",
  docs: "A CLAUDE.md beside an AGENTS.md imports it (`@AGENTS.md`), so Claude Code reads the same rules.",
  check(input) {
    const agentsDirs = new Set(
      input.docs.filter((d) => isNamed(d, "AGENTS")).map((d) => dirOf2(d.path))
    );
    return input.docs.filter(
      (d) => isNamed(d, "CLAUDE") && agentsDirs.has(dirOf2(d.path)) && !IMPORTS_AGENTS.test(d.raw)
    ).map((d) => ({
      file: d.path,
      line: 1,
      message: "CLAUDE.md doesn't import the AGENTS.md beside it. Add a line `@AGENTS.md` so Claude Code reads the same commands and rules.",
      fix: [importAgentsOp(d)]
    }));
  }
};
function importAgentsOp(doc) {
  const scan = scanDoc(doc);
  const h1 = scan.headings.find((h) => h.level === 1);
  const at = (line) => scan.lines.find((l) => l.line === line);
  const lineText = (line) => doc.raw.split(/\r\n|\r|\n/)[line - 1]?.replace(/^﻿/, "") ?? "";
  if (h1) {
    const end = at(h1.line + 1)?.text.match(/^ {0,3}=+[ \t]*$/) ? h1.line + 1 : h1.line;
    const next = at(end + 1);
    const text6 = lineText(end);
    return {
      kind: "replace-line",
      line: end,
      from: text6,
      to: `${text6}

@AGENTS.md${next && next.text.trim() !== "" ? "\n" : ""}`
    };
  }
  const first = at(doc.bodyLine);
  return {
    kind: "replace-line",
    line: doc.bodyLine,
    from: "",
    to: `@AGENTS.md${first && first.text.trim() !== "" ? "\n\n" : ""}`
  };
}
var copilotInstructionsTooLong = {
  ...base3,
  id: "agents/copilot-instructions-too-long",
  defaultSeverity: "warn",
  scope: "repo",
  docs: "`.github/copilot-instructions.md` stays within 4,000 characters, all Copilot code review reads.",
  check(input, ctx) {
    const raw = ctx.docByPath.get(COPILOT_INSTRUCTIONS)?.raw ?? (ctx.fileSet.has(COPILOT_INSTRUCTIONS) ? input.read?.(COPILOT_INSTRUCTIONS) : null);
    if (raw == null || raw.length <= COPILOT_INSTRUCTIONS_MAX_CHARS) return [];
    return [
      {
        file: COPILOT_INSTRUCTIONS,
        message: `It is ${raw.length.toLocaleString("en")} characters; Copilot code review reads only the first ${COPILOT_INSTRUCTIONS_MAX_CHARS.toLocaleString("en")}. Put the rules that matter most first, and shorten it.`
      }
    ];
  }
};
function indexHome(input) {
  const root2 = (name) => input.docs.find((d) => !d.path.includes("/") && isNamed(d, name)) ?? null;
  return root2("AGENTS") ?? root2("CLAUDE");
}
function runAreas(ctx) {
  return docsAreas(indexedDocs(ctx.input.docs, ctx.freshnessExclude));
}
var utf8Size = (s2) => new TextEncoder().encode(s2).length;
function oversize(name, before, after) {
  const lines = lineCount(after);
  if (lines > AGENTS_MD_MAX_LINES && lines > lineCount(before))
    return `With the docs index, ${name} would be ${lines} lines; agents load at most ${AGENTS_MD_MAX_LINES}. Shorten ${name} first (the \`ilumd-agents-md\` skill helps), then regenerate the index.`;
  const bytes = utf8Size(after);
  if (bytes > AGENTS_CHAIN_MAX_BYTES && bytes > utf8Size(before))
    return `With the docs index, ${name} would be ${Math.ceil(bytes / 1024)} KiB; tools stop reading at 32 KiB. Shorten ${name} first, then regenerate the index.`;
  return null;
}
var docsIndexStale = {
  ...base3,
  id: "agents/docs-index-stale",
  defaultSeverity: "warn",
  fixable: true,
  scope: "repo",
  docs: 'AGENTS.md carries a generated "Docs by area" index from each doc\'s `covers`, and it is current, so agents read the right docs before changing code.',
  check(input, ctx) {
    const home = indexHome(input);
    if (!home || !ctx.docByPath.has(home.path)) return [];
    const name = markdownBaseName(home.path) + ".md";
    const markers2 = findIndexMarkers(home.raw);
    if (markers2.state === "broken")
      return [
        {
          file: home.path,
          line: markers2.line,
          message: `The docs index markers in ${name} are broken: ${markers2.problem}. Keep one start and one end marker, each on its own line, then regenerate the index with \`ilumd-docs agents export\`.`
        }
      ];
    const areas = runAreas(ctx);
    if (markers2.state === "none" && areas.length === 0) return [];
    const section = buildIndexSection(areas);
    if (markers2.state === "ok") {
      const now = currentIndexSection(home.raw);
      if (now && sameText(now.join("\n"), section.join("\n"))) return [];
    }
    const after = withIndexSection(home.raw, section);
    if (after === null) return [];
    const held = oversize(name, home.raw, after);
    const fix = [{ kind: "write-file", content: after }];
    return [
      markers2.state === "none" ? {
        file: home.path,
        message: `${name} has no docs index. Add one so agents read the docs for the code they change: \`ilumd-docs agents export\` writes it from each doc's \`covers\`.`,
        fix,
        maxSeverity: "info",
        ...held ? { fixHeld: held } : {}
      } : {
        file: home.path,
        line: markers2.start,
        message: `The docs index in ${name} is out of date with the docs' \`covers\`. Regenerate it with \`ilumd-docs agents export\` (or \`ilumd-docs fix\`).`,
        fix,
        ...held ? { fixHeld: held } : {}
      }
    ];
  }
};
function readFile(path2, ctx) {
  const text6 = ctx.docByPath.get(path2)?.raw ?? ctx.input.read?.(path2) ?? null;
  if (text6 !== null) return text6;
  return ctx.fileSet.has(path2) ? void 0 : null;
}
var pointerRulesStale = {
  ...base3,
  id: "agents/pointer-rules-stale",
  defaultSeverity: "warn",
  fixable: true,
  scope: "repo",
  docs: "The generated path-scoped pointer rules (`.claude/rules/`, `.github/instructions/`, `.cursor/rules/`) match the docs' `covers`, so an agent editing code is pointed at its docs.",
  check(input, ctx) {
    const tools = ctx.agentTools ?? detectAgentTools(ctx.fileSet, ctx.folderSet);
    if (tools.length === 0) return [];
    const expected = buildPointerFiles(runAreas(ctx), tools);
    const out = [];
    for (const tool of AGENT_TOOLS) {
      if (!tools.includes(tool)) continue;
      const want = expected.filter((f) => f.tool === tool);
      const wanted = new Set(want.map((f) => f.path));
      const add = [];
      const update = [];
      const remove = [];
      const handWritten = [];
      let generated = 0;
      for (const f of want) {
        const now = readFile(f.path, ctx);
        if (now === void 0) {
          generated++;
          continue;
        }
        if (now === null)
          add.push({ kind: "write-file", path: f.path, content: f.content });
        else if (!now.includes(POINTER_HEADER)) {
          if (!sameText(now, f.content)) handWritten.push(f.path);
        } else {
          generated++;
          if (!sameText(now, f.content))
            update.push({
              kind: "write-file",
              path: f.path,
              content: f.content
            });
        }
      }
      for (const path2 of pointerFiles(ctx)) {
        if (pointerToolOf(path2) !== tool || wanted.has(path2)) continue;
        const now = readFile(path2, ctx);
        if (typeof now !== "string" || !now.includes(POINTER_HEADER)) continue;
        generated++;
        remove.push({ kind: "delete-file", path: path2 });
      }
      for (const path2 of handWritten)
        out.push({
          file: path2,
          message: `This ${TOOL_NAME[tool]} rule has the name ilumd-docs gives its generated pointer rules, but a person wrote it, so it isn't regenerated. Rename it, or replace it with the generated version (\`ilumd-docs agents export\`) if it's no longer needed.`
        });
      const changes = add.length + update.length + remove.length;
      if (changes === 0) continue;
      const parts = [
        add.length ? `${add.length} to add` : "",
        update.length ? `${update.length} to update` : "",
        remove.length ? `${remove.length} to remove` : ""
      ].filter(Boolean);
      const fresh = generated === 0;
      out.push({
        file: TOOL_DIR[tool].dir,
        message: fresh ? `${TOOL_NAME[tool]} has no pointer rules for the docs yet (${parts.join(", ")}). \`ilumd-docs agents export\` writes one short rule per area, from each doc's \`covers\`, so an agent editing that code is pointed at its docs.` : `The ${TOOL_NAME[tool]} pointer rules are out of date with the docs' \`covers\` (${parts.join(", ")}). Regenerate them with \`ilumd-docs agents export\` (or \`ilumd-docs fix\`).`,
        fix: [...add, ...update, ...remove],
        ...fresh ? { maxSeverity: "info" } : {}
      });
    }
    return out;
  }
};
var AGENT_RULES = [
  readmeMissing,
  agentsMdMissing,
  agentsMdTooLong,
  commandNotFound,
  claudeMdNoImport,
  copilotInstructionsTooLong,
  docsIndexStale,
  pointerRulesStale
];

var CODE_FILE_MAX_BYTES = 512 * 1024;
var CODE_INDEX_MAX_BYTES = 64 * 1024 * 1024;
var ENV_NAME = "([A-Z][A-Z0-9_]*[A-Z0-9])";
var ENV_READ = new RegExp(
  [
    String.raw`\b(?:process\.env|import\.meta\.env|Deno\.env)\.${ENV_NAME}\b`,
    String.raw`\b(?:process\.env|import\.meta\.env|os\.environ|ENV)\[\s*["'\x60]${ENV_NAME}["'\x60]\s*\]`,
    String.raw`\b(?:Deno\.env\.get|os\.getenv|os\.environ\.get|getenv)\(\s*["']${ENV_NAME}["']`,
    String.raw`(?<![\w$.])env\.${ENV_NAME}\b`
  ].join("|"),
  "g"
);
var LITERAL = String.raw`(-?\d[\d_]*(?:\.\d+)?|"[^"\\\n]{0,200}"|'[^'\\\n]{0,200}'|\x60[^\x60$\\\n]{0,200}\x60|true|false)`;
var AFTER_READ = new RegExp(String.raw`^\s*(?:\?\?|\|\|)\s*${LITERAL}`);
var SCHEMA_DEFAULT = new RegExp(
  String.raw`(?:^|[\s{,])${ENV_NAME}\s*:\s*z\b(?:[^,;{}()]|\([^()]*\))*?\.default\(\s*${LITERAL}\s*\)`,
  "g"
);
var NOT_METHOD = new Set(
  "if for while switch catch function return typeof await new else do try with super import export constructor".split(
    " "
  )
);
function splitTopLevel(list3) {
  const out = [];
  let depth = 0;
  let angle = 0;
  let quote = null;
  let start = 0;
  for (let i = 0; i < list3.length; i++) {
    const ch = list3[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") quote = ch;
    else if (ch === "(" || ch === "[" || ch === "{") depth++;
    else if (ch === ")" || ch === "]" || ch === "}") depth--;
    else if (ch === "<" && /[\w$\]]/.test(list3[i - 1] ?? "")) angle++;
    else if (ch === ">" && angle > 0 && list3[i - 1] !== "=") angle--;
    else if (ch === "," && depth === 0 && angle === 0) {
      out.push(list3.slice(start, i));
      start = i + 1;
    }
  }
  out.push(list3.slice(start));
  return out.map((p) => p.trim()).filter(Boolean);
}
function labelText(s2) {
  return s2.replace(/&apos;|&#39;|[‘’]/g, "'").replace(/&quot;|[“”]/g, '"').replace(/&amp;/g, "&").replace(/&nbsp;| /g, " ").replace(/…|\.{3}/g, "").replace(/\s+/g, " ").trim().replace(/[:.]$/, "").trim().toLowerCase();
}

var base4 = {
  dimension: "accuracy",
  context: "repo",
  scope: "doc"
};
var dirOf3 = (path2) => path2.includes("/") ? path2.slice(0, path2.lastIndexOf("/")) : "";
var join = (a, b) => a ? `${a}/${b}` : b;
function normalise2(path2) {
  const out = [];
  for (const g of path2.split("/")) {
    if (g === "..") {
      if (out.length === 0) return null;
      out.pop();
    } else if (g && g !== ".") out.push(g);
  }
  return out.join("/");
}
var s = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
var NEXT_CONFIG = /(?:^|\/)next\.config\.(?:js|mjs|cjs|ts|mts)$/;
var APP_FILE = /^(page|route)\.(?:[jt]sx?|mdx?)$/;
var PAGES_FILE = /\.(?:[jt]sx?|mdx?)$/;
var METADATA = {
  sitemap: "sitemap.xml",
  robots: "robots.txt",
  manifest: "manifest.webmanifest"
};
function segOf(seg) {
  if (/^\[\[\.\.\.[^\]]+\]\]$/.test(seg)) return { kind: "any" };
  if (/^\[\.\.\.[^\]]+\]$/.test(seg)) return { kind: "many" };
  if (/^\[[^\]]+\]$/.test(seg)) return { kind: "one" };
  return { kind: "static", text: seg };
}
function appSegs(folders) {
  const out = [];
  for (const f of folders) {
    if (f.startsWith("_")) return null;
    if (/^\(\.{1,3}\)/.test(f)) return null;
    if (/^\(.*\)$/.test(f) || f.startsWith("@")) continue;
    out.push(segOf(f));
  }
  return out;
}
function configSegs(source) {
  return source.split("/").filter(Boolean).map((g) => {
    if (/^:[\w]+\*$/.test(g) || g === "(.*)" || g === ":path*")
      return { kind: "any" };
    if (/^:[\w]+\+$/.test(g)) return { kind: "many" };
    if (g.startsWith(":") || /^\(.*\)$/.test(g)) return { kind: "one" };
    return { kind: "static", text: g };
  });
}
var tableCache = new WeakMap();
var routeTable = registerDerived("accuracy/routes", computeRoutes);
function computeRoutes(ctx) {
  if (tableCache.has(ctx.fileSet)) return tableCache.get(ctx.fileSet) ?? null;
  const files = ctx.input.files;
  const bases = new Set(
    files.filter((f) => NEXT_CONFIG.test(f)).map((f) => dirOf3(f))
  );
  if (bases.size === 0 && ctx.fileSet.has("package.json")) {
    const pkg = ctx.input.read?.("package.json") ?? "";
    if (/"next"\s*:/.test(pkg)) bases.add("");
  }
  const routes = [];
  const publicFiles = new Set();
  let redirectsKnown = true;
  for (const b of bases) {
    const appRoots = [join(b, "app"), join(b, "src/app")];
    const pagesRoots = [join(b, "pages"), join(b, "src/pages")];
    const publicRoot = `${join(b, "public")}/`;
    for (const f of files) {
      if (f.startsWith(publicRoot)) {
        publicFiles.add(f.slice(publicRoot.length));
        continue;
      }
      for (const root2 of appRoots) {
        if (!f.startsWith(`${root2}/`)) continue;
        const parts = f.slice(root2.length + 1).split("/");
        const name = parts.pop() ?? "";
        const segs = appSegs(parts);
        if (!segs) continue;
        const kind = APP_FILE.exec(name)?.[1];
        if (kind) routes.push({ segs, handler: kind === "route" ? f : null });
        const meta = /^([a-z]+)\.[a-z]+$/.exec(name)?.[1];
        if (meta && METADATA[meta])
          routes.push({
            segs: [...segs, { kind: "static", text: METADATA[meta] }],
            handler: f
          });
        if (name === "favicon.ico")
          routes.push({
            segs: [...segs, { kind: "static", text: name }],
            handler: null
          });
      }
      for (const root2 of pagesRoots) {
        if (!f.startsWith(`${root2}/`) || !PAGES_FILE.test(f)) continue;
        const parts = f.slice(root2.length + 1).split("/");
        const name = (parts.pop() ?? "").replace(PAGES_FILE, "");
        if (name.startsWith("_") || parts.some((p) => p.startsWith("_")))
          continue;
        if (name !== "index") parts.push(name);
        routes.push({
          segs: parts.map(segOf),
          handler: parts[0] === "api" ? f : null,
          ...parts[0] === "api" ? { anyMethod: true } : {}
        });
      }
    }
    for (const f of files.filter(
      (x) => NEXT_CONFIG.test(x) && dirOf3(x) === b
    )) {
      const text6 = ctx.input.read?.(f);
      if (text6 == null) {
        redirectsKnown = false;
        continue;
      }
      for (const [, source] of text6.matchAll(
        /\bsource\s*:\s*["'`](\/[^"'`\s]*)["'`]/g
      ))
        if (source !== void 0)
          routes.push({ segs: configSegs(source), handler: null });
    }
  }
  const table = routes.length === 0 ? null : {
    routes,
    redirectsKnown,
    firstStatic: new Set(
      routes.map((r) => r.segs[0]).filter(
        (g) => g?.kind === "static"
      ).map((g) => g.text)
    ),
    publicFiles
  };
  tableCache.set(ctx.fileSet, table);
  return table;
}
var DOC_PARAM = /^(?:\[[^\]]+\]|:[\w-]+|\{[^}]+\}|<[^>]+>|\*)$/;
function routeMatches(segs, doc) {
  const memo = new Map();
  const go = (i, j) => {
    const key = `${i},${j}`;
    const known2 = memo.get(key);
    if (known2 !== void 0) return known2;
    let out;
    const g = segs[i];
    const d = doc[j];
    if (g === void 0) out = d === void 0;
    else if (g.kind === "any")
      out = go(i + 1, j) || d !== void 0 && go(i, j + 1);
    else if (d === void 0) out = false;
    else if (g.kind === "many") out = go(i + 1, j + 1) || go(i, j + 1);
    else if (g.kind === "one" || DOC_PARAM.test(d)) out = go(i + 1, j + 1);
    else out = g.text === d && go(i + 1, j + 1);
    memo.set(key, out);
    return out;
  };
  return go(0, 0);
}
var METHODS = /^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+(\/\S*)$/;
var METHOD_WORD = /\b(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\b/;
var SYSTEM_ROOT = /^(?:usr|etc|tmp|var|bin|sbin|dev|home|opt|proc|mnt|media|users?|applications|private|sys|lib|lib64|root|srv|run|volumes|system|library|workspace|workspaces|[a-z])$/i;
var ROUTE_SEG = /^[\w\-.~%@:[\]{}<>*]+$/;
var GO_TO = /\b(?:go to|open|visit|navigate to|browse to|head to|redirects? to|is at|lives at|page at)\s*$/i;
var GO_TO_PLAIN = /\b(?:go to|open|visit|navigate to|browse to|head to)\s+(\/[\w\-.~%@:[\]{}<>/]*)/gi;
function routeClaim(text6) {
  let t = text6.trim();
  let method = null;
  const [, verb, path2] = METHODS.exec(t) ?? [];
  if (verb !== void 0 && path2 !== void 0) {
    method = verb;
    t = path2;
  }
  if (!t.startsWith("/") || t.length > 200 || t.includes("//")) return null;
  t = t.replace(/[?#].*$/, "").replace(/\/+$/, "");
  const segs = t.split("/").filter(Boolean);
  const first = segs[0];
  const last = segs.at(-1);
  if (first === void 0 || last === void 0) return null;
  if (segs.some((g) => !ROUTE_SEG.test(g) || g === ".." || g === "."))
    return null;
  if (SYSTEM_ROOT.test(first)) return null;
  if (segs.some((g) => g === "*" || g.includes("...") || g === "**"))
    return null;
  if (segs.some((g) => PLACEHOLDER.test(g) && !DOC_PARAM.test(g))) return null;
  return {
    shown: method ? `${method} ${t}` : t,
    segs,
    method,
    file: /\.[A-Za-z0-9]{1,10}$/.test(last) && !DOC_PARAM.test(last)
  };
}
var routeMissing = {
  ...base4,
  id: "accuracy/route-missing",
  defaultSeverity: "warn",
  fixable: false,
  docs: "Every app route (`/settings/billing`) or endpoint (`POST /api/invoices`) a doc names has a page or handler (Next.js App Router and pages router).",
  check(doc, ctx) {
    const reports = [];
    let claims = 0;
    let unsettled = 0;
    if (isRecord(doc, ctx)) return { reports, claims };
    let known2;
    const judge = (c, line, said, endpoint = c.method !== null) => {
      if (known2 === void 0) known2 = routeTable(ctx);
      const table = known2;
      if (!table) {
        unsettled++;
        return;
      }
      const [first, second] = c.segs;
      const api = endpoint || first === "api";
      const anchored = api ? first === "api" && second !== void 0 && table.routes.some(
        (r) => r.segs[0]?.kind === "static" && r.segs[0].text === "api" && !!r.segs[1] && (r.segs[1].kind !== "static" || r.segs[1].text === second || DOC_PARAM.test(second))
      ) : said || first !== void 0 && table.firstStatic.has(first);
      if (!anchored || c.file && !said && c.method === null) {
        unsettled++;
        return;
      }
      if (c.file && table.publicFiles.has(c.segs.join("/"))) {
        claims++;
        return;
      }
      const hits = table.routes.filter(
        (r) => (c.method === null || r.handler !== null) && routeMatches(r.segs, c.segs)
      );
      if (hits.length === 0 && !table.redirectsKnown) {
        unsettled++;
        return;
      }
      claims++;
      if (hits.length > 0) {
        if (c.method === null || hits.some((h) => h.anyMethod)) return;
        const texts = hits.map(
          (h) => h.handler ? ctx.input.read?.(h.handler) : null
        );
        if (texts.some(
          (t) => t == null || new RegExp(`\\b${c.method}\\b`).test(t)
        ))
          return;
        reports.push({
          file: doc.path,
          line,
          message: `\`${c.shown}\`: the route has a handler, but it doesn't handle ${c.method}. Fix the method, or remove it if the endpoint is gone.`
        });
        return;
      }
      reports.push({
        file: doc.path,
        line,
        message: c.method ? `\`${c.shown}\` has no route handler in the app. Fix the path, or remove it if the endpoint is gone.` : `\`${c.shown}\` isn't a page or route in the app. Fix the route, or remove it if the page is gone.`
      });
    };
    for (const { line, spans, prose } of proseLines(doc))
      for (const span of spans) {
        const c = routeClaim(span.text);
        if (!c || notAClaim(prose, line.text, span)) continue;
        const before = prose.slice(0, span.start);
        const endpoint = c.method !== null || METHOD_WORD.test(before);
        judge(c, line.line, GO_TO.test(before), endpoint);
      }
    for (const line of scanDoc(doc).lines) {
      if (line.code || !line.text.includes("/")) continue;
      const prose = blankSpans(line.text);
      for (const m of prose.matchAll(GO_TO_PLAIN)) {
        const [whole, path2] = m;
        if (path2 === void 0) continue;
        const at = m.index + whole.length - path2.length;
        const c = routeClaim(path2.replace(/[.,;:)]+$/, ""));
        const span = {
          text: path2,
          raw: path2,
          start: at,
          end: at + path2.length
        };
        if (!c || notAClaim(prose, line.text, span)) continue;
        judge(c, line.line, true);
      }
    }
    return { reports, claims, unsettled };
  }
};
function blankSpans(text6) {
  let out = text6;
  for (const sp of codeSpans(text6))
    out = out.slice(0, sp.start) + " ".repeat(sp.end - sp.start) + out.slice(sp.end);
  return out.replace(/\]\([^)]*\)/g, (x) => " ".repeat(x.length));
}
var SIG_CALL = /^(?:await\s+)?([A-Za-z_$][\w$]*)(?:<[^<>]*>)?\((.*)\)$/;
var NOT_OWN = /^(?:my|your|some|example)[A-Z_]/;
function signatureClaim(span, globals) {
  const t = span.trim();
  if (!t || t.length > 160 || /^new\s/.test(t)) return null;
  const [, name, inner] = SIG_CALL.exec(t) ?? [];
  if (name === void 0 || inner === void 0) return null;
  if (!inner.trim()) return null;
  if (/\.\.\.|…/.test(inner)) return null;
  let depth = 0;
  for (const ch of inner) {
    if ("([{".includes(ch)) depth++;
    if (")]}".includes(ch) && --depth < 0) return null;
  }
  if (depth !== 0) return null;
  if (name.length < 3 || globals.has(name) || PLACEHOLDER.test(name) || NOT_OWN.test(name))
    return null;
  if (/^[A-Z][A-Z0-9_]*$/.test(name)) return null;
  if (!/[a-z0-9][A-Z]|_[A-Za-z]/.test(name)) return null;
  return { name, args: splitTopLevel(inner).length };
}
var arityText = (a) => a.max === Infinity ? `at least ${s(a.min, "argument")}` : a.min === a.max ? s(a.min, "argument") : `${a.min} to ${a.max} arguments`;
var signatureMismatch = makeSignatureRule(GLOBALS);
function makeSignatureRule(globals) {
  return {
    ...base4,
    id: "accuracy/signature-mismatch",
    defaultSeverity: "warn",
    fixable: false,
    needs: "code",
    docs: "Every function call a doc shows with arguments (`createInvoice(customerId, lines)`) passes as many as the definition takes (TS/JS).",
    check(doc, ctx) {
      const code3 = ctx.code();
      const reports = [];
      let claims = 0;
      let unsettled = 0;
      if (!code3?.signatures || !code3.hasScript || isRecord(doc, ctx))
        return { reports, claims };
      for (const { line, spans, prose } of proseLines(doc))
        for (const span of spans) {
          const c = signatureClaim(span.text, globals);
          if (!c || notAClaim(prose, line.text, span)) continue;
          const defs = code3.packageImports?.has(c.name) ? [] : code3.signatures.get(c.name) ?? [];
          const [a] = defs;
          if (defs.length !== 1 || a === void 0) {
            unsettled++;
            continue;
          }
          claims++;
          if (c.args >= a.min && c.args <= a.max) continue;
          reports.push({
            file: doc.path,
            line: line.line,
            message: `${span.raw} passes ${s(c.args, "argument")}, but \`${c.name}\` takes ${arityText(a)}. Fix the call to match the definition.`
          });
        }
      return { reports, claims, unsettled };
    }
  };
}
var UI_ACTION = /\b(select|click|tap|press|choose|pick|open|toggle|tick|untick|check|uncheck|enable|disable|hit|go to|switch to|turn on|turn off|expand|collapse)\s+(?:on\s+)?(?:the\s+)?(\*\*|__)(.+?)\2/gi;
var UI_NEXT = /^\s*(?:>|›|→|»|\/|,|then|and then|, then)\s*(\*\*|__)(.+?)\1/i;
var STEP_START = /(?:^\s*(?:(?:[-*+>]|\d+[.)])\s+)?|[.,;:!?(—–→]|\b(?:then|and|or|to|please|you|now|first|next|again|also|simply|just|instead))\s*$/i;
var KEY = /^(?:enter|return|esc|escape|tab|space|spacebar|shift|ctrl|control|cmd|command|alt|option|delete|del|backspace|up|down|left|right|home|end|page up|page down|f\d{1,2}|[a-z])$|\+/i;
function uiLabels(line) {
  const out = [];
  for (const m of line.matchAll(UI_ACTION)) {
    if (!STEP_START.test(line.slice(0, m.index))) continue;
    const [whole, action, , first] = m;
    if (action === void 0 || first === void 0) continue;
    const verb = action.toLowerCase();
    const labels = [first];
    let rest = line.slice(m.index + whole.length);
    for (let n = UI_NEXT.exec(rest); n; n = UI_NEXT.exec(rest)) {
      const [next, , label] = n;
      if (label === void 0) break;
      labels.push(label);
      rest = rest.slice(next.length);
    }
    for (const raw of labels)
      for (const part of raw.split(/\s*[›»→>]\s*/)) {
        const label = part.replace(/^["'“‘]|["'”’]$/g, "").trim();
        if (!label || label.length > 60 || !/[A-Za-z]/.test(label)) continue;
        if (/[<>{}[\]`$]|\d/.test(label)) continue;
        if (verb === "press" && KEY.test(label)) continue;
        out.push({ label, at: m.index });
      }
  }
  return out;
}
var uiLabelMissing = {
  ...base4,
  id: "accuracy/ui-label-missing",
  defaultSeverity: "info",
  fixable: false,
  needs: "code",
  docs: "Every bold label a doc tells the reader to act on (`select **Save draft**`) is text in the code's components or message files. A tip: labels are matched loosely, so it never costs score points.",
  check(doc, ctx) {
    const code3 = ctx.code();
    const reports = [];
    let claims = 0;
    if (!code3?.uiText || isRecord(doc, ctx)) return { reports, claims };
    const ui = code3.uiText;
    for (const line of scanDoc(doc).lines) {
      if (line.code || !/\*\*|__/.test(line.text)) continue;
      const prose = blankSpans(line.text);
      for (const { label, at } of uiLabels(prose)) {
        const span = { text: label, raw: label, start: at, end: at };
        if (notAClaim(prose, line.text, span)) continue;
        const key = labelText(label);
        if (!key) continue;
        claims++;
        if (ui.includes(`\0${key}\0`) || key.length >= 4 && ui.includes(key))
          continue;
        reports.push({
          file: doc.path,
          line: line.line,
          message: `The label "${label}" isn't text anywhere in the code's components or message files. Check it against the screen and fix the label if it changed.`
        });
      }
    }
    return { reports, claims };
  }
};
var obj = (v) => typeof v === "object" && v !== null && !Array.isArray(v) ? v : null;
function figuresOf(doc) {
  const data = obj(doc.fm.data);
  if (!data) return [];
  const out = [];
  const lists = [
    [obj(data.ilumd)?.figures, ["ilumd", "figures"]],
    [data.figures, ["figures"]],
    [obj(obj(data.ilumd)?.help)?.figures, ["ilumd", "help", "figures"]]
  ];
  for (const [list3, path2] of lists) {
    if (!Array.isArray(list3)) continue;
    list3.slice(0, 100).forEach((e, index2) => {
      const f = obj(e);
      if (f && typeof f.source === "string" && f.value !== void 0 && f.value !== null)
        out.push({ value: f.value, source: f.source, index: index2, path: path2 });
    });
  }
  return out;
}
function sourceRef(source) {
  const t = source.trim();
  const env2 = /^(?:env(?:\s+var(?:iable)?)?\s*[:=]?\s*|process\.env\.)([A-Z][A-Z0-9_]*[A-Z0-9])\b(.*)$/i.exec(
    t
  );
  if (env2) {
    const [, name, after] = env2;
    if (name === void 0 || after === void 0) return null;
    if (!/^[A-Z][A-Z0-9_]*$/.test(name)) return null;
    if (/\b(?:prod(?:uction)?|dev(?:elopment)?|staging|preview|vercel|deployed|set to|in \w+ env)\b/i.test(
      after
    ))
      return null;
    return { kind: "env", name };
  }
  const file = /^(?:config:\s*)?([\w./@-]+\.(?:ts|tsx|js|jsx|mjs|cjs|mts|cts|json|ya?ml))#([\w$.-]+)$/.exec(
    t
  );
  const [, path2, key] = file ?? [];
  if (path2 !== void 0 && key !== void 0)
    return { kind: "file", file: path2, key };
  return null;
}
var LIT = /^\s*(-?\d[\d_]*(?:\.\d+)?|"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`([^`$\\\n]*)`|true|false)/;
function literalAt(text6) {
  const [whole, literal, double, single, backtick] = LIT.exec(text6) ?? [];
  if (whole === void 0 || literal === void 0) return null;
  const after = text6.slice(whole.length);
  if (/^\s*[-+*/%?|&^]/.test(after) && !/^\s*(?:\?\?|\|\|)/.test(after))
    return null;
  return double ?? single ?? backtick ?? literal.replace(/_/g, "");
}
function configValue(text6, file, key) {
  const parts = key.split(".");
  if (/\.json$/i.test(file)) {
    let v;
    try {
      v = JSON.parse(text6);
    } catch {
      return null;
    }
    for (const p of parts) {
      const o = obj(v);
      if (!o || !(p in o)) return null;
      v = o[p];
    }
    return typeof v === "string" || typeof v === "number" || typeof v === "boolean" ? String(v) : null;
  }
  return yamlValue(text6, parts);
}
function yamlValue(text6, parts) {
  let depth = 0;
  let indent2 = -1;
  for (const line of text6.split(/\r\n|\r|\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const m = /^( *)([\w$-]+|"[^"]+"|'[^']+')\s*:(?:\s+(.*?))?\s*$/.exec(line);
    const [, spaces, name, value] = m ?? [];
    if (spaces === void 0 || name === void 0) continue;
    const ind = spaces.length;
    const k = name.replace(/^["']|["']$/g, "");
    if (ind <= indent2) return null;
    if (k !== parts[depth]) continue;
    if (depth === parts.length - 1) {
      const raw = (value ?? "").replace(/\s+#.*$/, "");
      if (!raw || /^[|>&*[{]/.test(raw)) return null;
      return raw.replace(/^(["'])(.*)\1$/, "$2");
    }
    depth++;
    indent2 = ind;
  }
  return null;
}
function constantValue(text6, key) {
  const [head, ...rest] = key.split(".");
  if (head === void 0) return null;
  const decl = new RegExp(
    `\\b(?:const|let|var)\\s+${head.replace(/\$/g, "\\$")}\\s*(?::[^=;]{0,120})?=\\s*`,
    "g"
  );
  const hits = [...text6.matchAll(decl)];
  const [hit] = hits;
  if (hits.length !== 1 || hit === void 0) return null;
  const at = hit.index + hit[0].length;
  const last = rest.at(-1);
  if (last === void 0) return literalAt(text6.slice(at, at + 400));
  const body = text6.slice(at, at + 4e3);
  const prop2 = new RegExp(
    `(?:^|[\\s{,])${last.replace(/\$/g, "\\$")}\\s*:\\s*`,
    "g"
  );
  const props = [...body.matchAll(prop2)];
  const [found] = props;
  if (props.length !== 1 || found === void 0) return null;
  const p = found.index + found[0].length;
  return literalAt(body.slice(p, p + 400));
}
function envValue(name, ctx) {
  const defaults = ctx.code()?.envDefaults?.get(name);
  const [only] = defaults ?? [];
  if (defaults && defaults.length === 1 && only !== void 0) return only;
  if (defaults && defaults.length > 1) return null;
  for (const f of [".env.example", ".env.sample", ".env.defaults"]) {
    if (!ctx.fileSet.has(f)) continue;
    const [, value] = new RegExp(
      `^\\s*(?:export\\s+)?${name}\\s*=\\s*["']?([^"'\\s#]*)`,
      "m"
    ).exec(ctx.input.read?.(f) ?? "") ?? [];
    if (value !== void 0 && /^(?:-?\d+(?:\.\d+)?|true|false)$/.test(value))
      return value;
  }
  return null;
}
function sourceValue(ref, doc, ctx) {
  if (ref.kind === "env") return envValue(ref.name, ctx);
  const path2 = [ref.file, normalise2(join(dirOf3(doc.path), ref.file))].find(
    (p) => !!p && ctx.fileSet.has(p)
  );
  if (!path2) return null;
  const text6 = ctx.input.read?.(path2);
  if (text6 == null) return null;
  return /\.(?:json|ya?ml)$/i.test(path2) ? configValue(text6, path2, ref.key) : constantValue(text6, ref.key);
}
var NUMBER = /-?\d[\d,]*(?:\.\d+)?/g;
var toNumber = (s2) => Number(s2.replace(/[,_]/g, ""));
var SCALES = [1, 10, 100, 1e3, 60, 3600, 24, 86400, 1024];
function sameNumber(a, b) {
  return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
}
function figureHolds(value, source) {
  const srcNum = /^-?\d+(?:\.\d+)?$/.test(source) ? Number(source) : null;
  if (typeof value === "number" || typeof value === "boolean")
    return srcNum !== null && typeof value === "number" ? sameNumber(value, srcNum) : String(value) === source;
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (/^-?\d[\d,_]*(?:\.\d+)?$/.test(v))
    return srcNum !== null ? sameNumber(toNumber(v), srcNum) : v === source;
  if (srcNum === null) {
    if (/^\S+$/.test(v)) return v.toLowerCase() === source.toLowerCase();
    return v.toLowerCase().includes(source.toLowerCase()) ? true : null;
  }
  const nums = [...v.matchAll(NUMBER)].map((m) => toNumber(m[0]));
  if (nums.length === 0) return null;
  return nums.some(
    (n) => SCALES.some((k) => sameNumber(n * k, srcNum) || sameNumber(n, srcNum * k))
  );
}
var yamlScalar = (v, wasString) => !wasString && /^-?\d+(?:\.\d+)?$/.test(v) ? v : JSON.stringify(v);
var figureMismatch = {
  ...base4,
  id: "accuracy/figure-mismatch",
  defaultSeverity: "warn",
  fixable: true,
  docs: "Every `ilumd.figures` value whose `source` names an env var default (`env:X`), a config key (`config.json#a.b`) or a constant (`src/limits.ts#MAX`) matches it.",
  check(doc, ctx) {
    const reports = [];
    let claims = 0;
    let unsettled = 0;
    if (isRecord(doc, ctx)) return { reports, claims };
    const fmLines = doc.fm.frontmatter?.split(/\r\n|\r|\n/) ?? [];
    for (const f of figuresOf(doc)) {
      const ref = sourceRef(f.source);
      if (!ref) {
        unsettled++;
        continue;
      }
      const now = sourceValue(ref, doc, ctx);
      const verdict = now === null ? null : figureHolds(f.value, now);
      if (verdict === null || now === null) {
        unsettled++;
        continue;
      }
      claims++;
      if (verdict) continue;
      const shown = String(f.value);
      const esc3 = shown.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const valueRe = new RegExp(
        `\\bvalue\\s*:\\s*(["']?)${esc3}\\1(?=\\s*[,}#]|\\s*$)`
      );
      const i = fmLines.findIndex((l) => valueRe.test(l));
      const line = i >= 0 ? i + 1 : Math.max(1, fmLines.findIndex((l) => /figures\s*:/.test(l)) + 1);
      const bare = typeof f.value === "number" || typeof f.value === "boolean" || typeof f.value === "string" && /^-?\d[\d,_]*(?:\.\d+)?$/.test(f.value.trim());
      const valueLine = fmLines[i];
      const from = valueLine === void 0 ? void 0 : valueRe.exec(valueLine)?.[0];
      const fix = bare && from ? [
        {
          kind: "replace-line",
          line,
          from,
          to: `value: ${yamlScalar(now, typeof f.value === "string")}`
        }
      ] : void 0;
      reports.push({
        file: doc.path,
        line,
        message: `The figure "${shown}" doesn't match its source, \`${f.source}\`, which is ${now} now. ${fix ? "Set the value (`ilumd-docs fix` can)" : "Update the figure and the text that states it"}, or fix the source.`,
        ...fix ? { fix, fixReview: `Check the doc's text says ${now} too.` } : {}
      });
    }
    return { reports, claims, unsettled };
  }
};
var INCLUDE = /^\s*<!--\s*include\s+([^\s#]+)#([\w.$-]+)\s*-->\s*$/;
var OUTPUT = /^\s*<!--\s*ilumd:output\s+cmd=(?:"([^"]*)"|'([^']*)')\s*-->\s*$/;
var FENCE_OPEN = /^ {0,3}(`{3,}|~{3,})/;
function markers(doc, re) {
  const scan = scanDoc(doc);
  const raw = doc.fm.body.split(/\r\n|\r|\n/);
  const out = [];
  for (const [i, rawLine] of raw.entries()) {
    if (scan.lines[i]?.code) continue;
    const match = re.exec(rawLine);
    if (!match) continue;
    let j = i + 1;
    while (raw[j]?.trim() === "") j++;
    const fence = FENCE_OPEN.exec(raw[j] ?? "")?.[1];
    let block = null;
    if (fence !== void 0) {
      const closeRe = new RegExp(
        `^ {0,3}${fence.startsWith("`") ? "`" : "~"}{${fence.length},}\\s*$`
      );
      const k = raw.findIndex((l, n) => n > j && closeRe.test(l));
      if (k >= 0)
        block = {
          open: doc.bodyLine + j,
          close: doc.bodyLine + k,
          content: raw.slice(j + 1, k)
        };
    }
    out.push({ line: doc.bodyLine + i, match, block });
  }
  return out;
}
function normaliseBlock(lines) {
  let out = lines.map(
    (l) => l.replace(/\u001b\[[0-9;]*m/g, "").replace(/\s+$/, "")
  );
  while (out.length && !out[0]) out = out.slice(1);
  while (out.length && !out[out.length - 1]) out = out.slice(0, -1);
  const indent2 = Math.min(
    ...out.filter(Boolean).map((l) => /^[ \t]*/.exec(l)?.[0].length ?? 0)
  );
  return Number.isFinite(indent2) ? out.map((l) => l.slice(indent2)) : out;
}
function withBlocks(doc, blocks) {
  const eol = /\r\n|\r|\n/.exec(doc.raw)?.[0] ?? "\n";
  const lines = doc.raw.split(/\r\n|\r|\n/);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    out.push(lineAt(lines, i));
    const b = blocks.get(i + 1);
    if (!b) continue;
    out.push(...b.lines);
    i = b.close - 2;
  }
  return out.join(eol);
}
function regionLines(text6, name) {
  const lines = text6.split(/\r\n|\r|\n/);
  const esc3 = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const start = new RegExp(`\\[START\\s+${esc3}\\]`);
  const end = new RegExp(`\\[END\\s+${esc3}\\]`);
  const tag = /\[(?:START|END)\s+[\w.$-]+\]/;
  const i = lines.findIndex((l) => start.test(l));
  if (i >= 0) {
    const j = lines.findIndex((l, k) => k > i && end.test(l));
    return j < 0 ? null : lines.slice(i + 1, j).filter((l) => !tag.test(l));
  }
  const open = new RegExp(`#region\\s+${esc3}(?![\\w.$-])`);
  const r = lines.findIndex((l) => open.test(l));
  if (r < 0) return null;
  let depth = 1;
  const body = [];
  for (const line of lines.slice(r + 1)) {
    if (/#region\b/.test(line)) {
      depth++;
      continue;
    }
    if (/#endregion\b/.test(line)) {
      if (--depth === 0) return body;
      continue;
    }
    body.push(line);
  }
  return null;
}
function lineAt(lines, i) {
  const line = lines[i];
  if (line === void 0) throw new Error(`No line ${i} of ${lines.length}`);
  return line;
}
var sameBlock = (a, b) => {
  const x = normaliseBlock(a);
  const y = normaliseBlock(b);
  return x.length === y.length && x.every((l, i) => l === y[i]);
};
function driftReports(doc, drifts, what) {
  const blocks = new Map();
  for (const d of drifts)
    if (d.lines && d.marker.block)
      blocks.set(d.marker.block.open, {
        close: d.marker.block.close,
        lines: normaliseBlock(d.lines)
      });
  const fix = blocks.size > 0 ? [{ kind: "write-file", content: withBlocks(doc, blocks) }] : void 0;
  return drifts.map((d) => ({
    file: doc.path,
    line: d.marker.line,
    message: d.message,
    ...fix && d.lines ? {
      fix,
      fixReview: `Check the regenerated ${what} reads right in the doc.`
    } : {}
  }));
}
var snippetDrift = {
  ...base4,
  id: "accuracy/snippet-drift",
  defaultSeverity: "warn",
  fixable: true,
  docs: "Every `<!-- include path#region -->` names a region that exists, and the code block right after it matches the region.",
  check(doc, ctx) {
    let claims = 0;
    let unsettled = 0;
    if (isRecord(doc, ctx)) return { reports: [], claims };
    const drifts = [];
    for (const m of markers(doc, INCLUDE)) {
      const [, file, region] = m.match;
      if (file === void 0 || region === void 0) continue;
      const shown = `${file}#${region}`;
      const path2 = [
        normalise2(file.replace(/^\.\//, "")),
        normalise2(join(dirOf3(doc.path), file))
      ].find((p) => !!p && ctx.fileSet.has(p));
      if (!path2) {
        claims++;
        drifts.push({
          marker: m,
          lines: null,
          message: `The include \`${shown}\` names a file that isn't in the repository. Fix the path, or remove the include.`
        });
        continue;
      }
      const text6 = ctx.input.read?.(path2);
      if (text6 == null) {
        unsettled++;
        continue;
      }
      claims++;
      const lines = regionLines(text6, region);
      if (!lines) {
        drifts.push({
          marker: m,
          lines: null,
          message: `The include \`${shown}\` names a region that's gone (no \`[START ${region}]\` \u2026 \`[END ${region}]\` or \`#region ${region}\` in the file). Fix the region name, or remove the include.`
        });
        continue;
      }
      if (m.block && !sameBlock(m.block.content, lines))
        drifts.push({
          marker: m,
          lines,
          message: `The code block under \`${shown}\` no longer matches the region. Regenerate it (\`ilumd-docs fix\` can).`
        });
    }
    return {
      reports: driftReports(doc, drifts, "code block"),
      claims,
      unsettled
    };
  }
};
var outputStale = {
  ...base4,
  id: "accuracy/output-stale",
  defaultSeverity: "warn",
  fixable: true,
  needs: "output",
  docs: 'Every `<!-- ilumd:output cmd="\u2026" -->` block matches the command\'s output now. Checked only by `ilumd-docs check --run-output`, and only for commands listed in `output.commands`.',
  check(doc, ctx) {
    let claims = 0;
    let unsettled = 0;
    const run = ctx.runOutput;
    if (!run || isRecord(doc, ctx)) return { reports: [], claims };
    const drifts = [];
    for (const m of markers(doc, OUTPUT)) {
      if (!m.block) continue;
      const cmd = m.match[1] ?? m.match[2] ?? "";
      const out = cmd.trim() ? run(cmd) : null;
      if (out === null) {
        unsettled++;
        continue;
      }
      claims++;
      const lines = out.split(/\r\n|\r|\n/);
      if (!sameBlock(m.block.content, lines))
        drifts.push({
          marker: m,
          lines,
          message: `The output under \`${cmd}\` differs from what the command prints now. Regenerate it (\`ilumd-docs fix --run-output\` can).`
        });
    }
    return { reports: driftReports(doc, drifts, "output"), claims, unsettled };
  }
};
var CLAIM_RULES = [
  routeMissing,
  signatureMismatch,
  uiLabelMissing,
  figureMismatch,
  snippetDrift,
  outputStale
];

var CONTRACT_NAMES_MAX = 10;
var LIFECYCLE = new Set([
  "preinstall",
  "install",
  "postinstall",
  "prepare",
  "prepublish",
  "prepublishOnly",
  "prepack",
  "postpack",
  "preprepare",
  "postprepare",
  "dependencies"
]);
var HOST_ENV = /^NEXT_PUBLIC_VERCEL_|^VERCEL$/;
function rootScripts(input) {
  if (!input.files.includes("package.json")) return null;
  const text6 = input.read?.("package.json");
  if (text6 == null) return null;
  let scripts;
  try {
    scripts = JSON.parse(text6).scripts;
  } catch {
    return null;
  }
  if (typeof scripts !== "object" || scripts === null) return [];
  const names = Object.keys(scripts);
  const all2 = new Set(names);
  return names.filter(
    (n) => !LIFECYCLE.has(n) && !(/^pre./.test(n) && all2.has(n.slice(3))) && !(/^post./.test(n) && all2.has(n.slice(4)))
  );
}
var esc2 = (s2) => s2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function scriptNamed(text6, name) {
  const n = esc2(name);
  return new RegExp(
    `(?:\\brun(?:-script)?\\s+${n}|\\b(?:npm|pnpm|yarn|bun)\\s+${n}|\`${n}\`)(?![\\w:.-])`
  ).test(text6);
}
var listed2 = (names) => names.length <= CONTRACT_NAMES_MAX ? names.join(", ") : `${names.slice(0, CONTRACT_NAMES_MAX).join(", ")} and ${names.length - CONTRACT_NAMES_MAX} more`;
var contractUndocumented = {
  id: "agents/contract-undocumented",
  defaultSeverity: "info",
  fixable: false,
  dimension: "agent-ready",
  context: "repo",
  scope: "repo",
  needs: "code",
  docs: "Most env vars the code reads, and most `package.json` scripts, appear in a doc: contracts an agent can't see from the code alone.",
  check(input, ctx) {
    const code3 = ctx.code();
    if (!code3?.envReads) return [];
    const env2 = [...code3.envReads].filter((n) => !ENV_PLATFORM.test(n) && !HOST_ENV.test(n)).sort();
    const scripts = (rootScripts(input) ?? []).sort();
    if (env2.length === 0 && scripts.length === 0) return [];
    const docText = ctx.allDocs.map((d) => d.raw).join("\n");
    const docWords = new Set(docText.match(/[A-Z][A-Z0-9_]*[A-Z0-9]/g) ?? []);
    const envMissing = env2.filter((n) => !docWords.has(n));
    const scriptsMissing = scripts.filter((n) => !scriptNamed(docText, n));
    const envOk = env2.length === 0 || (env2.length - envMissing.length) * 2 > env2.length;
    const scriptsOk = scripts.length === 0 || (scripts.length - scriptsMissing.length) * 2 > scripts.length;
    if (envOk && scriptsOk) return [];
    const parts = [];
    if (!envOk)
      parts.push(
        `${env2.length - envMissing.length} of ${env2.length} env vars the code reads are in a doc (not: ${listed2(envMissing)})`
      );
    if (!scriptsOk)
      parts.push(
        `${scripts.length - scriptsMissing.length} of ${scripts.length} package.json scripts are (not: ${listed2(scriptsMissing)})`
      );
    const home = input.files.find(
      (f) => !f.includes("/") && /\.md$/i.test(f) && ["AGENTS", "CLAUDE"].includes(markdownBaseName(f).toUpperCase())
    ) ?? "README.md";
    return [
      {
        file: home,
        message: `Hidden contracts aren't documented: ${parts.join("; ")}. Say what each is for in ${home} or the docs, so an agent knows what to set and run.`
      }
    ];
  }
};
var CONTRACT_RULES = [contractUndocumented];

var DOC_TYPES = [
  "tutorial",
  "how-to",
  "reference",
  "explanation",
  "overview",
  "troubleshooting",
  "release-note",
  "adr",
  "checklist"
];
var LEGACY_DOC_TYPES = {
  task: "how-to",
  page: "reference",
  faq: "troubleshooting"
};
var TITLE_MAX = 160;
var DESCRIPTION_MIN = 50;
var DESCRIPTION_MAX = 160;
var RELEASE_DESCRIPTION_MAX = 220;
function fields(doc) {
  if (doc.fm.problem !== null) return null;
  return doc.fm.data ?? {};
}
var text = (v) => typeof v === "string" && v.trim() ? v.trim() : null;
var isMapping2 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var one = (doc, message, line) => [
  { file: doc.path, line, message }
];
var problemRule = (id, problem, docs, message, line) => ({
  id,
  defaultSeverity: "warn",
  fixable: false,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs,
  check: (doc) => doc.fm.problem === problem ? one(doc, message, line(doc)) : []
});
var parseError = {
  id: "fm/parse-error",
  defaultSeverity: "warn",
  fixable: false,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs: "Front matter must be YAML `key: value` pairs, or none of it is read.",
  check(doc) {
    const p = doc.fm.problem;
    if (p === "invalid")
      return one(
        doc,
        "The front matter isn't valid YAML, so none of its fields are read. Fix the YAML: a value that contains `: ` or starts with `[`, `{`, `*`, `&` or `!` needs quotes.",
        1
      );
    if (p === "not-mapping")
      return one(
        doc,
        "The front matter is a list or a single value, not `key: value` pairs, so none of it is read. Write each field as `key: value`.",
        1
      );
    if (p === "toml")
      return [
        {
          file: doc.path,
          line: 1,
          maxSeverity: "info",
          message: "This doc's front matter is TOML (`+++`). TOML front matter is read for `title` only; use YAML (`---`) to have its other fields read."
        }
      ];
    return [];
  }
};
var yamlAlias = problemRule(
  "fm/yaml-alias",
  "alias",
  "YAML aliases (`&`, `*`) are refused, so front matter that uses one isn't read.",
  "The front matter uses a YAML alias (`&name` or `*name`), which isn't allowed, so none of it is read. Write the value out in full, or quote it if the `&` or `*` is part of the text.",
  (doc) => fmLineMatching(doc, /(?:^|[\s:[{,-])[&*][^\s,\]}]/)
);
var yamlTag = problemRule(
  "fm/yaml-tag",
  "tag",
  "YAML tags (`!!str`, `!custom`) are refused, so front matter that uses one isn't read.",
  "The front matter uses a YAML tag (like `!!str`), which isn't allowed, so none of it is read. Remove the tag; quote the value if it must stay text.",
  (doc) => fmLineMatching(doc, /(?:^|\s)!/)
);
var duplicateKey = problemRule(
  "fm/duplicate-key",
  "duplicate-key",
  "A key written twice makes the front matter unreadable.",
  "The front matter has the same key twice, so none of it is read. Keep one of them.",
  (doc) => {
    const seen = new Set();
    const lines = (doc.fm.frontmatter ?? "").split(/\r\n|\r|\n/);
    for (const [k, l] of lines.slice(1, -1).entries()) {
      const key = /^["']?([^\s"'#:][^:"']*?)["']?[ \t]*:(?:[ \t]|$)/.exec(
        l
      )?.[1];
      if (key === void 0) continue;
      if (seen.has(key)) return k + 2;
      seen.add(key);
    }
    return 1;
  }
);
var tooLarge = problemRule(
  "fm/too-large",
  "too-large",
  "Front matter over 16 KB isn't read.",
  "The front matter is over 16 KB, so none of it is read. Move long content into the body of the doc.",
  () => 1
);
var titleMissing = {
  id: "fm/title-missing",
  defaultSeverity: "warn",
  fixable: true,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs: "Every doc needs a title: a `title` field, or a `# Heading`.",
  check(doc) {
    const f = fields(doc);
    if (doc.implied || !f || text(f.title) || firstBodyH1(doc.fm.body))
      return [];
    const setext = scanDoc(doc).headings.find((h) => h.level === 1);
    const title = setext && plainHeading(setext.text) || titleFromName(doc);
    return [
      {
        file: doc.path,
        line: 1,
        message: "This doc has no title: no `title` in its front matter and no `# Heading`. Add a `title`; until then its file name is shown.",
        ...title ? { fix: [setOp(["title"], title)] } : {}
      }
    ];
  }
};
var setOp = (path2, value) => ({
  kind: "fm-set",
  path: path2,
  value
});
function titleFromName(doc) {
  const words = markdownBaseName(doc.path).replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
var titleH1Mismatch = {
  id: "fm/title-h1-mismatch",
  defaultSeverity: "warn",
  fixable: true,
  dimension: "structure",
  context: "repo",
  scope: "doc",
  docs: "When a doc has both a `title` and an H1, they should say the same thing.",
  check(doc) {
    const title = doc.implied ? null : text(fields(doc)?.title);
    if (!title) return [];
    const h1 = scanDoc(doc).headings.find((h) => h.level === 1);
    if (!h1 || plainHeading(h1.text) === plainHeading(title)) return [];
    return [
      {
        file: doc.path,
        line: h1.line,
        message: `The front matter title "${title}" and the first heading "${plainHeading(h1.text)}" differ. ilumd shows the title; make them the same, or remove the heading.`,
        ...h1.text && !/[\r\n]/.test(title) ? {
          fix: [
            {
              kind: "replace-line",
              line: h1.line,
              from: h1.text,
              to: title
            }
          ]
        } : {}
      }
    ];
  }
};
var titleTooLong = {
  id: "fm/title-too-long",
  defaultSeverity: "warn",
  fixable: false,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs: "A title is at most 160 characters.",
  check(doc) {
    const title = doc.implied ? null : text(fields(doc)?.title);
    if (!title || title.length <= TITLE_MAX) return [];
    return one(
      doc,
      `The title is ${title.length} characters; it is cut at ${TITLE_MAX}. Shorten it.`,
      fmKeyLine(doc, "title")
    );
  }
};
var descriptionMissing = {
  id: "fm/description-missing",
  defaultSeverity: "warn",
  fixable: true,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs: "A one-sentence `description` feeds search snippets, cards and agent indexes.",
  check(doc) {
    const f = fields(doc);
    if (doc.implied || !f || text(f.description)) return [];
    if (isReleaseNote(doc) && text(f.summary)) return [];
    const draft = draftDescription(doc.fm.body);
    return [
      {
        file: doc.path,
        line: 1,
        message: "Add a `description`: one sentence of 50\u2013160 characters saying what the doc is for. Search, cards and agent indexes show it.",
        ...draft ? {
          fix: [setOp(["description"], draft)],
          fixReview: "the description is drafted from the first paragraph: check it says what the doc is for",
          ...answersAQuestion(doc.fm.body) ? { fixHeld: DRAFT_IS_AN_ANSWER } : {}
        } : {}
      }
    ];
  }
};
var DRAFT_IS_AN_ANSWER = "its first paragraph answers a question, so it can't say what the doc is for. Write this description yourself.";
var ANSWER_OPENER = /^(yes|no|yep|nope|sure|correct|it depends)\b[.,!:]/i;
var NOT_PROSE = /^\s*(#|>|\||[-*+]\s|\d+\.\s|<|!\[)/;
var LABEL_LINE = /^\s*(\*\*|__)[^*_\n]+?(:\s*\1|\1\s*:)/;
var THEMATIC_BREAK = /^\s*([-*_])(\s*\1){2,}\s*$/;
var ABBREVIATION_END = /(?:^|[\s(])(?:e\.g|i\.e|etc|vs|cf|approx|incl|esp|eg|ie|dr|mr|mrs|ms|prof|st|[a-z])\.$/i;
var ATX_HEADING = /^\s{0,3}#{1,6}(\s|$)/;
var SETEXT_UNDERLINE = /^\s{0,3}(=+|-+)\s*$/;
function blockLines(text6) {
  const out = [];
  let inList = false;
  for (const line of text6.split(/\r\n|\r|\n/)) {
    if (/^\s*([-*+]|\d+\.)\s/.test(line)) inList = true;
    else if (inList && line.trim() && !/^\s{2,}\S/.test(line)) inList = false;
    if (inList && /^\s{2,}\S/.test(line)) continue;
    const prev = out[out.length - 1];
    const setext = SETEXT_UNDERLINE.exec(line);
    if (setext && prev?.trim() && !NOT_PROSE.test(prev)) {
      const head = [];
      while (out.length > 0) {
        const l = out[out.length - 1];
        if (l === void 0 || !l.trim() || NOT_PROSE.test(l)) break;
        head.unshift(l.trim());
        out.pop();
      }
      out.push(
        `${setext[1]?.startsWith("=") ? "#" : "##"} ${head.join(" ")}`,
        ""
      );
    } else if (ATX_HEADING.test(line) || THEMATIC_BREAK.test(line))
      out.push("", line, "");
    else out.push(line);
  }
  return out;
}
function plainText(s2) {
  return s2.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(
    /(`+)([\s\S]*?)\1|[^`]+/g,
    (part, ticks, code3) => ticks !== void 0 ? (code3 ?? "").trim() : part.replace(/<[^>]+>/g, "").replace(/[*~]/g, "").replace(/(?<!\w)_+|_+(?!\w)/g, "")
  ).replace(/`/g, "").replace(/\s+/g, " ").trim();
}
function openingParagraph(body) {
  const blocks = blockLines(
    body.replace(/<!--[\s\S]*?-->/g, "").replace(/^[ \t]*(`{3,}|~{3,})[\s\S]*?^[ \t]*\1[ \t]*$/gm, "")
  ).join("\n").split(/\n\s*\n/);
  let heading2 = null;
  for (const block of blocks) {
    const lines = block.split("\n");
    if (lines.some((l) => THEMATIC_BREAK.test(l))) return null;
    for (const l of lines) {
      if (!NOT_PROSE.test(l) && l.trim()) break;
      const [, hashes, title] = /^\s*(#{1,6})\s+(.*?)[\s#]*$/.exec(l) ?? [];
      if (hashes !== void 0 && title !== void 0)
        heading2 = hashes.length >= 2 ? title : null;
    }
    const prose = [];
    for (const l of lines) {
      if (LABEL_LINE.test(l)) break;
      if (!NOT_PROSE.test(l)) prose.push(l);
    }
    const text6 = plainText(prose.join(" "));
    if (text6) return { text: text6, heading: heading2 };
  }
  return null;
}
function answersAQuestion(body) {
  const para = openingParagraph(body);
  if (!para) return false;
  return (para.heading?.endsWith("?") ?? false) || ANSWER_OPENER.test(para.text);
}
function draftDescription(body) {
  const para = openingParagraph(body)?.text;
  if (!para) return null;
  const [first] = para.match(/(?:[^.!?]|[.!?]+(?![”"’')\]]*(?:\s|$)))+(?:[.!?]+[”"’')\]]*|$)/g)?.map((s2) => s2.trim()) ?? [];
  if (!first || !/[.!?][”"’')\]]*$/.test(first) || /\.\.\W*$/.test(first))
    return null;
  if (ABBREVIATION_END.test(first)) return null;
  return first.length >= DESCRIPTION_MIN && first.length <= DESCRIPTION_MAX ? first : null;
}
var descriptionLength = {
  id: "fm/description-length",
  defaultSeverity: "warn",
  fixable: false,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs: "A description is 50\u2013160 characters (220 for release notes).",
  check(doc) {
    const description = doc.implied ? null : text(fields(doc)?.description);
    if (!description) return [];
    const max = isReleaseNote(doc) ? RELEASE_DESCRIPTION_MAX : DESCRIPTION_MAX;
    const n = description.length;
    if (n >= DESCRIPTION_MIN && n <= max) return [];
    return one(
      doc,
      n < DESCRIPTION_MIN ? `The description is ${n} characters. Say a little more: ${DESCRIPTION_MIN}\u2013${max} characters, one sentence.` : `The description is ${n} characters. Shorten it to ${max} or fewer: one sentence.`,
      fmKeyLine(doc, "description")
    );
  }
};
var normalised = (s2) => s2.replace(/\s+/g, " ").trim().toLowerCase();
var descriptionDuplicate = {
  id: "fm/description-duplicate",
  defaultSeverity: "warn",
  fixable: false,
  dimension: "metadata",
  context: "repo",
  scope: "repo",
  docs: "Each doc's description is unique in the repository, so search results can be told apart.",
  check(input) {
    const byText2 = new Map();
    for (const doc of input.docs) {
      const d = doc.implied ? null : text(fields(doc)?.description);
      if (!d) continue;
      const key = normalised(d);
      byText2.set(key, [...byText2.get(key) ?? [], doc]);
    }
    const out = [];
    for (const group of byText2.values()) {
      if (group.length < 2) continue;
      for (const doc of group) {
        const others = group.length - 1;
        out.push({
          file: doc.path,
          line: fmKeyLine(doc, "description"),
          message: `${others === 1 ? "Another doc in this repository has" : `${others} other docs in this repository have`} the same description. Make each one say what that doc is for.`
        });
      }
    }
    return out;
  }
};
var docTypeMissing = {
  id: "fm/doc-type-missing",
  defaultSeverity: "info",
  fixable: true,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs: "A `doc_type` picks the page-type rules, the template and the writing skill.",
  check(doc) {
    const f = fields(doc);
    if (doc.implied || !f || f.doc_type !== void 0) return [];
    const certain = docTypeFromFolder(doc.path);
    return [
      {
        file: doc.path,
        line: 1,
        message: `Add a \`doc_type\` (${DOC_TYPES.join(", ")}) so readers, tools and agents can tell what kind of doc this is.`,
        ...certain ? { fix: [setOp(["doc_type"], certain)] } : {}
      }
    ];
  }
};
var ADR_FOLDER = /^adr$/i;
var RELEASE_FOLDER2 = /^(?:changelogs?|release-notes|releases)$/i;
function docTypeFromFolder(path2) {
  const folder = path2.split("/").at(-2);
  if (folder === void 0 || /^index$/i.test(markdownBaseName(path2)))
    return null;
  if (ADR_FOLDER.test(folder)) return "adr";
  if (RELEASE_FOLDER2.test(folder)) return "release-note";
  return null;
}
var docTypeUnknown = {
  id: "fm/doc-type-unknown",
  defaultSeverity: "warn",
  fixable: true,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs: "`doc_type` is one of the standard's values.",
  check(doc) {
    const value = fields(doc)?.doc_type;
    if (value === void 0) return [];
    const line = fmKeyLine(doc, "doc_type");
    if (typeof value !== "string")
      return one(
        doc,
        `\`doc_type\` must be text, one of: ${DOC_TYPES.join(", ")}.`,
        line
      );
    const v = value.trim();
    if (DOC_TYPES.includes(v)) return [];
    const now = LEGACY_DOC_TYPES[v.toLowerCase()];
    return [
      {
        file: doc.path,
        line,
        message: now ? `\`doc_type: ${v}\` is the older name. Use \`doc_type: ${now}\`.` : `\`doc_type: ${v}\` isn't a known type. Use one of: ${DOC_TYPES.join(", ")}.`,
        ...now ? { fix: [setOp(["doc_type"], now)] } : {}
      }
    ];
  }
};
var hasOwner = (v) => Array.isArray(v) ? v.some((x) => text(x) !== null) : text(v) !== null;
var ownerMissing = {
  id: "fm/owner-missing",
  defaultSeverity: "info",
  fixable: false,
  dimension: "ownership",
  context: "repo",
  scope: "doc",
  docs: "Every doc has someone who answers for it: an `owner`, or a CODEOWNERS entry.",
  check(doc, ctx) {
    const f = fields(doc);
    if (doc.implied || !f || hasOwner(f.owner)) return [];
    if (ctx.codeOwners && ownersOf(ctx.codeOwners.rules, doc.path).length > 0)
      return [];
    return one(
      doc,
      "No one owns this doc: add `owner` (a team handle like `@acme/docs`, or a name), or a CODEOWNERS entry that covers it.",
      1
    );
  }
};
var ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
function isIsoDate(v) {
  const m = ISO_DATE.exec(v);
  if (!m) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}
var lastReviewedInvalid = {
  id: "fm/last-reviewed-invalid",
  defaultSeverity: "warn",
  fixable: false,
  dimension: "freshness",
  context: "repo",
  scope: "doc",
  docs: "`last_reviewed` is a real date, `YYYY-MM-DD`, not in the future.",
  check(doc, ctx) {
    const f = fields(doc);
    if (!f) return [];
    const out = [];
    for (const key of ["last_reviewed", "last_verified"]) {
      const v = f[key];
      if (v === void 0) continue;
      const s2 = typeof v === "string" ? v.trim() : null;
      const line = fmKeyLine(doc, key);
      if (s2 === null || !isIsoDate(s2))
        out.push({
          file: doc.path,
          line,
          message: `\`${key}\` must be a date written \`YYYY-MM-DD\`, for example \`${ctx.today}\`.`
        });
      else if (s2 > ctx.today)
        out.push({
          file: doc.path,
          line,
          message: `\`${key}\` is ${s2}, in the future. Set it to the day a person last read the doc against the product.`
        });
    }
    return out;
  }
};
var DRAFT_IS_A_DECISION = "a person decides: `draft: true` hides the doc from readers, which `status: draft` never did";
var rename = (from, to) => ({
  kind: "fm-rename",
  from,
  to
});
var del = (path2) => ({ kind: "fm-delete", path: path2 });
function legacyFields(doc, f) {
  const out = [];
  const has = (k) => f[k] !== void 0;
  const checklist = doc.docType === "checklist";
  const release2 = isReleaseNote(doc);
  const push2 = (l) => out.push(l);
  if (has("last_verified"))
    push2({
      key: "last_verified",
      now: "`last_reviewed`",
      fix: [rename(["last_verified"], ["last_reviewed"])]
    });
  for (const k of ["verified_env", "verified_commit", "verified_by"])
    if (has(k))
      push2({
        key: k,
        now: "`ilumd.verified`",
        fix: [rename([k], ["ilumd", "verified", k.slice("verified_".length)])]
      });
  if (has("figures"))
    push2({
      key: "figures",
      now: "`ilumd.figures`",
      fix: [rename(["figures"], ["ilumd", "figures"])]
    });
  if (!checklist) {
    if (has("routes"))
      push2({
        key: "routes",
        now: "`ilumd.help.routes`",
        fix: [rename(["routes"], ["ilumd", "help", "routes"])]
      });
    if (has("roles"))
      push2({
        key: "roles",
        now: "`ilumd.help.roles`",
        fix: [rename(["roles"], ["ilumd", "help", "roles"])]
      });
  } else {
    if (has("audience"))
      push2({
        key: "audience",
        now: "`ilumd.show_to`",
        fix: [rename(["audience"], ["ilumd", "show_to"])]
      });
    if (has("id"))
      push2({
        key: "id",
        now: "`ilumd.checklist.id`",
        fix: [rename(["id"], ["ilumd", "checklist", "id"])]
      });
    if (has("checklist"))
      push2({
        key: "checklist",
        now: "`ilumd.checklist`",
        fix: isMapping2(f.checklist) ? Object.keys(f.checklist).map(
          (k) => rename(["checklist", k], ["ilumd", "checklist", k])
        ) : void 0
      });
    if (has("delivery"))
      push2({
        key: "delivery",
        now: "`ilumd.delivery`",
        fix: [rename(["delivery"], ["ilumd", "delivery"])]
      });
  }
  if (release2) {
    if (has("summary"))
      push2({
        key: "summary",
        now: "`description`",
        fix: [rename(["summary"], ["description"])]
      });
    if (has("type")) {
      const t = text(f.type);
      const rel = isMapping2(f.ilumd) && isMapping2(f.ilumd.release) ? f.ilumd.release : null;
      const usable = (Array.isArray(rel?.changes) ? rel.changes : [rel?.changes]).some(
        (v) => typeof v === "string" && v.trim() !== "" || typeof v === "number" || typeof v === "boolean"
      );
      push2({
        key: "type",
        now: "`ilumd.release.changes` (a list)",
        fix: rel?.changes !== void 0 ? usable ? [del(["type"])] : void 0 : t ? [
          setOp(["ilumd", "release", "changes"], [t.toLowerCase()]),
          del(["type"])
        ] : void 0
      });
    }
    if (has("highlight"))
      push2({
        key: "highlight",
        now: "`ilumd.release.highlight`",
        fix: [rename(["highlight"], ["ilumd", "release", "highlight"])]
      });
    if (has("image"))
      push2({
        key: "image",
        now: "`ilumd.release.image`",
        fix: [rename(["image"], ["ilumd", "release", "image"])]
      });
  }
  if (doc.docType !== "adr" && typeof f.status === "string") {
    const s2 = f.status.trim().toLowerCase();
    if (s2 === "draft")
      push2({
        key: "status",
        now: "`draft: true`",
        fix: f.draft === void 0 ? [rename(["status"], ["draft"]), setOp(["draft"], true)] : [del(["status"])],
        held: DRAFT_IS_A_DECISION
      });
    if (s2 === "live")
      push2({
        key: "status",
        now: "nothing: remove it (a doc is live unless `draft: true`)",
        fix: [del(["status"])]
      });
  }
  const help = isMapping2(f.ilumd) && isMapping2(f.ilumd.help) ? f.ilumd.help : null;
  if (help?.verified !== void 0)
    push2({
      key: "verified",
      now: "`ilumd.verified`",
      parent: "ilumd",
      fix: [rename(["ilumd", "help", "verified"], ["ilumd", "verified"])]
    });
  if (help?.figures !== void 0)
    push2({
      key: "figures",
      now: "`ilumd.figures`",
      parent: "ilumd",
      fix: [rename(["ilumd", "help", "figures"], ["ilumd", "figures"])]
    });
  return out;
}
var legacyField = {
  id: "fm/legacy-field",
  defaultSeverity: "warn",
  fixable: true,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs: "Older field names still work, but each has a new name in the standard.",
  check(doc) {
    const f = fields(doc);
    if (!f) return [];
    return legacyFields(doc, f).map((l) => ({
      file: doc.path,
      line: fmKeyLine(doc, l.key, l.parent),
      message: `\`${l.parent ? `${l.parent}.help.` : ""}${l.key}\` is an older name; it still works. Use ${l.now} instead.`,
      ...l.fix ? { fix: l.fix } : {},
      ...l.fix && l.held ? { fixHeld: l.held } : {}
    }));
  }
};
var ILUMD_KEYS = {
  verified: ["commit", "env", "by"],
  figures: null,
  help: [
    "routes",
    "roles",
    "id",
    "related",
    "states",
    "priority",
    "steps_link_to",
    "prerequisites",
    "product_gaps",
    "depends_on_decisions",
    "verified",
    "figures"
  ],
  release: ["changes", "highlight", "image"],
  show_to: null,
  delivery: null,
  checklist: [
    "id",
    "version",
    "order",
    "dismissible",
    "hide_after_days",
    "badge",
    "when_stale",
    "display",
    "items"
  ],
  variants: null,
  portal: null
};
var unknownIlumdField = {
  id: "fm/unknown-ilumd-field",
  defaultSeverity: "warn",
  fixable: false,
  dimension: "metadata",
  context: "repo",
  scope: "doc",
  docs: "Keys under `ilumd:` are ones ilumd reads; anything else is usually a typo.",
  check(doc) {
    const block = fields(doc)?.ilumd;
    if (block === void 0) return [];
    if (!isMapping2(block))
      return one(
        doc,
        "`ilumd:` must hold fields (`help:`, `release:`, `verified:` \u2026), not a single value or a list.",
        fmKeyLine(doc, "ilumd")
      );
    const out = [];
    for (const [key, value] of Object.entries(block)) {
      if (!(key in ILUMD_KEYS)) {
        out.push({
          file: doc.path,
          line: fmKeyLine(doc, key, "ilumd"),
          message: `\`ilumd.${key}\` isn't a field ilumd reads, so it does nothing. Check the spelling: ${Object.keys(ILUMD_KEYS).join(", ")}.`
        });
        continue;
      }
      const allowed = ILUMD_KEYS[key];
      if (!allowed || !isMapping2(value)) continue;
      for (const sub of Object.keys(value))
        if (!allowed.includes(sub))
          out.push({
            file: doc.path,
            line: fmKeyLine(doc, sub, "ilumd"),
            message: `\`ilumd.${key}.${sub}\` isn't a field ilumd reads, so it does nothing. Check the spelling: ${allowed.join(", ")}.`
          });
    }
    return out;
  }
};
var FM_RULES = [
  parseError,
  yamlAlias,
  yamlTag,
  duplicateKey,
  tooLarge,
  titleMissing,
  titleH1Mismatch,
  titleTooLong,
  descriptionMissing,
  descriptionLength,
  descriptionDuplicate,
  docTypeMissing,
  docTypeUnknown,
  ownerMissing,
  lastReviewedInvalid,
  legacyField,
  unknownIlumdField
];

function ccount(value, character) {
  const source = String(value);
  if (typeof character !== "string") {
    throw new TypeError("Expected character");
  }
  let count = 0;
  let index2 = source.indexOf(character);
  while (index2 !== -1) {
    count++;
    index2 = source.indexOf(character, index2 + character.length);
  }
  return count;
}

function ok() {
}

var asciiAlpha = regexCheck(/[A-Za-z]/);
var asciiAlphanumeric = regexCheck(/[\dA-Za-z]/);
var asciiAtext = regexCheck(/[#-'*+\--9=?A-Z^-~]/);
function asciiControl(code3) {
  return (
    code3 !== null && (code3 < 32 || code3 === 127)
  );
}
var asciiDigit = regexCheck(/\d/);
var asciiHexDigit = regexCheck(/[\dA-Fa-f]/);
var asciiPunctuation = regexCheck(/[!-/:-@[-`{-~]/);
function markdownLineEnding(code3) {
  return code3 !== null && code3 < -2;
}
function markdownLineEndingOrSpace(code3) {
  return code3 !== null && (code3 < 0 || code3 === 32);
}
function markdownSpace(code3) {
  return code3 === -2 || code3 === -1 || code3 === 32;
}
var unicodePunctuation = regexCheck(new RegExp("\\p{P}|\\p{S}", "u"));
var unicodeWhitespace = regexCheck(/\s/);
function regexCheck(regex) {
  return check2;
  function check2(code3) {
    return code3 !== null && code3 > -1 && regex.test(String.fromCharCode(code3));
  }
}

function escapeStringRegexp(string3) {
  if (typeof string3 !== "string") {
    throw new TypeError("Expected a string");
  }
  return string3.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}

var convert = (
  (function(test) {
    if (test === null || test === void 0) {
      return ok2;
    }
    if (typeof test === "function") {
      return castFactory(test);
    }
    if (typeof test === "object") {
      return Array.isArray(test) ? anyFactory(test) : (
        propertiesFactory(
          test
        )
      );
    }
    if (typeof test === "string") {
      return typeFactory(test);
    }
    throw new Error("Expected function, string, or object as test");
  })
);
function anyFactory(tests) {
  const checks = [];
  let index2 = -1;
  while (++index2 < tests.length) {
    checks[index2] = convert(tests[index2]);
  }
  return castFactory(any);
  function any(...parameters) {
    let index3 = -1;
    while (++index3 < checks.length) {
      if (checks[index3].apply(this, parameters)) return true;
    }
    return false;
  }
}
function propertiesFactory(check2) {
  const checkAsRecord = (
    check2
  );
  return castFactory(all2);
  function all2(node2) {
    const nodeAsRecord = (
      node2
    );
    let key;
    for (key in check2) {
      if (nodeAsRecord[key] !== checkAsRecord[key]) return false;
    }
    return true;
  }
}
function typeFactory(check2) {
  return castFactory(type);
  function type(node2) {
    return node2 && node2.type === check2;
  }
}
function castFactory(testFunction) {
  return check2;
  function check2(value, index2, parent) {
    return Boolean(
      looksLikeANode(value) && testFunction.call(
        this,
        value,
        typeof index2 === "number" ? index2 : void 0,
        parent || void 0
      )
    );
  }
}
function ok2() {
  return true;
}
function looksLikeANode(value) {
  return value !== null && typeof value === "object" && "type" in value;
}

function color(d) {
  return "\x1B[33m" + d + "\x1B[39m";
}

var empty = [];
var CONTINUE = true;
var EXIT = false;
var SKIP = "skip";
function visitParents(tree, test, visitor, reverse) {
  let check2;
  if (typeof test === "function" && typeof visitor !== "function") {
    reverse = visitor;
    visitor = test;
  } else {
    check2 = test;
  }
  const is2 = convert(check2);
  const step = reverse ? -1 : 1;
  factory(tree, void 0, [])();
  function factory(node2, index2, parents) {
    const value = (
      node2 && typeof node2 === "object" ? node2 : {}
    );
    if (typeof value.type === "string") {
      const name = (
        typeof value.tagName === "string" ? value.tagName : (
          typeof value.name === "string" ? value.name : void 0
        )
      );
      Object.defineProperty(visit2, "name", {
        value: "node (" + color(node2.type + (name ? "<" + name + ">" : "")) + ")"
      });
    }
    return visit2;
    function visit2() {
      let result = empty;
      let subresult;
      let offset;
      let grandparents;
      if (!test || is2(node2, index2, parents[parents.length - 1] || void 0)) {
        result = toResult(visitor(node2, parents));
        if (result[0] === EXIT) {
          return result;
        }
      }
      if ("children" in node2 && node2.children) {
        const nodeAsParent = (
          node2
        );
        if (nodeAsParent.children && result[0] !== SKIP) {
          offset = (reverse ? nodeAsParent.children.length : -1) + step;
          grandparents = parents.concat(nodeAsParent);
          while (offset > -1 && offset < nodeAsParent.children.length) {
            const child = nodeAsParent.children[offset];
            subresult = factory(child, offset, grandparents)();
            if (subresult[0] === EXIT) {
              return subresult;
            }
            offset = typeof subresult[1] === "number" ? subresult[1] : offset + step;
          }
        }
      }
      return result;
    }
  }
}
function toResult(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (typeof value === "number") {
    return [CONTINUE, value];
  }
  return value === null || value === void 0 ? empty : [value];
}

function findAndReplace(tree, list3, options) {
  const settings = options || {};
  const ignored = convert(settings.ignore || []);
  const pairs = toPairs(list3);
  let pairIndex = -1;
  while (++pairIndex < pairs.length) {
    visitParents(tree, "text", visitor);
  }
  function visitor(node2, parents) {
    let index2 = -1;
    let grandparent;
    while (++index2 < parents.length) {
      const parent = parents[index2];
      const siblings = grandparent ? grandparent.children : void 0;
      if (ignored(
        parent,
        siblings ? siblings.indexOf(parent) : void 0,
        grandparent
      )) {
        return;
      }
      grandparent = parent;
    }
    if (grandparent) {
      return handler(node2, parents);
    }
  }
  function handler(node2, parents) {
    const parent = parents[parents.length - 1];
    const find = pairs[pairIndex][0];
    const replace2 = pairs[pairIndex][1];
    let start = 0;
    const siblings = parent.children;
    const index2 = siblings.indexOf(node2);
    let change = false;
    let nodes = [];
    find.lastIndex = 0;
    let match = find.exec(node2.value);
    while (match) {
      const position2 = match.index;
      const matchObject = {
        index: match.index,
        input: match.input,
        stack: [...parents, node2]
      };
      let value = replace2(...match, matchObject);
      if (typeof value === "string") {
        value = value.length > 0 ? { type: "text", value } : void 0;
      }
      if (value === false) {
        find.lastIndex = position2 + 1;
      } else {
        if (start !== position2) {
          nodes.push({
            type: "text",
            value: node2.value.slice(start, position2)
          });
        }
        if (Array.isArray(value)) {
          nodes.push(...value);
        } else if (value) {
          nodes.push(value);
        }
        start = position2 + match[0].length;
        change = true;
      }
      if (!find.global) {
        break;
      }
      match = find.exec(node2.value);
    }
    if (change) {
      if (start < node2.value.length) {
        nodes.push({ type: "text", value: node2.value.slice(start) });
      }
      parent.children.splice(index2, 1, ...nodes);
    } else {
      nodes = [node2];
    }
    return index2 + nodes.length;
  }
}
function toPairs(tupleOrList) {
  const result = [];
  if (!Array.isArray(tupleOrList)) {
    throw new TypeError("Expected find and replace tuple or list of tuples");
  }
  const list3 = !tupleOrList[0] || Array.isArray(tupleOrList[0]) ? tupleOrList : [tupleOrList];
  let index2 = -1;
  while (++index2 < list3.length) {
    const tuple = list3[index2];
    result.push([toExpression(tuple[0]), toFunction(tuple[1])]);
  }
  return result;
}
function toExpression(find) {
  return typeof find === "string" ? new RegExp(escapeStringRegexp(find), "g") : find;
}
function toFunction(replace2) {
  return typeof replace2 === "function" ? replace2 : function() {
    return replace2;
  };
}

var inConstruct = "phrasing";
var notInConstruct = ["autolink", "link", "image", "label"];
function gfmAutolinkLiteralFromMarkdown() {
  return {
    transforms: [transformGfmAutolinkLiterals],
    enter: {
      literalAutolink: enterLiteralAutolink,
      literalAutolinkEmail: enterLiteralAutolinkValue,
      literalAutolinkHttp: enterLiteralAutolinkValue,
      literalAutolinkWww: enterLiteralAutolinkValue
    },
    exit: {
      literalAutolink: exitLiteralAutolink,
      literalAutolinkEmail: exitLiteralAutolinkEmail,
      literalAutolinkHttp: exitLiteralAutolinkHttp,
      literalAutolinkWww: exitLiteralAutolinkWww
    }
  };
}
function gfmAutolinkLiteralToMarkdown() {
  return {
    unsafe: [
      {
        character: "@",
        before: "[+\\-.\\w]",
        after: "[\\-.\\w]",
        inConstruct,
        notInConstruct
      },
      {
        character: ".",
        before: "[Ww]",
        after: "[\\-.\\w]",
        inConstruct,
        notInConstruct
      },
      {
        character: ":",
        before: "[ps]",
        after: "\\/",
        inConstruct,
        notInConstruct
      }
    ]
  };
}
function enterLiteralAutolink(token) {
  this.enter({ type: "link", title: null, url: "", children: [] }, token);
}
function enterLiteralAutolinkValue(token) {
  this.config.enter.autolinkProtocol.call(this, token);
}
function exitLiteralAutolinkHttp(token) {
  this.config.exit.autolinkProtocol.call(this, token);
}
function exitLiteralAutolinkWww(token) {
  this.config.exit.data.call(this, token);
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "link");
  node2.url = "http://" + this.sliceSerialize(token);
}
function exitLiteralAutolinkEmail(token) {
  this.config.exit.autolinkEmail.call(this, token);
}
function exitLiteralAutolink(token) {
  this.exit(token);
}
function transformGfmAutolinkLiterals(tree) {
  findAndReplace(
    tree,
    [
      [/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, findUrl],
      [new RegExp("(?<=^|\\s|\\p{P}|\\p{S})([-.\\w+]+)@([-\\w]+(?:\\.[-\\w]+)+)", "gu"), findEmail]
    ],
    { ignore: ["link", "linkReference"] }
  );
}
function findUrl(_, protocol, domain2, path2, match) {
  let prefix = "";
  if (!previous(match)) {
    return false;
  }
  if (/^w/i.test(protocol)) {
    domain2 = protocol + domain2;
    protocol = "";
    prefix = "http://";
  }
  if (!isCorrectDomain(domain2)) {
    return false;
  }
  const parts = splitUrl(domain2 + path2);
  if (!parts[0]) return false;
  const result = {
    type: "link",
    title: null,
    url: prefix + protocol + parts[0],
    children: [{ type: "text", value: protocol + parts[0] }]
  };
  if (parts[1]) {
    return [result, { type: "text", value: parts[1] }];
  }
  return result;
}
function findEmail(_, atext, label, match) {
  if (
    !previous(match, true) ||
    /[-\d_]$/.test(label)
  ) {
    return false;
  }
  return {
    type: "link",
    title: null,
    url: "mailto:" + atext + "@" + label,
    children: [{ type: "text", value: atext + "@" + label }]
  };
}
function isCorrectDomain(domain2) {
  const parts = domain2.split(".");
  if (parts.length < 2 || parts[parts.length - 1] && (/_/.test(parts[parts.length - 1]) || !/[a-zA-Z\d]/.test(parts[parts.length - 1])) || parts[parts.length - 2] && (/_/.test(parts[parts.length - 2]) || !/[a-zA-Z\d]/.test(parts[parts.length - 2]))) {
    return false;
  }
  return true;
}
function splitUrl(url) {
  const trailExec = /[!"&'),.:;<>?\]}]+$/.exec(url);
  if (!trailExec) {
    return [url, void 0];
  }
  url = url.slice(0, trailExec.index);
  let trail2 = trailExec[0];
  let closingParenIndex = trail2.indexOf(")");
  const openingParens = ccount(url, "(");
  let closingParens = ccount(url, ")");
  while (closingParenIndex !== -1 && openingParens > closingParens) {
    url += trail2.slice(0, closingParenIndex + 1);
    trail2 = trail2.slice(closingParenIndex + 1);
    closingParenIndex = trail2.indexOf(")");
    closingParens++;
  }
  return [url, trail2];
}
function previous(match, email) {
  const code3 = match.input.charCodeAt(match.index - 1);
  return (match.index === 0 || unicodeWhitespace(code3) || unicodePunctuation(code3)) &&
  (!email || code3 !== 47);
}

function normalizeIdentifier(value) {
  return value.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}

footnoteReference.peek = footnoteReferencePeek;
function enterFootnoteCallString() {
  this.buffer();
}
function enterFootnoteCall(token) {
  this.enter({ type: "footnoteReference", identifier: "", label: "" }, token);
}
function enterFootnoteDefinitionLabelString() {
  this.buffer();
}
function enterFootnoteDefinition(token) {
  this.enter(
    { type: "footnoteDefinition", identifier: "", label: "", children: [] },
    token
  );
}
function exitFootnoteCallString(token) {
  const label = this.resume();
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "footnoteReference");
  node2.identifier = normalizeIdentifier(
    this.sliceSerialize(token)
  ).toLowerCase();
  node2.label = label;
}
function exitFootnoteCall(token) {
  this.exit(token);
}
function exitFootnoteDefinitionLabelString(token) {
  const label = this.resume();
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "footnoteDefinition");
  node2.identifier = normalizeIdentifier(
    this.sliceSerialize(token)
  ).toLowerCase();
  node2.label = label;
}
function exitFootnoteDefinition(token) {
  this.exit(token);
}
function footnoteReferencePeek() {
  return "[";
}
function footnoteReference(node2, _, state, info) {
  const tracker = state.createTracker(info);
  let value = tracker.move("[^");
  const exit3 = state.enter("footnoteReference");
  const subexit = state.enter("reference");
  value += tracker.move(
    state.safe(state.associationId(node2), { after: "]", before: value })
  );
  subexit();
  exit3();
  value += tracker.move("]");
  return value;
}
function gfmFootnoteFromMarkdown() {
  return {
    enter: {
      gfmFootnoteCallString: enterFootnoteCallString,
      gfmFootnoteCall: enterFootnoteCall,
      gfmFootnoteDefinitionLabelString: enterFootnoteDefinitionLabelString,
      gfmFootnoteDefinition: enterFootnoteDefinition
    },
    exit: {
      gfmFootnoteCallString: exitFootnoteCallString,
      gfmFootnoteCall: exitFootnoteCall,
      gfmFootnoteDefinitionLabelString: exitFootnoteDefinitionLabelString,
      gfmFootnoteDefinition: exitFootnoteDefinition
    }
  };
}
function gfmFootnoteToMarkdown(options) {
  let firstLineBlank = false;
  if (options && options.firstLineBlank) {
    firstLineBlank = true;
  }
  return {
    handlers: { footnoteDefinition, footnoteReference },
    unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }]
  };
  function footnoteDefinition(node2, _, state, info) {
    const tracker = state.createTracker(info);
    let value = tracker.move("[^");
    const exit3 = state.enter("footnoteDefinition");
    const subexit = state.enter("label");
    value += tracker.move(
      state.safe(state.associationId(node2), { before: value, after: "]" })
    );
    subexit();
    value += tracker.move("]:");
    if (node2.children && node2.children.length > 0) {
      tracker.shift(4);
      value += tracker.move(
        (firstLineBlank ? "\n" : " ") + state.indentLines(
          state.containerFlow(node2, tracker.current()),
          firstLineBlank ? mapAll : mapExceptFirst
        )
      );
    }
    exit3();
    return value;
  }
}
function mapExceptFirst(line, index2, blank) {
  return index2 === 0 ? line : mapAll(line, index2, blank);
}
function mapAll(line, index2, blank) {
  return (blank ? "" : "    ") + line;
}

var constructsWithoutStrikethrough = [
  "autolink",
  "destinationLiteral",
  "destinationRaw",
  "reference",
  "titleQuote",
  "titleApostrophe"
];
handleDelete.peek = peekDelete;
function gfmStrikethroughFromMarkdown() {
  return {
    canContainEols: ["delete"],
    enter: { strikethrough: enterStrikethrough },
    exit: { strikethrough: exitStrikethrough }
  };
}
function gfmStrikethroughToMarkdown() {
  return {
    unsafe: [
      {
        character: "~",
        inConstruct: "phrasing",
        notInConstruct: constructsWithoutStrikethrough
      }
    ],
    handlers: { delete: handleDelete }
  };
}
function enterStrikethrough(token) {
  this.enter({ type: "delete", children: [] }, token);
}
function exitStrikethrough(token) {
  this.exit(token);
}
function handleDelete(node2, _, state, info) {
  const tracker = state.createTracker(info);
  const exit3 = state.enter("strikethrough");
  let value = tracker.move("~~");
  value += state.containerPhrasing(node2, {
    ...tracker.current(),
    before: value,
    after: "~"
  });
  value += tracker.move("~~");
  exit3();
  return value;
}
function peekDelete() {
  return "~";
}

function defaultStringLength(value) {
  return value.length;
}
function markdownTable(table, options) {
  const settings = options || {};
  const align = (settings.align || []).concat();
  const stringLength = settings.stringLength || defaultStringLength;
  const alignments = [];
  const cellMatrix = [];
  const sizeMatrix = [];
  const longestCellByColumn = [];
  let mostCellsPerRow = 0;
  let rowIndex = -1;
  while (++rowIndex < table.length) {
    const row2 = [];
    const sizes2 = [];
    let columnIndex2 = -1;
    if (table[rowIndex].length > mostCellsPerRow) {
      mostCellsPerRow = table[rowIndex].length;
    }
    while (++columnIndex2 < table[rowIndex].length) {
      const cell = serialize(table[rowIndex][columnIndex2]);
      if (settings.alignDelimiters !== false) {
        const size = stringLength(cell);
        sizes2[columnIndex2] = size;
        if (longestCellByColumn[columnIndex2] === void 0 || size > longestCellByColumn[columnIndex2]) {
          longestCellByColumn[columnIndex2] = size;
        }
      }
      row2.push(cell);
    }
    cellMatrix[rowIndex] = row2;
    sizeMatrix[rowIndex] = sizes2;
  }
  let columnIndex = -1;
  if (typeof align === "object" && "length" in align) {
    while (++columnIndex < mostCellsPerRow) {
      alignments[columnIndex] = toAlignment(align[columnIndex]);
    }
  } else {
    const code3 = toAlignment(align);
    while (++columnIndex < mostCellsPerRow) {
      alignments[columnIndex] = code3;
    }
  }
  columnIndex = -1;
  const row = [];
  const sizes = [];
  while (++columnIndex < mostCellsPerRow) {
    const code3 = alignments[columnIndex];
    let before = "";
    let after = "";
    if (code3 === 99) {
      before = ":";
      after = ":";
    } else if (code3 === 108) {
      before = ":";
    } else if (code3 === 114) {
      after = ":";
    }
    let size = settings.alignDelimiters === false ? 1 : Math.max(
      1,
      longestCellByColumn[columnIndex] - before.length - after.length
    );
    const cell = before + "-".repeat(size) + after;
    if (settings.alignDelimiters !== false) {
      size = before.length + size + after.length;
      if (size > longestCellByColumn[columnIndex]) {
        longestCellByColumn[columnIndex] = size;
      }
      sizes[columnIndex] = size;
    }
    row[columnIndex] = cell;
  }
  cellMatrix.splice(1, 0, row);
  sizeMatrix.splice(1, 0, sizes);
  rowIndex = -1;
  const lines = [];
  while (++rowIndex < cellMatrix.length) {
    const row2 = cellMatrix[rowIndex];
    const sizes2 = sizeMatrix[rowIndex];
    columnIndex = -1;
    const line = [];
    while (++columnIndex < mostCellsPerRow) {
      const cell = row2[columnIndex] || "";
      let before = "";
      let after = "";
      if (settings.alignDelimiters !== false) {
        const size = longestCellByColumn[columnIndex] - (sizes2[columnIndex] || 0);
        const code3 = alignments[columnIndex];
        if (code3 === 114) {
          before = " ".repeat(size);
        } else if (code3 === 99) {
          if (size % 2) {
            before = " ".repeat(size / 2 + 0.5);
            after = " ".repeat(size / 2 - 0.5);
          } else {
            before = " ".repeat(size / 2);
            after = before;
          }
        } else {
          after = " ".repeat(size);
        }
      }
      if (settings.delimiterStart !== false && !columnIndex) {
        line.push("|");
      }
      if (settings.padding !== false &&
      !(settings.alignDelimiters === false && cell === "") && (settings.delimiterStart !== false || columnIndex)) {
        line.push(" ");
      }
      if (settings.alignDelimiters !== false) {
        line.push(before);
      }
      line.push(cell);
      if (settings.alignDelimiters !== false) {
        line.push(after);
      }
      if (settings.padding !== false) {
        line.push(" ");
      }
      if (settings.delimiterEnd !== false || columnIndex !== mostCellsPerRow - 1) {
        line.push("|");
      }
    }
    lines.push(
      settings.delimiterEnd === false ? line.join("").replace(/ +$/, "") : line.join("")
    );
  }
  return lines.join("\n");
}
function serialize(value) {
  return value === null || value === void 0 ? "" : String(value);
}
function toAlignment(value) {
  const code3 = typeof value === "string" ? value.codePointAt(0) : 0;
  return code3 === 67 || code3 === 99 ? 99 : code3 === 76 || code3 === 108 ? 108 : code3 === 82 || code3 === 114 ? 114 : 0;
}

function blockquote(node2, _, state, info) {
  const exit3 = state.enter("blockquote");
  const tracker = state.createTracker(info);
  tracker.move("> ");
  tracker.shift(2);
  const value = state.indentLines(
    state.containerFlow(node2, tracker.current()),
    map
  );
  exit3();
  return value;
}
function map(line, _, blank) {
  return ">" + (blank ? "" : " ") + line;
}

function patternInScope(stack, pattern) {
  return listInScope(stack, pattern.inConstruct, true) && !listInScope(stack, pattern.notInConstruct, false);
}
function listInScope(stack, list3, none) {
  if (typeof list3 === "string") {
    list3 = [list3];
  }
  if (!list3 || list3.length === 0) {
    return none;
  }
  let index2 = -1;
  while (++index2 < list3.length) {
    if (stack.includes(list3[index2])) {
      return true;
    }
  }
  return false;
}

function hardBreak(_, _1, state, info) {
  let index2 = -1;
  while (++index2 < state.unsafe.length) {
    if (state.unsafe[index2].character === "\n" && patternInScope(state.stack, state.unsafe[index2])) {
      return /[ \t]/.test(info.before) ? "" : " ";
    }
  }
  return "\\\n";
}

function longestStreak(value, substring) {
  const source = String(value);
  let index2 = source.indexOf(substring);
  let expected = index2;
  let count = 0;
  let max = 0;
  if (typeof substring !== "string") {
    throw new TypeError("Expected substring");
  }
  while (index2 !== -1) {
    if (index2 === expected) {
      if (++count > max) {
        max = count;
      }
    } else {
      count = 1;
    }
    expected = index2 + substring.length;
    index2 = source.indexOf(substring, expected);
  }
  return max;
}

function formatCodeAsIndented(node2, state) {
  return Boolean(
    state.options.fences === false && node2.value &&
    !node2.lang &&
    /[^ \r\n]/.test(node2.value) &&
    !/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(node2.value)
  );
}

function checkFence(state) {
  const marker = state.options.fence || "`";
  if (marker !== "`" && marker !== "~") {
    throw new Error(
      "Cannot serialize code with `" + marker + "` for `options.fence`, expected `` ` `` or `~`"
    );
  }
  return marker;
}

function code(node2, _, state, info) {
  const marker = checkFence(state);
  const raw = node2.value || "";
  const suffix = marker === "`" ? "GraveAccent" : "Tilde";
  if (formatCodeAsIndented(node2, state)) {
    const exit4 = state.enter("codeIndented");
    const value2 = state.indentLines(raw, map2);
    exit4();
    return value2;
  }
  const tracker = state.createTracker(info);
  const sequence = marker.repeat(Math.max(longestStreak(raw, marker) + 1, 3));
  const exit3 = state.enter("codeFenced");
  let value = tracker.move(sequence);
  if (node2.lang) {
    const subexit = state.enter(`codeFencedLang${suffix}`);
    value += tracker.move(
      state.safe(node2.lang, {
        before: value,
        after: " ",
        encode: ["`"],
        ...tracker.current()
      })
    );
    subexit();
  }
  if (node2.lang && node2.meta) {
    const subexit = state.enter(`codeFencedMeta${suffix}`);
    value += tracker.move(" ");
    value += tracker.move(
      state.safe(node2.meta, {
        before: value,
        after: "\n",
        encode: ["`"],
        ...tracker.current()
      })
    );
    subexit();
  }
  value += tracker.move("\n");
  if (raw) {
    value += tracker.move(raw + "\n");
  }
  value += tracker.move(sequence);
  exit3();
  return value;
}
function map2(line, _, blank) {
  return (blank ? "" : "    ") + line;
}

function checkQuote(state) {
  const marker = state.options.quote || '"';
  if (marker !== '"' && marker !== "'") {
    throw new Error(
      "Cannot serialize title with `" + marker + "` for `options.quote`, expected `\"`, or `'`"
    );
  }
  return marker;
}

function definition(node2, _, state, info) {
  const quote = checkQuote(state);
  const suffix = quote === '"' ? "Quote" : "Apostrophe";
  const exit3 = state.enter("definition");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("[");
  value += tracker.move(
    state.safe(state.associationId(node2), {
      before: value,
      after: "]",
      ...tracker.current()
    })
  );
  value += tracker.move("]: ");
  subexit();
  if (
    !node2.url ||
    /[\0- \u007F]/.test(node2.url)
  ) {
    subexit = state.enter("destinationLiteral");
    value += tracker.move("<");
    value += tracker.move(
      state.safe(node2.url, { before: value, after: ">", ...tracker.current() })
    );
    value += tracker.move(">");
  } else {
    subexit = state.enter("destinationRaw");
    value += tracker.move(
      state.safe(node2.url, {
        before: value,
        after: node2.title ? " " : "\n",
        ...tracker.current()
      })
    );
  }
  subexit();
  if (node2.title) {
    subexit = state.enter(`title${suffix}`);
    value += tracker.move(" " + quote);
    value += tracker.move(
      state.safe(node2.title, {
        before: value,
        after: quote,
        ...tracker.current()
      })
    );
    value += tracker.move(quote);
    subexit();
  }
  exit3();
  return value;
}

function checkEmphasis(state) {
  const marker = state.options.emphasis || "*";
  if (marker !== "*" && marker !== "_") {
    throw new Error(
      "Cannot serialize emphasis with `" + marker + "` for `options.emphasis`, expected `*`, or `_`"
    );
  }
  return marker;
}

function encodeCharacterReference(code3) {
  return "&#x" + code3.toString(16).toUpperCase() + ";";
}

function classifyCharacter(code3) {
  if (code3 === null || markdownLineEndingOrSpace(code3) || unicodeWhitespace(code3)) {
    return 1;
  }
  if (unicodePunctuation(code3)) {
    return 2;
  }
}

function encodeInfo(outside, inside, marker) {
  const outsideKind = classifyCharacter(outside);
  const insideKind = classifyCharacter(inside);
  if (outsideKind === void 0) {
    return insideKind === void 0 ? (
      marker === "_" ? { inside: true, outside: true } : { inside: false, outside: false }
    ) : insideKind === 1 ? (
      { inside: true, outside: true }
    ) : (
      { inside: false, outside: true }
    );
  }
  if (outsideKind === 1) {
    return insideKind === void 0 ? (
      { inside: false, outside: false }
    ) : insideKind === 1 ? (
      { inside: true, outside: true }
    ) : (
      { inside: false, outside: false }
    );
  }
  return insideKind === void 0 ? (
    { inside: false, outside: false }
  ) : insideKind === 1 ? (
    { inside: true, outside: false }
  ) : (
    { inside: false, outside: false }
  );
}

emphasis.peek = emphasisPeek;
function emphasis(node2, _, state, info) {
  const marker = checkEmphasis(state);
  const exit3 = state.enter("emphasis");
  const tracker = state.createTracker(info);
  const before = tracker.move(marker);
  let between = tracker.move(
    state.containerPhrasing(node2, {
      after: marker,
      before,
      ...tracker.current()
    })
  );
  const betweenHead = between.charCodeAt(0);
  const open = encodeInfo(
    info.before.charCodeAt(info.before.length - 1),
    betweenHead,
    marker
  );
  if (open.inside) {
    between = encodeCharacterReference(betweenHead) + between.slice(1);
  }
  const betweenTail = between.charCodeAt(between.length - 1);
  const close = encodeInfo(info.after.charCodeAt(0), betweenTail, marker);
  if (close.inside) {
    between = between.slice(0, -1) + encodeCharacterReference(betweenTail);
  }
  const after = tracker.move(marker);
  exit3();
  state.attentionEncodeSurroundingInfo = {
    after: close.outside,
    before: open.outside
  };
  return before + between + after;
}
function emphasisPeek(_, _1, state) {
  return state.options.emphasis || "*";
}

function visit(tree, testOrVisitor, visitorOrReverse, maybeReverse) {
  let reverse;
  let test;
  let visitor;
  if (typeof testOrVisitor === "function" && typeof visitorOrReverse !== "function") {
    test = void 0;
    visitor = testOrVisitor;
    reverse = visitorOrReverse;
  } else {
    test = testOrVisitor;
    visitor = visitorOrReverse;
    reverse = maybeReverse;
  }
  visitParents(tree, test, overload, reverse);
  function overload(node2, parents) {
    const parent = parents[parents.length - 1];
    const index2 = parent ? parent.children.indexOf(node2) : void 0;
    return visitor(node2, index2, parent);
  }
}

var emptyOptions = {};
function toString(value, options) {
  const settings = options || emptyOptions;
  const includeImageAlt = typeof settings.includeImageAlt === "boolean" ? settings.includeImageAlt : true;
  const includeHtml = typeof settings.includeHtml === "boolean" ? settings.includeHtml : true;
  return one2(value, includeImageAlt, includeHtml);
}
function one2(value, includeImageAlt, includeHtml) {
  if (node(value)) {
    if ("value" in value) {
      return value.type === "html" && !includeHtml ? "" : value.value;
    }
    if (includeImageAlt && "alt" in value && value.alt) {
      return value.alt;
    }
    if ("children" in value) {
      return all(value.children, includeImageAlt, includeHtml);
    }
  }
  if (Array.isArray(value)) {
    return all(value, includeImageAlt, includeHtml);
  }
  return "";
}
function all(values, includeImageAlt, includeHtml) {
  const result = [];
  let index2 = -1;
  while (++index2 < values.length) {
    result[index2] = one2(values[index2], includeImageAlt, includeHtml);
  }
  return result.join("");
}
function node(value) {
  return Boolean(value && typeof value === "object");
}

function formatHeadingAsSetext(node2, state) {
  let literalWithBreak = false;
  visit(node2, function(node3) {
    if ("value" in node3 && /\r?\n|\r/.test(node3.value) || node3.type === "break") {
      literalWithBreak = true;
      return EXIT;
    }
  });
  return Boolean(
    (!node2.depth || node2.depth < 3) && toString(node2) && (state.options.setext || literalWithBreak)
  );
}

function heading(node2, _, state, info) {
  const rank = Math.max(Math.min(6, node2.depth || 1), 1);
  const tracker = state.createTracker(info);
  if (formatHeadingAsSetext(node2, state)) {
    const exit4 = state.enter("headingSetext");
    const subexit2 = state.enter("phrasing");
    const value2 = state.containerPhrasing(node2, {
      ...tracker.current(),
      before: "\n",
      after: "\n"
    });
    subexit2();
    exit4();
    return value2 + "\n" + (rank === 1 ? "=" : "-").repeat(
      value2.length -
      (Math.max(value2.lastIndexOf("\r"), value2.lastIndexOf("\n")) + 1)
    );
  }
  const sequence = "#".repeat(rank);
  const exit3 = state.enter("headingAtx");
  const subexit = state.enter("phrasing");
  tracker.move(sequence + " ");
  let value = state.containerPhrasing(node2, {
    before: "# ",
    after: "\n",
    ...tracker.current()
  });
  if (/^[\t ]/.test(value)) {
    value = encodeCharacterReference(value.charCodeAt(0)) + value.slice(1);
  }
  value = value ? sequence + " " + value : sequence;
  if (state.options.closeAtx) {
    value += " " + sequence;
  }
  subexit();
  exit3();
  return value;
}

html.peek = htmlPeek;
function html(node2) {
  return node2.value || "";
}
function htmlPeek() {
  return "<";
}

image.peek = imagePeek;
function image(node2, _, state, info) {
  const quote = checkQuote(state);
  const suffix = quote === '"' ? "Quote" : "Apostrophe";
  const exit3 = state.enter("image");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("![");
  value += tracker.move(
    state.safe(node2.alt, { before: value, after: "]", ...tracker.current() })
  );
  value += tracker.move("](");
  subexit();
  if (
    !node2.url && node2.title ||
    /[\0- \u007F]/.test(node2.url)
  ) {
    subexit = state.enter("destinationLiteral");
    value += tracker.move("<");
    value += tracker.move(
      state.safe(node2.url, { before: value, after: ">", ...tracker.current() })
    );
    value += tracker.move(">");
  } else {
    subexit = state.enter("destinationRaw");
    value += tracker.move(
      state.safe(node2.url, {
        before: value,
        after: node2.title ? " " : ")",
        ...tracker.current()
      })
    );
  }
  subexit();
  if (node2.title) {
    subexit = state.enter(`title${suffix}`);
    value += tracker.move(" " + quote);
    value += tracker.move(
      state.safe(node2.title, {
        before: value,
        after: quote,
        ...tracker.current()
      })
    );
    value += tracker.move(quote);
    subexit();
  }
  value += tracker.move(")");
  exit3();
  return value;
}
function imagePeek() {
  return "!";
}

imageReference.peek = imageReferencePeek;
function imageReference(node2, _, state, info) {
  const type = node2.referenceType;
  const exit3 = state.enter("imageReference");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("![");
  const alt = state.safe(node2.alt, {
    before: value,
    after: "]",
    ...tracker.current()
  });
  value += tracker.move(alt + "][");
  subexit();
  const stack = state.stack;
  state.stack = [];
  subexit = state.enter("reference");
  const reference = state.safe(state.associationId(node2), {
    before: value,
    after: "]",
    ...tracker.current()
  });
  subexit();
  state.stack = stack;
  exit3();
  if (type === "full" || !alt || alt !== reference) {
    value += tracker.move(reference + "]");
  } else if (type === "shortcut") {
    value = value.slice(0, -1);
  } else {
    value += tracker.move("]");
  }
  return value;
}
function imageReferencePeek() {
  return "!";
}

inlineCode.peek = inlineCodePeek;
function inlineCode(node2, _, state) {
  let value = node2.value || "";
  let sequence = "`";
  let index2 = -1;
  while (new RegExp("(^|[^`])" + sequence + "([^`]|$)").test(value)) {
    sequence += "`";
  }
  if (/[^ \r\n]/.test(value) && (/^[ \r\n]/.test(value) && /[ \r\n]$/.test(value) || /^`|`$/.test(value))) {
    value = " " + value + " ";
  }
  while (++index2 < state.unsafe.length) {
    const pattern = state.unsafe[index2];
    const expression = state.compilePattern(pattern);
    let match;
    if (!pattern.atBreak) continue;
    while (match = expression.exec(value)) {
      let position2 = match.index;
      if (value.charCodeAt(position2) === 10 && value.charCodeAt(position2 - 1) === 13) {
        position2--;
      }
      value = value.slice(0, position2) + " " + value.slice(match.index + 1);
    }
  }
  return sequence + value + sequence;
}
function inlineCodePeek() {
  return "`";
}

function formatLinkAsAutolink(node2, state) {
  const raw = toString(node2);
  return Boolean(
    !state.options.resourceLink &&
    node2.url &&
    !node2.title &&
    node2.children && node2.children.length === 1 && node2.children[0].type === "text" &&
    (raw === node2.url || "mailto:" + raw === node2.url) &&
    /^[a-z][a-z+.-]+:/i.test(node2.url) &&
    !/[\0- <>\u007F]/.test(node2.url)
  );
}

link.peek = linkPeek;
function link(node2, _, state, info) {
  const quote = checkQuote(state);
  const suffix = quote === '"' ? "Quote" : "Apostrophe";
  const tracker = state.createTracker(info);
  let exit3;
  let subexit;
  if (formatLinkAsAutolink(node2, state)) {
    const stack = state.stack;
    state.stack = [];
    exit3 = state.enter("autolink");
    let value2 = tracker.move("<");
    value2 += tracker.move(
      state.containerPhrasing(node2, {
        before: value2,
        after: ">",
        ...tracker.current()
      })
    );
    value2 += tracker.move(">");
    exit3();
    state.stack = stack;
    return value2;
  }
  exit3 = state.enter("link");
  subexit = state.enter("label");
  let value = tracker.move("[");
  value += tracker.move(
    state.containerPhrasing(node2, {
      before: value,
      after: "](",
      ...tracker.current()
    })
  );
  value += tracker.move("](");
  subexit();
  if (
    !node2.url && node2.title ||
    /[\0- \u007F]/.test(node2.url)
  ) {
    subexit = state.enter("destinationLiteral");
    value += tracker.move("<");
    value += tracker.move(
      state.safe(node2.url, { before: value, after: ">", ...tracker.current() })
    );
    value += tracker.move(">");
  } else {
    subexit = state.enter("destinationRaw");
    value += tracker.move(
      state.safe(node2.url, {
        before: value,
        after: node2.title ? " " : ")",
        ...tracker.current()
      })
    );
  }
  subexit();
  if (node2.title) {
    subexit = state.enter(`title${suffix}`);
    value += tracker.move(" " + quote);
    value += tracker.move(
      state.safe(node2.title, {
        before: value,
        after: quote,
        ...tracker.current()
      })
    );
    value += tracker.move(quote);
    subexit();
  }
  value += tracker.move(")");
  exit3();
  return value;
}
function linkPeek(node2, _, state) {
  return formatLinkAsAutolink(node2, state) ? "<" : "[";
}

linkReference.peek = linkReferencePeek;
function linkReference(node2, _, state, info) {
  const type = node2.referenceType;
  const exit3 = state.enter("linkReference");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("[");
  const text6 = state.containerPhrasing(node2, {
    before: value,
    after: "]",
    ...tracker.current()
  });
  value += tracker.move(text6 + "][");
  subexit();
  const stack = state.stack;
  state.stack = [];
  subexit = state.enter("reference");
  const reference = state.safe(state.associationId(node2), {
    before: value,
    after: "]",
    ...tracker.current()
  });
  subexit();
  state.stack = stack;
  exit3();
  if (type === "full" || !text6 || text6 !== reference) {
    value += tracker.move(reference + "]");
  } else if (type === "shortcut") {
    value = value.slice(0, -1);
  } else {
    value += tracker.move("]");
  }
  return value;
}
function linkReferencePeek() {
  return "[";
}

function checkBullet(state) {
  const marker = state.options.bullet || "*";
  if (marker !== "*" && marker !== "+" && marker !== "-") {
    throw new Error(
      "Cannot serialize items with `" + marker + "` for `options.bullet`, expected `*`, `+`, or `-`"
    );
  }
  return marker;
}

function checkBulletOther(state) {
  const bullet = checkBullet(state);
  const bulletOther = state.options.bulletOther;
  if (!bulletOther) {
    return bullet === "*" ? "-" : "*";
  }
  if (bulletOther !== "*" && bulletOther !== "+" && bulletOther !== "-") {
    throw new Error(
      "Cannot serialize items with `" + bulletOther + "` for `options.bulletOther`, expected `*`, `+`, or `-`"
    );
  }
  if (bulletOther === bullet) {
    throw new Error(
      "Expected `bullet` (`" + bullet + "`) and `bulletOther` (`" + bulletOther + "`) to be different"
    );
  }
  return bulletOther;
}

function checkBulletOrdered(state) {
  const marker = state.options.bulletOrdered || ".";
  if (marker !== "." && marker !== ")") {
    throw new Error(
      "Cannot serialize items with `" + marker + "` for `options.bulletOrdered`, expected `.` or `)`"
    );
  }
  return marker;
}

function checkRule(state) {
  const marker = state.options.rule || "*";
  if (marker !== "*" && marker !== "-" && marker !== "_") {
    throw new Error(
      "Cannot serialize rules with `" + marker + "` for `options.rule`, expected `*`, `-`, or `_`"
    );
  }
  return marker;
}

function list(node2, parent, state, info) {
  const exit3 = state.enter("list");
  const bulletCurrent = state.bulletCurrent;
  let bullet = node2.ordered ? checkBulletOrdered(state) : checkBullet(state);
  const bulletOther = node2.ordered ? bullet === "." ? ")" : "." : checkBulletOther(state);
  let useDifferentMarker = parent && state.bulletLastUsed ? bullet === state.bulletLastUsed : false;
  if (!node2.ordered) {
    const firstListItem = node2.children ? node2.children[0] : void 0;
    if (
      (bullet === "*" || bullet === "-") &&
      firstListItem && (!firstListItem.children || !firstListItem.children[0]) &&
      state.stack[state.stack.length - 1] === "list" && state.stack[state.stack.length - 2] === "listItem" && state.stack[state.stack.length - 3] === "list" && state.stack[state.stack.length - 4] === "listItem" &&
      state.indexStack[state.indexStack.length - 1] === 0 && state.indexStack[state.indexStack.length - 2] === 0 && state.indexStack[state.indexStack.length - 3] === 0
    ) {
      useDifferentMarker = true;
    }
    if (checkRule(state) === bullet && firstListItem) {
      let index2 = -1;
      while (++index2 < node2.children.length) {
        const item = node2.children[index2];
        if (item && item.type === "listItem" && item.children && item.children[0] && item.children[0].type === "thematicBreak") {
          useDifferentMarker = true;
          break;
        }
      }
    }
  }
  if (useDifferentMarker) {
    bullet = bulletOther;
  }
  state.bulletCurrent = bullet;
  const value = state.containerFlow(node2, info);
  state.bulletLastUsed = bullet;
  state.bulletCurrent = bulletCurrent;
  exit3();
  return value;
}

function checkListItemIndent(state) {
  const style = state.options.listItemIndent || "one";
  if (style !== "tab" && style !== "one" && style !== "mixed") {
    throw new Error(
      "Cannot serialize items with `" + style + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`"
    );
  }
  return style;
}

function listItem(node2, parent, state, info) {
  const listItemIndent = checkListItemIndent(state);
  let bullet = state.bulletCurrent || checkBullet(state);
  if (parent && parent.type === "list" && parent.ordered) {
    bullet = (typeof parent.start === "number" && parent.start > -1 ? parent.start : 1) + (state.options.incrementListMarker === false ? 0 : parent.children.indexOf(node2)) + bullet;
  }
  let size = bullet.length + 1;
  if (listItemIndent === "tab" || listItemIndent === "mixed" && (parent && parent.type === "list" && parent.spread || node2.spread)) {
    size = Math.ceil(size / 4) * 4;
  }
  const tracker = state.createTracker(info);
  tracker.move(bullet + " ".repeat(size - bullet.length));
  tracker.shift(size);
  const exit3 = state.enter("listItem");
  const value = state.indentLines(
    state.containerFlow(node2, tracker.current()),
    map3
  );
  exit3();
  return value;
  function map3(line, index2, blank) {
    if (index2) {
      return (blank ? "" : " ".repeat(size)) + line;
    }
    return (blank ? bullet : bullet + " ".repeat(size - bullet.length)) + line;
  }
}

function paragraph(node2, _, state, info) {
  const exit3 = state.enter("paragraph");
  const subexit = state.enter("phrasing");
  const value = state.containerPhrasing(node2, info);
  subexit();
  exit3();
  return value;
}

var phrasing = (
  convert([
    "break",
    "delete",
    "emphasis",
    "footnote",
    "footnoteReference",
    "image",
    "imageReference",
    "inlineCode",
    "inlineMath",
    "link",
    "linkReference",
    "mdxJsxTextElement",
    "mdxTextExpression",
    "strong",
    "text",
    "textDirective"
  ])
);

function root(node2, _, state, info) {
  const hasPhrasing = node2.children.some(function(d) {
    return phrasing(d);
  });
  const container = hasPhrasing ? state.containerPhrasing : state.containerFlow;
  return container.call(state, node2, info);
}

function checkStrong(state) {
  const marker = state.options.strong || "*";
  if (marker !== "*" && marker !== "_") {
    throw new Error(
      "Cannot serialize strong with `" + marker + "` for `options.strong`, expected `*`, or `_`"
    );
  }
  return marker;
}

strong.peek = strongPeek;
function strong(node2, _, state, info) {
  const marker = checkStrong(state);
  const exit3 = state.enter("strong");
  const tracker = state.createTracker(info);
  const before = tracker.move(marker + marker);
  let between = tracker.move(
    state.containerPhrasing(node2, {
      after: marker,
      before,
      ...tracker.current()
    })
  );
  const betweenHead = between.charCodeAt(0);
  const open = encodeInfo(
    info.before.charCodeAt(info.before.length - 1),
    betweenHead,
    marker
  );
  if (open.inside) {
    between = encodeCharacterReference(betweenHead) + between.slice(1);
  }
  const betweenTail = between.charCodeAt(between.length - 1);
  const close = encodeInfo(info.after.charCodeAt(0), betweenTail, marker);
  if (close.inside) {
    between = between.slice(0, -1) + encodeCharacterReference(betweenTail);
  }
  const after = tracker.move(marker + marker);
  exit3();
  state.attentionEncodeSurroundingInfo = {
    after: close.outside,
    before: open.outside
  };
  return before + between + after;
}
function strongPeek(_, _1, state) {
  return state.options.strong || "*";
}

function text2(node2, _, state, info) {
  return state.safe(node2.value, info);
}

function checkRuleRepetition(state) {
  const repetition = state.options.ruleRepetition || 3;
  if (repetition < 3) {
    throw new Error(
      "Cannot serialize rules with repetition `" + repetition + "` for `options.ruleRepetition`, expected `3` or more"
    );
  }
  return repetition;
}

function thematicBreak(_, _1, state) {
  const value = (checkRule(state) + (state.options.ruleSpaces ? " " : "")).repeat(checkRuleRepetition(state));
  return state.options.ruleSpaces ? value.slice(0, -1) : value;
}

var handle = {
  blockquote,
  break: hardBreak,
  code,
  definition,
  emphasis,
  hardBreak,
  heading,
  html,
  image,
  imageReference,
  inlineCode,
  link,
  linkReference,
  list,
  listItem,
  paragraph,
  root,
  strong,
  text: text2,
  thematicBreak
};

var characterEntities = {
  AElig: "\xC6",
  AMP: "&",
  Aacute: "\xC1",
  Abreve: "\u0102",
  Acirc: "\xC2",
  Acy: "\u0410",
  Afr: "\u{1D504}",
  Agrave: "\xC0",
  Alpha: "\u0391",
  Amacr: "\u0100",
  And: "\u2A53",
  Aogon: "\u0104",
  Aopf: "\u{1D538}",
  ApplyFunction: "\u2061",
  Aring: "\xC5",
  Ascr: "\u{1D49C}",
  Assign: "\u2254",
  Atilde: "\xC3",
  Auml: "\xC4",
  Backslash: "\u2216",
  Barv: "\u2AE7",
  Barwed: "\u2306",
  Bcy: "\u0411",
  Because: "\u2235",
  Bernoullis: "\u212C",
  Beta: "\u0392",
  Bfr: "\u{1D505}",
  Bopf: "\u{1D539}",
  Breve: "\u02D8",
  Bscr: "\u212C",
  Bumpeq: "\u224E",
  CHcy: "\u0427",
  COPY: "\xA9",
  Cacute: "\u0106",
  Cap: "\u22D2",
  CapitalDifferentialD: "\u2145",
  Cayleys: "\u212D",
  Ccaron: "\u010C",
  Ccedil: "\xC7",
  Ccirc: "\u0108",
  Cconint: "\u2230",
  Cdot: "\u010A",
  Cedilla: "\xB8",
  CenterDot: "\xB7",
  Cfr: "\u212D",
  Chi: "\u03A7",
  CircleDot: "\u2299",
  CircleMinus: "\u2296",
  CirclePlus: "\u2295",
  CircleTimes: "\u2297",
  ClockwiseContourIntegral: "\u2232",
  CloseCurlyDoubleQuote: "\u201D",
  CloseCurlyQuote: "\u2019",
  Colon: "\u2237",
  Colone: "\u2A74",
  Congruent: "\u2261",
  Conint: "\u222F",
  ContourIntegral: "\u222E",
  Copf: "\u2102",
  Coproduct: "\u2210",
  CounterClockwiseContourIntegral: "\u2233",
  Cross: "\u2A2F",
  Cscr: "\u{1D49E}",
  Cup: "\u22D3",
  CupCap: "\u224D",
  DD: "\u2145",
  DDotrahd: "\u2911",
  DJcy: "\u0402",
  DScy: "\u0405",
  DZcy: "\u040F",
  Dagger: "\u2021",
  Darr: "\u21A1",
  Dashv: "\u2AE4",
  Dcaron: "\u010E",
  Dcy: "\u0414",
  Del: "\u2207",
  Delta: "\u0394",
  Dfr: "\u{1D507}",
  DiacriticalAcute: "\xB4",
  DiacriticalDot: "\u02D9",
  DiacriticalDoubleAcute: "\u02DD",
  DiacriticalGrave: "`",
  DiacriticalTilde: "\u02DC",
  Diamond: "\u22C4",
  DifferentialD: "\u2146",
  Dopf: "\u{1D53B}",
  Dot: "\xA8",
  DotDot: "\u20DC",
  DotEqual: "\u2250",
  DoubleContourIntegral: "\u222F",
  DoubleDot: "\xA8",
  DoubleDownArrow: "\u21D3",
  DoubleLeftArrow: "\u21D0",
  DoubleLeftRightArrow: "\u21D4",
  DoubleLeftTee: "\u2AE4",
  DoubleLongLeftArrow: "\u27F8",
  DoubleLongLeftRightArrow: "\u27FA",
  DoubleLongRightArrow: "\u27F9",
  DoubleRightArrow: "\u21D2",
  DoubleRightTee: "\u22A8",
  DoubleUpArrow: "\u21D1",
  DoubleUpDownArrow: "\u21D5",
  DoubleVerticalBar: "\u2225",
  DownArrow: "\u2193",
  DownArrowBar: "\u2913",
  DownArrowUpArrow: "\u21F5",
  DownBreve: "\u0311",
  DownLeftRightVector: "\u2950",
  DownLeftTeeVector: "\u295E",
  DownLeftVector: "\u21BD",
  DownLeftVectorBar: "\u2956",
  DownRightTeeVector: "\u295F",
  DownRightVector: "\u21C1",
  DownRightVectorBar: "\u2957",
  DownTee: "\u22A4",
  DownTeeArrow: "\u21A7",
  Downarrow: "\u21D3",
  Dscr: "\u{1D49F}",
  Dstrok: "\u0110",
  ENG: "\u014A",
  ETH: "\xD0",
  Eacute: "\xC9",
  Ecaron: "\u011A",
  Ecirc: "\xCA",
  Ecy: "\u042D",
  Edot: "\u0116",
  Efr: "\u{1D508}",
  Egrave: "\xC8",
  Element: "\u2208",
  Emacr: "\u0112",
  EmptySmallSquare: "\u25FB",
  EmptyVerySmallSquare: "\u25AB",
  Eogon: "\u0118",
  Eopf: "\u{1D53C}",
  Epsilon: "\u0395",
  Equal: "\u2A75",
  EqualTilde: "\u2242",
  Equilibrium: "\u21CC",
  Escr: "\u2130",
  Esim: "\u2A73",
  Eta: "\u0397",
  Euml: "\xCB",
  Exists: "\u2203",
  ExponentialE: "\u2147",
  Fcy: "\u0424",
  Ffr: "\u{1D509}",
  FilledSmallSquare: "\u25FC",
  FilledVerySmallSquare: "\u25AA",
  Fopf: "\u{1D53D}",
  ForAll: "\u2200",
  Fouriertrf: "\u2131",
  Fscr: "\u2131",
  GJcy: "\u0403",
  GT: ">",
  Gamma: "\u0393",
  Gammad: "\u03DC",
  Gbreve: "\u011E",
  Gcedil: "\u0122",
  Gcirc: "\u011C",
  Gcy: "\u0413",
  Gdot: "\u0120",
  Gfr: "\u{1D50A}",
  Gg: "\u22D9",
  Gopf: "\u{1D53E}",
  GreaterEqual: "\u2265",
  GreaterEqualLess: "\u22DB",
  GreaterFullEqual: "\u2267",
  GreaterGreater: "\u2AA2",
  GreaterLess: "\u2277",
  GreaterSlantEqual: "\u2A7E",
  GreaterTilde: "\u2273",
  Gscr: "\u{1D4A2}",
  Gt: "\u226B",
  HARDcy: "\u042A",
  Hacek: "\u02C7",
  Hat: "^",
  Hcirc: "\u0124",
  Hfr: "\u210C",
  HilbertSpace: "\u210B",
  Hopf: "\u210D",
  HorizontalLine: "\u2500",
  Hscr: "\u210B",
  Hstrok: "\u0126",
  HumpDownHump: "\u224E",
  HumpEqual: "\u224F",
  IEcy: "\u0415",
  IJlig: "\u0132",
  IOcy: "\u0401",
  Iacute: "\xCD",
  Icirc: "\xCE",
  Icy: "\u0418",
  Idot: "\u0130",
  Ifr: "\u2111",
  Igrave: "\xCC",
  Im: "\u2111",
  Imacr: "\u012A",
  ImaginaryI: "\u2148",
  Implies: "\u21D2",
  Int: "\u222C",
  Integral: "\u222B",
  Intersection: "\u22C2",
  InvisibleComma: "\u2063",
  InvisibleTimes: "\u2062",
  Iogon: "\u012E",
  Iopf: "\u{1D540}",
  Iota: "\u0399",
  Iscr: "\u2110",
  Itilde: "\u0128",
  Iukcy: "\u0406",
  Iuml: "\xCF",
  Jcirc: "\u0134",
  Jcy: "\u0419",
  Jfr: "\u{1D50D}",
  Jopf: "\u{1D541}",
  Jscr: "\u{1D4A5}",
  Jsercy: "\u0408",
  Jukcy: "\u0404",
  KHcy: "\u0425",
  KJcy: "\u040C",
  Kappa: "\u039A",
  Kcedil: "\u0136",
  Kcy: "\u041A",
  Kfr: "\u{1D50E}",
  Kopf: "\u{1D542}",
  Kscr: "\u{1D4A6}",
  LJcy: "\u0409",
  LT: "<",
  Lacute: "\u0139",
  Lambda: "\u039B",
  Lang: "\u27EA",
  Laplacetrf: "\u2112",
  Larr: "\u219E",
  Lcaron: "\u013D",
  Lcedil: "\u013B",
  Lcy: "\u041B",
  LeftAngleBracket: "\u27E8",
  LeftArrow: "\u2190",
  LeftArrowBar: "\u21E4",
  LeftArrowRightArrow: "\u21C6",
  LeftCeiling: "\u2308",
  LeftDoubleBracket: "\u27E6",
  LeftDownTeeVector: "\u2961",
  LeftDownVector: "\u21C3",
  LeftDownVectorBar: "\u2959",
  LeftFloor: "\u230A",
  LeftRightArrow: "\u2194",
  LeftRightVector: "\u294E",
  LeftTee: "\u22A3",
  LeftTeeArrow: "\u21A4",
  LeftTeeVector: "\u295A",
  LeftTriangle: "\u22B2",
  LeftTriangleBar: "\u29CF",
  LeftTriangleEqual: "\u22B4",
  LeftUpDownVector: "\u2951",
  LeftUpTeeVector: "\u2960",
  LeftUpVector: "\u21BF",
  LeftUpVectorBar: "\u2958",
  LeftVector: "\u21BC",
  LeftVectorBar: "\u2952",
  Leftarrow: "\u21D0",
  Leftrightarrow: "\u21D4",
  LessEqualGreater: "\u22DA",
  LessFullEqual: "\u2266",
  LessGreater: "\u2276",
  LessLess: "\u2AA1",
  LessSlantEqual: "\u2A7D",
  LessTilde: "\u2272",
  Lfr: "\u{1D50F}",
  Ll: "\u22D8",
  Lleftarrow: "\u21DA",
  Lmidot: "\u013F",
  LongLeftArrow: "\u27F5",
  LongLeftRightArrow: "\u27F7",
  LongRightArrow: "\u27F6",
  Longleftarrow: "\u27F8",
  Longleftrightarrow: "\u27FA",
  Longrightarrow: "\u27F9",
  Lopf: "\u{1D543}",
  LowerLeftArrow: "\u2199",
  LowerRightArrow: "\u2198",
  Lscr: "\u2112",
  Lsh: "\u21B0",
  Lstrok: "\u0141",
  Lt: "\u226A",
  Map: "\u2905",
  Mcy: "\u041C",
  MediumSpace: "\u205F",
  Mellintrf: "\u2133",
  Mfr: "\u{1D510}",
  MinusPlus: "\u2213",
  Mopf: "\u{1D544}",
  Mscr: "\u2133",
  Mu: "\u039C",
  NJcy: "\u040A",
  Nacute: "\u0143",
  Ncaron: "\u0147",
  Ncedil: "\u0145",
  Ncy: "\u041D",
  NegativeMediumSpace: "\u200B",
  NegativeThickSpace: "\u200B",
  NegativeThinSpace: "\u200B",
  NegativeVeryThinSpace: "\u200B",
  NestedGreaterGreater: "\u226B",
  NestedLessLess: "\u226A",
  NewLine: "\n",
  Nfr: "\u{1D511}",
  NoBreak: "\u2060",
  NonBreakingSpace: "\xA0",
  Nopf: "\u2115",
  Not: "\u2AEC",
  NotCongruent: "\u2262",
  NotCupCap: "\u226D",
  NotDoubleVerticalBar: "\u2226",
  NotElement: "\u2209",
  NotEqual: "\u2260",
  NotEqualTilde: "\u2242\u0338",
  NotExists: "\u2204",
  NotGreater: "\u226F",
  NotGreaterEqual: "\u2271",
  NotGreaterFullEqual: "\u2267\u0338",
  NotGreaterGreater: "\u226B\u0338",
  NotGreaterLess: "\u2279",
  NotGreaterSlantEqual: "\u2A7E\u0338",
  NotGreaterTilde: "\u2275",
  NotHumpDownHump: "\u224E\u0338",
  NotHumpEqual: "\u224F\u0338",
  NotLeftTriangle: "\u22EA",
  NotLeftTriangleBar: "\u29CF\u0338",
  NotLeftTriangleEqual: "\u22EC",
  NotLess: "\u226E",
  NotLessEqual: "\u2270",
  NotLessGreater: "\u2278",
  NotLessLess: "\u226A\u0338",
  NotLessSlantEqual: "\u2A7D\u0338",
  NotLessTilde: "\u2274",
  NotNestedGreaterGreater: "\u2AA2\u0338",
  NotNestedLessLess: "\u2AA1\u0338",
  NotPrecedes: "\u2280",
  NotPrecedesEqual: "\u2AAF\u0338",
  NotPrecedesSlantEqual: "\u22E0",
  NotReverseElement: "\u220C",
  NotRightTriangle: "\u22EB",
  NotRightTriangleBar: "\u29D0\u0338",
  NotRightTriangleEqual: "\u22ED",
  NotSquareSubset: "\u228F\u0338",
  NotSquareSubsetEqual: "\u22E2",
  NotSquareSuperset: "\u2290\u0338",
  NotSquareSupersetEqual: "\u22E3",
  NotSubset: "\u2282\u20D2",
  NotSubsetEqual: "\u2288",
  NotSucceeds: "\u2281",
  NotSucceedsEqual: "\u2AB0\u0338",
  NotSucceedsSlantEqual: "\u22E1",
  NotSucceedsTilde: "\u227F\u0338",
  NotSuperset: "\u2283\u20D2",
  NotSupersetEqual: "\u2289",
  NotTilde: "\u2241",
  NotTildeEqual: "\u2244",
  NotTildeFullEqual: "\u2247",
  NotTildeTilde: "\u2249",
  NotVerticalBar: "\u2224",
  Nscr: "\u{1D4A9}",
  Ntilde: "\xD1",
  Nu: "\u039D",
  OElig: "\u0152",
  Oacute: "\xD3",
  Ocirc: "\xD4",
  Ocy: "\u041E",
  Odblac: "\u0150",
  Ofr: "\u{1D512}",
  Ograve: "\xD2",
  Omacr: "\u014C",
  Omega: "\u03A9",
  Omicron: "\u039F",
  Oopf: "\u{1D546}",
  OpenCurlyDoubleQuote: "\u201C",
  OpenCurlyQuote: "\u2018",
  Or: "\u2A54",
  Oscr: "\u{1D4AA}",
  Oslash: "\xD8",
  Otilde: "\xD5",
  Otimes: "\u2A37",
  Ouml: "\xD6",
  OverBar: "\u203E",
  OverBrace: "\u23DE",
  OverBracket: "\u23B4",
  OverParenthesis: "\u23DC",
  PartialD: "\u2202",
  Pcy: "\u041F",
  Pfr: "\u{1D513}",
  Phi: "\u03A6",
  Pi: "\u03A0",
  PlusMinus: "\xB1",
  Poincareplane: "\u210C",
  Popf: "\u2119",
  Pr: "\u2ABB",
  Precedes: "\u227A",
  PrecedesEqual: "\u2AAF",
  PrecedesSlantEqual: "\u227C",
  PrecedesTilde: "\u227E",
  Prime: "\u2033",
  Product: "\u220F",
  Proportion: "\u2237",
  Proportional: "\u221D",
  Pscr: "\u{1D4AB}",
  Psi: "\u03A8",
  QUOT: '"',
  Qfr: "\u{1D514}",
  Qopf: "\u211A",
  Qscr: "\u{1D4AC}",
  RBarr: "\u2910",
  REG: "\xAE",
  Racute: "\u0154",
  Rang: "\u27EB",
  Rarr: "\u21A0",
  Rarrtl: "\u2916",
  Rcaron: "\u0158",
  Rcedil: "\u0156",
  Rcy: "\u0420",
  Re: "\u211C",
  ReverseElement: "\u220B",
  ReverseEquilibrium: "\u21CB",
  ReverseUpEquilibrium: "\u296F",
  Rfr: "\u211C",
  Rho: "\u03A1",
  RightAngleBracket: "\u27E9",
  RightArrow: "\u2192",
  RightArrowBar: "\u21E5",
  RightArrowLeftArrow: "\u21C4",
  RightCeiling: "\u2309",
  RightDoubleBracket: "\u27E7",
  RightDownTeeVector: "\u295D",
  RightDownVector: "\u21C2",
  RightDownVectorBar: "\u2955",
  RightFloor: "\u230B",
  RightTee: "\u22A2",
  RightTeeArrow: "\u21A6",
  RightTeeVector: "\u295B",
  RightTriangle: "\u22B3",
  RightTriangleBar: "\u29D0",
  RightTriangleEqual: "\u22B5",
  RightUpDownVector: "\u294F",
  RightUpTeeVector: "\u295C",
  RightUpVector: "\u21BE",
  RightUpVectorBar: "\u2954",
  RightVector: "\u21C0",
  RightVectorBar: "\u2953",
  Rightarrow: "\u21D2",
  Ropf: "\u211D",
  RoundImplies: "\u2970",
  Rrightarrow: "\u21DB",
  Rscr: "\u211B",
  Rsh: "\u21B1",
  RuleDelayed: "\u29F4",
  SHCHcy: "\u0429",
  SHcy: "\u0428",
  SOFTcy: "\u042C",
  Sacute: "\u015A",
  Sc: "\u2ABC",
  Scaron: "\u0160",
  Scedil: "\u015E",
  Scirc: "\u015C",
  Scy: "\u0421",
  Sfr: "\u{1D516}",
  ShortDownArrow: "\u2193",
  ShortLeftArrow: "\u2190",
  ShortRightArrow: "\u2192",
  ShortUpArrow: "\u2191",
  Sigma: "\u03A3",
  SmallCircle: "\u2218",
  Sopf: "\u{1D54A}",
  Sqrt: "\u221A",
  Square: "\u25A1",
  SquareIntersection: "\u2293",
  SquareSubset: "\u228F",
  SquareSubsetEqual: "\u2291",
  SquareSuperset: "\u2290",
  SquareSupersetEqual: "\u2292",
  SquareUnion: "\u2294",
  Sscr: "\u{1D4AE}",
  Star: "\u22C6",
  Sub: "\u22D0",
  Subset: "\u22D0",
  SubsetEqual: "\u2286",
  Succeeds: "\u227B",
  SucceedsEqual: "\u2AB0",
  SucceedsSlantEqual: "\u227D",
  SucceedsTilde: "\u227F",
  SuchThat: "\u220B",
  Sum: "\u2211",
  Sup: "\u22D1",
  Superset: "\u2283",
  SupersetEqual: "\u2287",
  Supset: "\u22D1",
  THORN: "\xDE",
  TRADE: "\u2122",
  TSHcy: "\u040B",
  TScy: "\u0426",
  Tab: "	",
  Tau: "\u03A4",
  Tcaron: "\u0164",
  Tcedil: "\u0162",
  Tcy: "\u0422",
  Tfr: "\u{1D517}",
  Therefore: "\u2234",
  Theta: "\u0398",
  ThickSpace: "\u205F\u200A",
  ThinSpace: "\u2009",
  Tilde: "\u223C",
  TildeEqual: "\u2243",
  TildeFullEqual: "\u2245",
  TildeTilde: "\u2248",
  Topf: "\u{1D54B}",
  TripleDot: "\u20DB",
  Tscr: "\u{1D4AF}",
  Tstrok: "\u0166",
  Uacute: "\xDA",
  Uarr: "\u219F",
  Uarrocir: "\u2949",
  Ubrcy: "\u040E",
  Ubreve: "\u016C",
  Ucirc: "\xDB",
  Ucy: "\u0423",
  Udblac: "\u0170",
  Ufr: "\u{1D518}",
  Ugrave: "\xD9",
  Umacr: "\u016A",
  UnderBar: "_",
  UnderBrace: "\u23DF",
  UnderBracket: "\u23B5",
  UnderParenthesis: "\u23DD",
  Union: "\u22C3",
  UnionPlus: "\u228E",
  Uogon: "\u0172",
  Uopf: "\u{1D54C}",
  UpArrow: "\u2191",
  UpArrowBar: "\u2912",
  UpArrowDownArrow: "\u21C5",
  UpDownArrow: "\u2195",
  UpEquilibrium: "\u296E",
  UpTee: "\u22A5",
  UpTeeArrow: "\u21A5",
  Uparrow: "\u21D1",
  Updownarrow: "\u21D5",
  UpperLeftArrow: "\u2196",
  UpperRightArrow: "\u2197",
  Upsi: "\u03D2",
  Upsilon: "\u03A5",
  Uring: "\u016E",
  Uscr: "\u{1D4B0}",
  Utilde: "\u0168",
  Uuml: "\xDC",
  VDash: "\u22AB",
  Vbar: "\u2AEB",
  Vcy: "\u0412",
  Vdash: "\u22A9",
  Vdashl: "\u2AE6",
  Vee: "\u22C1",
  Verbar: "\u2016",
  Vert: "\u2016",
  VerticalBar: "\u2223",
  VerticalLine: "|",
  VerticalSeparator: "\u2758",
  VerticalTilde: "\u2240",
  VeryThinSpace: "\u200A",
  Vfr: "\u{1D519}",
  Vopf: "\u{1D54D}",
  Vscr: "\u{1D4B1}",
  Vvdash: "\u22AA",
  Wcirc: "\u0174",
  Wedge: "\u22C0",
  Wfr: "\u{1D51A}",
  Wopf: "\u{1D54E}",
  Wscr: "\u{1D4B2}",
  Xfr: "\u{1D51B}",
  Xi: "\u039E",
  Xopf: "\u{1D54F}",
  Xscr: "\u{1D4B3}",
  YAcy: "\u042F",
  YIcy: "\u0407",
  YUcy: "\u042E",
  Yacute: "\xDD",
  Ycirc: "\u0176",
  Ycy: "\u042B",
  Yfr: "\u{1D51C}",
  Yopf: "\u{1D550}",
  Yscr: "\u{1D4B4}",
  Yuml: "\u0178",
  ZHcy: "\u0416",
  Zacute: "\u0179",
  Zcaron: "\u017D",
  Zcy: "\u0417",
  Zdot: "\u017B",
  ZeroWidthSpace: "\u200B",
  Zeta: "\u0396",
  Zfr: "\u2128",
  Zopf: "\u2124",
  Zscr: "\u{1D4B5}",
  aacute: "\xE1",
  abreve: "\u0103",
  ac: "\u223E",
  acE: "\u223E\u0333",
  acd: "\u223F",
  acirc: "\xE2",
  acute: "\xB4",
  acy: "\u0430",
  aelig: "\xE6",
  af: "\u2061",
  afr: "\u{1D51E}",
  agrave: "\xE0",
  alefsym: "\u2135",
  aleph: "\u2135",
  alpha: "\u03B1",
  amacr: "\u0101",
  amalg: "\u2A3F",
  amp: "&",
  and: "\u2227",
  andand: "\u2A55",
  andd: "\u2A5C",
  andslope: "\u2A58",
  andv: "\u2A5A",
  ang: "\u2220",
  ange: "\u29A4",
  angle: "\u2220",
  angmsd: "\u2221",
  angmsdaa: "\u29A8",
  angmsdab: "\u29A9",
  angmsdac: "\u29AA",
  angmsdad: "\u29AB",
  angmsdae: "\u29AC",
  angmsdaf: "\u29AD",
  angmsdag: "\u29AE",
  angmsdah: "\u29AF",
  angrt: "\u221F",
  angrtvb: "\u22BE",
  angrtvbd: "\u299D",
  angsph: "\u2222",
  angst: "\xC5",
  angzarr: "\u237C",
  aogon: "\u0105",
  aopf: "\u{1D552}",
  ap: "\u2248",
  apE: "\u2A70",
  apacir: "\u2A6F",
  ape: "\u224A",
  apid: "\u224B",
  apos: "'",
  approx: "\u2248",
  approxeq: "\u224A",
  aring: "\xE5",
  ascr: "\u{1D4B6}",
  ast: "*",
  asymp: "\u2248",
  asympeq: "\u224D",
  atilde: "\xE3",
  auml: "\xE4",
  awconint: "\u2233",
  awint: "\u2A11",
  bNot: "\u2AED",
  backcong: "\u224C",
  backepsilon: "\u03F6",
  backprime: "\u2035",
  backsim: "\u223D",
  backsimeq: "\u22CD",
  barvee: "\u22BD",
  barwed: "\u2305",
  barwedge: "\u2305",
  bbrk: "\u23B5",
  bbrktbrk: "\u23B6",
  bcong: "\u224C",
  bcy: "\u0431",
  bdquo: "\u201E",
  becaus: "\u2235",
  because: "\u2235",
  bemptyv: "\u29B0",
  bepsi: "\u03F6",
  bernou: "\u212C",
  beta: "\u03B2",
  beth: "\u2136",
  between: "\u226C",
  bfr: "\u{1D51F}",
  bigcap: "\u22C2",
  bigcirc: "\u25EF",
  bigcup: "\u22C3",
  bigodot: "\u2A00",
  bigoplus: "\u2A01",
  bigotimes: "\u2A02",
  bigsqcup: "\u2A06",
  bigstar: "\u2605",
  bigtriangledown: "\u25BD",
  bigtriangleup: "\u25B3",
  biguplus: "\u2A04",
  bigvee: "\u22C1",
  bigwedge: "\u22C0",
  bkarow: "\u290D",
  blacklozenge: "\u29EB",
  blacksquare: "\u25AA",
  blacktriangle: "\u25B4",
  blacktriangledown: "\u25BE",
  blacktriangleleft: "\u25C2",
  blacktriangleright: "\u25B8",
  blank: "\u2423",
  blk12: "\u2592",
  blk14: "\u2591",
  blk34: "\u2593",
  block: "\u2588",
  bne: "=\u20E5",
  bnequiv: "\u2261\u20E5",
  bnot: "\u2310",
  bopf: "\u{1D553}",
  bot: "\u22A5",
  bottom: "\u22A5",
  bowtie: "\u22C8",
  boxDL: "\u2557",
  boxDR: "\u2554",
  boxDl: "\u2556",
  boxDr: "\u2553",
  boxH: "\u2550",
  boxHD: "\u2566",
  boxHU: "\u2569",
  boxHd: "\u2564",
  boxHu: "\u2567",
  boxUL: "\u255D",
  boxUR: "\u255A",
  boxUl: "\u255C",
  boxUr: "\u2559",
  boxV: "\u2551",
  boxVH: "\u256C",
  boxVL: "\u2563",
  boxVR: "\u2560",
  boxVh: "\u256B",
  boxVl: "\u2562",
  boxVr: "\u255F",
  boxbox: "\u29C9",
  boxdL: "\u2555",
  boxdR: "\u2552",
  boxdl: "\u2510",
  boxdr: "\u250C",
  boxh: "\u2500",
  boxhD: "\u2565",
  boxhU: "\u2568",
  boxhd: "\u252C",
  boxhu: "\u2534",
  boxminus: "\u229F",
  boxplus: "\u229E",
  boxtimes: "\u22A0",
  boxuL: "\u255B",
  boxuR: "\u2558",
  boxul: "\u2518",
  boxur: "\u2514",
  boxv: "\u2502",
  boxvH: "\u256A",
  boxvL: "\u2561",
  boxvR: "\u255E",
  boxvh: "\u253C",
  boxvl: "\u2524",
  boxvr: "\u251C",
  bprime: "\u2035",
  breve: "\u02D8",
  brvbar: "\xA6",
  bscr: "\u{1D4B7}",
  bsemi: "\u204F",
  bsim: "\u223D",
  bsime: "\u22CD",
  bsol: "\\",
  bsolb: "\u29C5",
  bsolhsub: "\u27C8",
  bull: "\u2022",
  bullet: "\u2022",
  bump: "\u224E",
  bumpE: "\u2AAE",
  bumpe: "\u224F",
  bumpeq: "\u224F",
  cacute: "\u0107",
  cap: "\u2229",
  capand: "\u2A44",
  capbrcup: "\u2A49",
  capcap: "\u2A4B",
  capcup: "\u2A47",
  capdot: "\u2A40",
  caps: "\u2229\uFE00",
  caret: "\u2041",
  caron: "\u02C7",
  ccaps: "\u2A4D",
  ccaron: "\u010D",
  ccedil: "\xE7",
  ccirc: "\u0109",
  ccups: "\u2A4C",
  ccupssm: "\u2A50",
  cdot: "\u010B",
  cedil: "\xB8",
  cemptyv: "\u29B2",
  cent: "\xA2",
  centerdot: "\xB7",
  cfr: "\u{1D520}",
  chcy: "\u0447",
  check: "\u2713",
  checkmark: "\u2713",
  chi: "\u03C7",
  cir: "\u25CB",
  cirE: "\u29C3",
  circ: "\u02C6",
  circeq: "\u2257",
  circlearrowleft: "\u21BA",
  circlearrowright: "\u21BB",
  circledR: "\xAE",
  circledS: "\u24C8",
  circledast: "\u229B",
  circledcirc: "\u229A",
  circleddash: "\u229D",
  cire: "\u2257",
  cirfnint: "\u2A10",
  cirmid: "\u2AEF",
  cirscir: "\u29C2",
  clubs: "\u2663",
  clubsuit: "\u2663",
  colon: ":",
  colone: "\u2254",
  coloneq: "\u2254",
  comma: ",",
  commat: "@",
  comp: "\u2201",
  compfn: "\u2218",
  complement: "\u2201",
  complexes: "\u2102",
  cong: "\u2245",
  congdot: "\u2A6D",
  conint: "\u222E",
  copf: "\u{1D554}",
  coprod: "\u2210",
  copy: "\xA9",
  copysr: "\u2117",
  crarr: "\u21B5",
  cross: "\u2717",
  cscr: "\u{1D4B8}",
  csub: "\u2ACF",
  csube: "\u2AD1",
  csup: "\u2AD0",
  csupe: "\u2AD2",
  ctdot: "\u22EF",
  cudarrl: "\u2938",
  cudarrr: "\u2935",
  cuepr: "\u22DE",
  cuesc: "\u22DF",
  cularr: "\u21B6",
  cularrp: "\u293D",
  cup: "\u222A",
  cupbrcap: "\u2A48",
  cupcap: "\u2A46",
  cupcup: "\u2A4A",
  cupdot: "\u228D",
  cupor: "\u2A45",
  cups: "\u222A\uFE00",
  curarr: "\u21B7",
  curarrm: "\u293C",
  curlyeqprec: "\u22DE",
  curlyeqsucc: "\u22DF",
  curlyvee: "\u22CE",
  curlywedge: "\u22CF",
  curren: "\xA4",
  curvearrowleft: "\u21B6",
  curvearrowright: "\u21B7",
  cuvee: "\u22CE",
  cuwed: "\u22CF",
  cwconint: "\u2232",
  cwint: "\u2231",
  cylcty: "\u232D",
  dArr: "\u21D3",
  dHar: "\u2965",
  dagger: "\u2020",
  daleth: "\u2138",
  darr: "\u2193",
  dash: "\u2010",
  dashv: "\u22A3",
  dbkarow: "\u290F",
  dblac: "\u02DD",
  dcaron: "\u010F",
  dcy: "\u0434",
  dd: "\u2146",
  ddagger: "\u2021",
  ddarr: "\u21CA",
  ddotseq: "\u2A77",
  deg: "\xB0",
  delta: "\u03B4",
  demptyv: "\u29B1",
  dfisht: "\u297F",
  dfr: "\u{1D521}",
  dharl: "\u21C3",
  dharr: "\u21C2",
  diam: "\u22C4",
  diamond: "\u22C4",
  diamondsuit: "\u2666",
  diams: "\u2666",
  die: "\xA8",
  digamma: "\u03DD",
  disin: "\u22F2",
  div: "\xF7",
  divide: "\xF7",
  divideontimes: "\u22C7",
  divonx: "\u22C7",
  djcy: "\u0452",
  dlcorn: "\u231E",
  dlcrop: "\u230D",
  dollar: "$",
  dopf: "\u{1D555}",
  dot: "\u02D9",
  doteq: "\u2250",
  doteqdot: "\u2251",
  dotminus: "\u2238",
  dotplus: "\u2214",
  dotsquare: "\u22A1",
  doublebarwedge: "\u2306",
  downarrow: "\u2193",
  downdownarrows: "\u21CA",
  downharpoonleft: "\u21C3",
  downharpoonright: "\u21C2",
  drbkarow: "\u2910",
  drcorn: "\u231F",
  drcrop: "\u230C",
  dscr: "\u{1D4B9}",
  dscy: "\u0455",
  dsol: "\u29F6",
  dstrok: "\u0111",
  dtdot: "\u22F1",
  dtri: "\u25BF",
  dtrif: "\u25BE",
  duarr: "\u21F5",
  duhar: "\u296F",
  dwangle: "\u29A6",
  dzcy: "\u045F",
  dzigrarr: "\u27FF",
  eDDot: "\u2A77",
  eDot: "\u2251",
  eacute: "\xE9",
  easter: "\u2A6E",
  ecaron: "\u011B",
  ecir: "\u2256",
  ecirc: "\xEA",
  ecolon: "\u2255",
  ecy: "\u044D",
  edot: "\u0117",
  ee: "\u2147",
  efDot: "\u2252",
  efr: "\u{1D522}",
  eg: "\u2A9A",
  egrave: "\xE8",
  egs: "\u2A96",
  egsdot: "\u2A98",
  el: "\u2A99",
  elinters: "\u23E7",
  ell: "\u2113",
  els: "\u2A95",
  elsdot: "\u2A97",
  emacr: "\u0113",
  empty: "\u2205",
  emptyset: "\u2205",
  emptyv: "\u2205",
  emsp13: "\u2004",
  emsp14: "\u2005",
  emsp: "\u2003",
  eng: "\u014B",
  ensp: "\u2002",
  eogon: "\u0119",
  eopf: "\u{1D556}",
  epar: "\u22D5",
  eparsl: "\u29E3",
  eplus: "\u2A71",
  epsi: "\u03B5",
  epsilon: "\u03B5",
  epsiv: "\u03F5",
  eqcirc: "\u2256",
  eqcolon: "\u2255",
  eqsim: "\u2242",
  eqslantgtr: "\u2A96",
  eqslantless: "\u2A95",
  equals: "=",
  equest: "\u225F",
  equiv: "\u2261",
  equivDD: "\u2A78",
  eqvparsl: "\u29E5",
  erDot: "\u2253",
  erarr: "\u2971",
  escr: "\u212F",
  esdot: "\u2250",
  esim: "\u2242",
  eta: "\u03B7",
  eth: "\xF0",
  euml: "\xEB",
  euro: "\u20AC",
  excl: "!",
  exist: "\u2203",
  expectation: "\u2130",
  exponentiale: "\u2147",
  fallingdotseq: "\u2252",
  fcy: "\u0444",
  female: "\u2640",
  ffilig: "\uFB03",
  fflig: "\uFB00",
  ffllig: "\uFB04",
  ffr: "\u{1D523}",
  filig: "\uFB01",
  fjlig: "fj",
  flat: "\u266D",
  fllig: "\uFB02",
  fltns: "\u25B1",
  fnof: "\u0192",
  fopf: "\u{1D557}",
  forall: "\u2200",
  fork: "\u22D4",
  forkv: "\u2AD9",
  fpartint: "\u2A0D",
  frac12: "\xBD",
  frac13: "\u2153",
  frac14: "\xBC",
  frac15: "\u2155",
  frac16: "\u2159",
  frac18: "\u215B",
  frac23: "\u2154",
  frac25: "\u2156",
  frac34: "\xBE",
  frac35: "\u2157",
  frac38: "\u215C",
  frac45: "\u2158",
  frac56: "\u215A",
  frac58: "\u215D",
  frac78: "\u215E",
  frasl: "\u2044",
  frown: "\u2322",
  fscr: "\u{1D4BB}",
  gE: "\u2267",
  gEl: "\u2A8C",
  gacute: "\u01F5",
  gamma: "\u03B3",
  gammad: "\u03DD",
  gap: "\u2A86",
  gbreve: "\u011F",
  gcirc: "\u011D",
  gcy: "\u0433",
  gdot: "\u0121",
  ge: "\u2265",
  gel: "\u22DB",
  geq: "\u2265",
  geqq: "\u2267",
  geqslant: "\u2A7E",
  ges: "\u2A7E",
  gescc: "\u2AA9",
  gesdot: "\u2A80",
  gesdoto: "\u2A82",
  gesdotol: "\u2A84",
  gesl: "\u22DB\uFE00",
  gesles: "\u2A94",
  gfr: "\u{1D524}",
  gg: "\u226B",
  ggg: "\u22D9",
  gimel: "\u2137",
  gjcy: "\u0453",
  gl: "\u2277",
  glE: "\u2A92",
  gla: "\u2AA5",
  glj: "\u2AA4",
  gnE: "\u2269",
  gnap: "\u2A8A",
  gnapprox: "\u2A8A",
  gne: "\u2A88",
  gneq: "\u2A88",
  gneqq: "\u2269",
  gnsim: "\u22E7",
  gopf: "\u{1D558}",
  grave: "`",
  gscr: "\u210A",
  gsim: "\u2273",
  gsime: "\u2A8E",
  gsiml: "\u2A90",
  gt: ">",
  gtcc: "\u2AA7",
  gtcir: "\u2A7A",
  gtdot: "\u22D7",
  gtlPar: "\u2995",
  gtquest: "\u2A7C",
  gtrapprox: "\u2A86",
  gtrarr: "\u2978",
  gtrdot: "\u22D7",
  gtreqless: "\u22DB",
  gtreqqless: "\u2A8C",
  gtrless: "\u2277",
  gtrsim: "\u2273",
  gvertneqq: "\u2269\uFE00",
  gvnE: "\u2269\uFE00",
  hArr: "\u21D4",
  hairsp: "\u200A",
  half: "\xBD",
  hamilt: "\u210B",
  hardcy: "\u044A",
  harr: "\u2194",
  harrcir: "\u2948",
  harrw: "\u21AD",
  hbar: "\u210F",
  hcirc: "\u0125",
  hearts: "\u2665",
  heartsuit: "\u2665",
  hellip: "\u2026",
  hercon: "\u22B9",
  hfr: "\u{1D525}",
  hksearow: "\u2925",
  hkswarow: "\u2926",
  hoarr: "\u21FF",
  homtht: "\u223B",
  hookleftarrow: "\u21A9",
  hookrightarrow: "\u21AA",
  hopf: "\u{1D559}",
  horbar: "\u2015",
  hscr: "\u{1D4BD}",
  hslash: "\u210F",
  hstrok: "\u0127",
  hybull: "\u2043",
  hyphen: "\u2010",
  iacute: "\xED",
  ic: "\u2063",
  icirc: "\xEE",
  icy: "\u0438",
  iecy: "\u0435",
  iexcl: "\xA1",
  iff: "\u21D4",
  ifr: "\u{1D526}",
  igrave: "\xEC",
  ii: "\u2148",
  iiiint: "\u2A0C",
  iiint: "\u222D",
  iinfin: "\u29DC",
  iiota: "\u2129",
  ijlig: "\u0133",
  imacr: "\u012B",
  image: "\u2111",
  imagline: "\u2110",
  imagpart: "\u2111",
  imath: "\u0131",
  imof: "\u22B7",
  imped: "\u01B5",
  in: "\u2208",
  incare: "\u2105",
  infin: "\u221E",
  infintie: "\u29DD",
  inodot: "\u0131",
  int: "\u222B",
  intcal: "\u22BA",
  integers: "\u2124",
  intercal: "\u22BA",
  intlarhk: "\u2A17",
  intprod: "\u2A3C",
  iocy: "\u0451",
  iogon: "\u012F",
  iopf: "\u{1D55A}",
  iota: "\u03B9",
  iprod: "\u2A3C",
  iquest: "\xBF",
  iscr: "\u{1D4BE}",
  isin: "\u2208",
  isinE: "\u22F9",
  isindot: "\u22F5",
  isins: "\u22F4",
  isinsv: "\u22F3",
  isinv: "\u2208",
  it: "\u2062",
  itilde: "\u0129",
  iukcy: "\u0456",
  iuml: "\xEF",
  jcirc: "\u0135",
  jcy: "\u0439",
  jfr: "\u{1D527}",
  jmath: "\u0237",
  jopf: "\u{1D55B}",
  jscr: "\u{1D4BF}",
  jsercy: "\u0458",
  jukcy: "\u0454",
  kappa: "\u03BA",
  kappav: "\u03F0",
  kcedil: "\u0137",
  kcy: "\u043A",
  kfr: "\u{1D528}",
  kgreen: "\u0138",
  khcy: "\u0445",
  kjcy: "\u045C",
  kopf: "\u{1D55C}",
  kscr: "\u{1D4C0}",
  lAarr: "\u21DA",
  lArr: "\u21D0",
  lAtail: "\u291B",
  lBarr: "\u290E",
  lE: "\u2266",
  lEg: "\u2A8B",
  lHar: "\u2962",
  lacute: "\u013A",
  laemptyv: "\u29B4",
  lagran: "\u2112",
  lambda: "\u03BB",
  lang: "\u27E8",
  langd: "\u2991",
  langle: "\u27E8",
  lap: "\u2A85",
  laquo: "\xAB",
  larr: "\u2190",
  larrb: "\u21E4",
  larrbfs: "\u291F",
  larrfs: "\u291D",
  larrhk: "\u21A9",
  larrlp: "\u21AB",
  larrpl: "\u2939",
  larrsim: "\u2973",
  larrtl: "\u21A2",
  lat: "\u2AAB",
  latail: "\u2919",
  late: "\u2AAD",
  lates: "\u2AAD\uFE00",
  lbarr: "\u290C",
  lbbrk: "\u2772",
  lbrace: "{",
  lbrack: "[",
  lbrke: "\u298B",
  lbrksld: "\u298F",
  lbrkslu: "\u298D",
  lcaron: "\u013E",
  lcedil: "\u013C",
  lceil: "\u2308",
  lcub: "{",
  lcy: "\u043B",
  ldca: "\u2936",
  ldquo: "\u201C",
  ldquor: "\u201E",
  ldrdhar: "\u2967",
  ldrushar: "\u294B",
  ldsh: "\u21B2",
  le: "\u2264",
  leftarrow: "\u2190",
  leftarrowtail: "\u21A2",
  leftharpoondown: "\u21BD",
  leftharpoonup: "\u21BC",
  leftleftarrows: "\u21C7",
  leftrightarrow: "\u2194",
  leftrightarrows: "\u21C6",
  leftrightharpoons: "\u21CB",
  leftrightsquigarrow: "\u21AD",
  leftthreetimes: "\u22CB",
  leg: "\u22DA",
  leq: "\u2264",
  leqq: "\u2266",
  leqslant: "\u2A7D",
  les: "\u2A7D",
  lescc: "\u2AA8",
  lesdot: "\u2A7F",
  lesdoto: "\u2A81",
  lesdotor: "\u2A83",
  lesg: "\u22DA\uFE00",
  lesges: "\u2A93",
  lessapprox: "\u2A85",
  lessdot: "\u22D6",
  lesseqgtr: "\u22DA",
  lesseqqgtr: "\u2A8B",
  lessgtr: "\u2276",
  lesssim: "\u2272",
  lfisht: "\u297C",
  lfloor: "\u230A",
  lfr: "\u{1D529}",
  lg: "\u2276",
  lgE: "\u2A91",
  lhard: "\u21BD",
  lharu: "\u21BC",
  lharul: "\u296A",
  lhblk: "\u2584",
  ljcy: "\u0459",
  ll: "\u226A",
  llarr: "\u21C7",
  llcorner: "\u231E",
  llhard: "\u296B",
  lltri: "\u25FA",
  lmidot: "\u0140",
  lmoust: "\u23B0",
  lmoustache: "\u23B0",
  lnE: "\u2268",
  lnap: "\u2A89",
  lnapprox: "\u2A89",
  lne: "\u2A87",
  lneq: "\u2A87",
  lneqq: "\u2268",
  lnsim: "\u22E6",
  loang: "\u27EC",
  loarr: "\u21FD",
  lobrk: "\u27E6",
  longleftarrow: "\u27F5",
  longleftrightarrow: "\u27F7",
  longmapsto: "\u27FC",
  longrightarrow: "\u27F6",
  looparrowleft: "\u21AB",
  looparrowright: "\u21AC",
  lopar: "\u2985",
  lopf: "\u{1D55D}",
  loplus: "\u2A2D",
  lotimes: "\u2A34",
  lowast: "\u2217",
  lowbar: "_",
  loz: "\u25CA",
  lozenge: "\u25CA",
  lozf: "\u29EB",
  lpar: "(",
  lparlt: "\u2993",
  lrarr: "\u21C6",
  lrcorner: "\u231F",
  lrhar: "\u21CB",
  lrhard: "\u296D",
  lrm: "\u200E",
  lrtri: "\u22BF",
  lsaquo: "\u2039",
  lscr: "\u{1D4C1}",
  lsh: "\u21B0",
  lsim: "\u2272",
  lsime: "\u2A8D",
  lsimg: "\u2A8F",
  lsqb: "[",
  lsquo: "\u2018",
  lsquor: "\u201A",
  lstrok: "\u0142",
  lt: "<",
  ltcc: "\u2AA6",
  ltcir: "\u2A79",
  ltdot: "\u22D6",
  lthree: "\u22CB",
  ltimes: "\u22C9",
  ltlarr: "\u2976",
  ltquest: "\u2A7B",
  ltrPar: "\u2996",
  ltri: "\u25C3",
  ltrie: "\u22B4",
  ltrif: "\u25C2",
  lurdshar: "\u294A",
  luruhar: "\u2966",
  lvertneqq: "\u2268\uFE00",
  lvnE: "\u2268\uFE00",
  mDDot: "\u223A",
  macr: "\xAF",
  male: "\u2642",
  malt: "\u2720",
  maltese: "\u2720",
  map: "\u21A6",
  mapsto: "\u21A6",
  mapstodown: "\u21A7",
  mapstoleft: "\u21A4",
  mapstoup: "\u21A5",
  marker: "\u25AE",
  mcomma: "\u2A29",
  mcy: "\u043C",
  mdash: "\u2014",
  measuredangle: "\u2221",
  mfr: "\u{1D52A}",
  mho: "\u2127",
  micro: "\xB5",
  mid: "\u2223",
  midast: "*",
  midcir: "\u2AF0",
  middot: "\xB7",
  minus: "\u2212",
  minusb: "\u229F",
  minusd: "\u2238",
  minusdu: "\u2A2A",
  mlcp: "\u2ADB",
  mldr: "\u2026",
  mnplus: "\u2213",
  models: "\u22A7",
  mopf: "\u{1D55E}",
  mp: "\u2213",
  mscr: "\u{1D4C2}",
  mstpos: "\u223E",
  mu: "\u03BC",
  multimap: "\u22B8",
  mumap: "\u22B8",
  nGg: "\u22D9\u0338",
  nGt: "\u226B\u20D2",
  nGtv: "\u226B\u0338",
  nLeftarrow: "\u21CD",
  nLeftrightarrow: "\u21CE",
  nLl: "\u22D8\u0338",
  nLt: "\u226A\u20D2",
  nLtv: "\u226A\u0338",
  nRightarrow: "\u21CF",
  nVDash: "\u22AF",
  nVdash: "\u22AE",
  nabla: "\u2207",
  nacute: "\u0144",
  nang: "\u2220\u20D2",
  nap: "\u2249",
  napE: "\u2A70\u0338",
  napid: "\u224B\u0338",
  napos: "\u0149",
  napprox: "\u2249",
  natur: "\u266E",
  natural: "\u266E",
  naturals: "\u2115",
  nbsp: "\xA0",
  nbump: "\u224E\u0338",
  nbumpe: "\u224F\u0338",
  ncap: "\u2A43",
  ncaron: "\u0148",
  ncedil: "\u0146",
  ncong: "\u2247",
  ncongdot: "\u2A6D\u0338",
  ncup: "\u2A42",
  ncy: "\u043D",
  ndash: "\u2013",
  ne: "\u2260",
  neArr: "\u21D7",
  nearhk: "\u2924",
  nearr: "\u2197",
  nearrow: "\u2197",
  nedot: "\u2250\u0338",
  nequiv: "\u2262",
  nesear: "\u2928",
  nesim: "\u2242\u0338",
  nexist: "\u2204",
  nexists: "\u2204",
  nfr: "\u{1D52B}",
  ngE: "\u2267\u0338",
  nge: "\u2271",
  ngeq: "\u2271",
  ngeqq: "\u2267\u0338",
  ngeqslant: "\u2A7E\u0338",
  nges: "\u2A7E\u0338",
  ngsim: "\u2275",
  ngt: "\u226F",
  ngtr: "\u226F",
  nhArr: "\u21CE",
  nharr: "\u21AE",
  nhpar: "\u2AF2",
  ni: "\u220B",
  nis: "\u22FC",
  nisd: "\u22FA",
  niv: "\u220B",
  njcy: "\u045A",
  nlArr: "\u21CD",
  nlE: "\u2266\u0338",
  nlarr: "\u219A",
  nldr: "\u2025",
  nle: "\u2270",
  nleftarrow: "\u219A",
  nleftrightarrow: "\u21AE",
  nleq: "\u2270",
  nleqq: "\u2266\u0338",
  nleqslant: "\u2A7D\u0338",
  nles: "\u2A7D\u0338",
  nless: "\u226E",
  nlsim: "\u2274",
  nlt: "\u226E",
  nltri: "\u22EA",
  nltrie: "\u22EC",
  nmid: "\u2224",
  nopf: "\u{1D55F}",
  not: "\xAC",
  notin: "\u2209",
  notinE: "\u22F9\u0338",
  notindot: "\u22F5\u0338",
  notinva: "\u2209",
  notinvb: "\u22F7",
  notinvc: "\u22F6",
  notni: "\u220C",
  notniva: "\u220C",
  notnivb: "\u22FE",
  notnivc: "\u22FD",
  npar: "\u2226",
  nparallel: "\u2226",
  nparsl: "\u2AFD\u20E5",
  npart: "\u2202\u0338",
  npolint: "\u2A14",
  npr: "\u2280",
  nprcue: "\u22E0",
  npre: "\u2AAF\u0338",
  nprec: "\u2280",
  npreceq: "\u2AAF\u0338",
  nrArr: "\u21CF",
  nrarr: "\u219B",
  nrarrc: "\u2933\u0338",
  nrarrw: "\u219D\u0338",
  nrightarrow: "\u219B",
  nrtri: "\u22EB",
  nrtrie: "\u22ED",
  nsc: "\u2281",
  nsccue: "\u22E1",
  nsce: "\u2AB0\u0338",
  nscr: "\u{1D4C3}",
  nshortmid: "\u2224",
  nshortparallel: "\u2226",
  nsim: "\u2241",
  nsime: "\u2244",
  nsimeq: "\u2244",
  nsmid: "\u2224",
  nspar: "\u2226",
  nsqsube: "\u22E2",
  nsqsupe: "\u22E3",
  nsub: "\u2284",
  nsubE: "\u2AC5\u0338",
  nsube: "\u2288",
  nsubset: "\u2282\u20D2",
  nsubseteq: "\u2288",
  nsubseteqq: "\u2AC5\u0338",
  nsucc: "\u2281",
  nsucceq: "\u2AB0\u0338",
  nsup: "\u2285",
  nsupE: "\u2AC6\u0338",
  nsupe: "\u2289",
  nsupset: "\u2283\u20D2",
  nsupseteq: "\u2289",
  nsupseteqq: "\u2AC6\u0338",
  ntgl: "\u2279",
  ntilde: "\xF1",
  ntlg: "\u2278",
  ntriangleleft: "\u22EA",
  ntrianglelefteq: "\u22EC",
  ntriangleright: "\u22EB",
  ntrianglerighteq: "\u22ED",
  nu: "\u03BD",
  num: "#",
  numero: "\u2116",
  numsp: "\u2007",
  nvDash: "\u22AD",
  nvHarr: "\u2904",
  nvap: "\u224D\u20D2",
  nvdash: "\u22AC",
  nvge: "\u2265\u20D2",
  nvgt: ">\u20D2",
  nvinfin: "\u29DE",
  nvlArr: "\u2902",
  nvle: "\u2264\u20D2",
  nvlt: "<\u20D2",
  nvltrie: "\u22B4\u20D2",
  nvrArr: "\u2903",
  nvrtrie: "\u22B5\u20D2",
  nvsim: "\u223C\u20D2",
  nwArr: "\u21D6",
  nwarhk: "\u2923",
  nwarr: "\u2196",
  nwarrow: "\u2196",
  nwnear: "\u2927",
  oS: "\u24C8",
  oacute: "\xF3",
  oast: "\u229B",
  ocir: "\u229A",
  ocirc: "\xF4",
  ocy: "\u043E",
  odash: "\u229D",
  odblac: "\u0151",
  odiv: "\u2A38",
  odot: "\u2299",
  odsold: "\u29BC",
  oelig: "\u0153",
  ofcir: "\u29BF",
  ofr: "\u{1D52C}",
  ogon: "\u02DB",
  ograve: "\xF2",
  ogt: "\u29C1",
  ohbar: "\u29B5",
  ohm: "\u03A9",
  oint: "\u222E",
  olarr: "\u21BA",
  olcir: "\u29BE",
  olcross: "\u29BB",
  oline: "\u203E",
  olt: "\u29C0",
  omacr: "\u014D",
  omega: "\u03C9",
  omicron: "\u03BF",
  omid: "\u29B6",
  ominus: "\u2296",
  oopf: "\u{1D560}",
  opar: "\u29B7",
  operp: "\u29B9",
  oplus: "\u2295",
  or: "\u2228",
  orarr: "\u21BB",
  ord: "\u2A5D",
  order: "\u2134",
  orderof: "\u2134",
  ordf: "\xAA",
  ordm: "\xBA",
  origof: "\u22B6",
  oror: "\u2A56",
  orslope: "\u2A57",
  orv: "\u2A5B",
  oscr: "\u2134",
  oslash: "\xF8",
  osol: "\u2298",
  otilde: "\xF5",
  otimes: "\u2297",
  otimesas: "\u2A36",
  ouml: "\xF6",
  ovbar: "\u233D",
  par: "\u2225",
  para: "\xB6",
  parallel: "\u2225",
  parsim: "\u2AF3",
  parsl: "\u2AFD",
  part: "\u2202",
  pcy: "\u043F",
  percnt: "%",
  period: ".",
  permil: "\u2030",
  perp: "\u22A5",
  pertenk: "\u2031",
  pfr: "\u{1D52D}",
  phi: "\u03C6",
  phiv: "\u03D5",
  phmmat: "\u2133",
  phone: "\u260E",
  pi: "\u03C0",
  pitchfork: "\u22D4",
  piv: "\u03D6",
  planck: "\u210F",
  planckh: "\u210E",
  plankv: "\u210F",
  plus: "+",
  plusacir: "\u2A23",
  plusb: "\u229E",
  pluscir: "\u2A22",
  plusdo: "\u2214",
  plusdu: "\u2A25",
  pluse: "\u2A72",
  plusmn: "\xB1",
  plussim: "\u2A26",
  plustwo: "\u2A27",
  pm: "\xB1",
  pointint: "\u2A15",
  popf: "\u{1D561}",
  pound: "\xA3",
  pr: "\u227A",
  prE: "\u2AB3",
  prap: "\u2AB7",
  prcue: "\u227C",
  pre: "\u2AAF",
  prec: "\u227A",
  precapprox: "\u2AB7",
  preccurlyeq: "\u227C",
  preceq: "\u2AAF",
  precnapprox: "\u2AB9",
  precneqq: "\u2AB5",
  precnsim: "\u22E8",
  precsim: "\u227E",
  prime: "\u2032",
  primes: "\u2119",
  prnE: "\u2AB5",
  prnap: "\u2AB9",
  prnsim: "\u22E8",
  prod: "\u220F",
  profalar: "\u232E",
  profline: "\u2312",
  profsurf: "\u2313",
  prop: "\u221D",
  propto: "\u221D",
  prsim: "\u227E",
  prurel: "\u22B0",
  pscr: "\u{1D4C5}",
  psi: "\u03C8",
  puncsp: "\u2008",
  qfr: "\u{1D52E}",
  qint: "\u2A0C",
  qopf: "\u{1D562}",
  qprime: "\u2057",
  qscr: "\u{1D4C6}",
  quaternions: "\u210D",
  quatint: "\u2A16",
  quest: "?",
  questeq: "\u225F",
  quot: '"',
  rAarr: "\u21DB",
  rArr: "\u21D2",
  rAtail: "\u291C",
  rBarr: "\u290F",
  rHar: "\u2964",
  race: "\u223D\u0331",
  racute: "\u0155",
  radic: "\u221A",
  raemptyv: "\u29B3",
  rang: "\u27E9",
  rangd: "\u2992",
  range: "\u29A5",
  rangle: "\u27E9",
  raquo: "\xBB",
  rarr: "\u2192",
  rarrap: "\u2975",
  rarrb: "\u21E5",
  rarrbfs: "\u2920",
  rarrc: "\u2933",
  rarrfs: "\u291E",
  rarrhk: "\u21AA",
  rarrlp: "\u21AC",
  rarrpl: "\u2945",
  rarrsim: "\u2974",
  rarrtl: "\u21A3",
  rarrw: "\u219D",
  ratail: "\u291A",
  ratio: "\u2236",
  rationals: "\u211A",
  rbarr: "\u290D",
  rbbrk: "\u2773",
  rbrace: "}",
  rbrack: "]",
  rbrke: "\u298C",
  rbrksld: "\u298E",
  rbrkslu: "\u2990",
  rcaron: "\u0159",
  rcedil: "\u0157",
  rceil: "\u2309",
  rcub: "}",
  rcy: "\u0440",
  rdca: "\u2937",
  rdldhar: "\u2969",
  rdquo: "\u201D",
  rdquor: "\u201D",
  rdsh: "\u21B3",
  real: "\u211C",
  realine: "\u211B",
  realpart: "\u211C",
  reals: "\u211D",
  rect: "\u25AD",
  reg: "\xAE",
  rfisht: "\u297D",
  rfloor: "\u230B",
  rfr: "\u{1D52F}",
  rhard: "\u21C1",
  rharu: "\u21C0",
  rharul: "\u296C",
  rho: "\u03C1",
  rhov: "\u03F1",
  rightarrow: "\u2192",
  rightarrowtail: "\u21A3",
  rightharpoondown: "\u21C1",
  rightharpoonup: "\u21C0",
  rightleftarrows: "\u21C4",
  rightleftharpoons: "\u21CC",
  rightrightarrows: "\u21C9",
  rightsquigarrow: "\u219D",
  rightthreetimes: "\u22CC",
  ring: "\u02DA",
  risingdotseq: "\u2253",
  rlarr: "\u21C4",
  rlhar: "\u21CC",
  rlm: "\u200F",
  rmoust: "\u23B1",
  rmoustache: "\u23B1",
  rnmid: "\u2AEE",
  roang: "\u27ED",
  roarr: "\u21FE",
  robrk: "\u27E7",
  ropar: "\u2986",
  ropf: "\u{1D563}",
  roplus: "\u2A2E",
  rotimes: "\u2A35",
  rpar: ")",
  rpargt: "\u2994",
  rppolint: "\u2A12",
  rrarr: "\u21C9",
  rsaquo: "\u203A",
  rscr: "\u{1D4C7}",
  rsh: "\u21B1",
  rsqb: "]",
  rsquo: "\u2019",
  rsquor: "\u2019",
  rthree: "\u22CC",
  rtimes: "\u22CA",
  rtri: "\u25B9",
  rtrie: "\u22B5",
  rtrif: "\u25B8",
  rtriltri: "\u29CE",
  ruluhar: "\u2968",
  rx: "\u211E",
  sacute: "\u015B",
  sbquo: "\u201A",
  sc: "\u227B",
  scE: "\u2AB4",
  scap: "\u2AB8",
  scaron: "\u0161",
  sccue: "\u227D",
  sce: "\u2AB0",
  scedil: "\u015F",
  scirc: "\u015D",
  scnE: "\u2AB6",
  scnap: "\u2ABA",
  scnsim: "\u22E9",
  scpolint: "\u2A13",
  scsim: "\u227F",
  scy: "\u0441",
  sdot: "\u22C5",
  sdotb: "\u22A1",
  sdote: "\u2A66",
  seArr: "\u21D8",
  searhk: "\u2925",
  searr: "\u2198",
  searrow: "\u2198",
  sect: "\xA7",
  semi: ";",
  seswar: "\u2929",
  setminus: "\u2216",
  setmn: "\u2216",
  sext: "\u2736",
  sfr: "\u{1D530}",
  sfrown: "\u2322",
  sharp: "\u266F",
  shchcy: "\u0449",
  shcy: "\u0448",
  shortmid: "\u2223",
  shortparallel: "\u2225",
  shy: "\xAD",
  sigma: "\u03C3",
  sigmaf: "\u03C2",
  sigmav: "\u03C2",
  sim: "\u223C",
  simdot: "\u2A6A",
  sime: "\u2243",
  simeq: "\u2243",
  simg: "\u2A9E",
  simgE: "\u2AA0",
  siml: "\u2A9D",
  simlE: "\u2A9F",
  simne: "\u2246",
  simplus: "\u2A24",
  simrarr: "\u2972",
  slarr: "\u2190",
  smallsetminus: "\u2216",
  smashp: "\u2A33",
  smeparsl: "\u29E4",
  smid: "\u2223",
  smile: "\u2323",
  smt: "\u2AAA",
  smte: "\u2AAC",
  smtes: "\u2AAC\uFE00",
  softcy: "\u044C",
  sol: "/",
  solb: "\u29C4",
  solbar: "\u233F",
  sopf: "\u{1D564}",
  spades: "\u2660",
  spadesuit: "\u2660",
  spar: "\u2225",
  sqcap: "\u2293",
  sqcaps: "\u2293\uFE00",
  sqcup: "\u2294",
  sqcups: "\u2294\uFE00",
  sqsub: "\u228F",
  sqsube: "\u2291",
  sqsubset: "\u228F",
  sqsubseteq: "\u2291",
  sqsup: "\u2290",
  sqsupe: "\u2292",
  sqsupset: "\u2290",
  sqsupseteq: "\u2292",
  squ: "\u25A1",
  square: "\u25A1",
  squarf: "\u25AA",
  squf: "\u25AA",
  srarr: "\u2192",
  sscr: "\u{1D4C8}",
  ssetmn: "\u2216",
  ssmile: "\u2323",
  sstarf: "\u22C6",
  star: "\u2606",
  starf: "\u2605",
  straightepsilon: "\u03F5",
  straightphi: "\u03D5",
  strns: "\xAF",
  sub: "\u2282",
  subE: "\u2AC5",
  subdot: "\u2ABD",
  sube: "\u2286",
  subedot: "\u2AC3",
  submult: "\u2AC1",
  subnE: "\u2ACB",
  subne: "\u228A",
  subplus: "\u2ABF",
  subrarr: "\u2979",
  subset: "\u2282",
  subseteq: "\u2286",
  subseteqq: "\u2AC5",
  subsetneq: "\u228A",
  subsetneqq: "\u2ACB",
  subsim: "\u2AC7",
  subsub: "\u2AD5",
  subsup: "\u2AD3",
  succ: "\u227B",
  succapprox: "\u2AB8",
  succcurlyeq: "\u227D",
  succeq: "\u2AB0",
  succnapprox: "\u2ABA",
  succneqq: "\u2AB6",
  succnsim: "\u22E9",
  succsim: "\u227F",
  sum: "\u2211",
  sung: "\u266A",
  sup1: "\xB9",
  sup2: "\xB2",
  sup3: "\xB3",
  sup: "\u2283",
  supE: "\u2AC6",
  supdot: "\u2ABE",
  supdsub: "\u2AD8",
  supe: "\u2287",
  supedot: "\u2AC4",
  suphsol: "\u27C9",
  suphsub: "\u2AD7",
  suplarr: "\u297B",
  supmult: "\u2AC2",
  supnE: "\u2ACC",
  supne: "\u228B",
  supplus: "\u2AC0",
  supset: "\u2283",
  supseteq: "\u2287",
  supseteqq: "\u2AC6",
  supsetneq: "\u228B",
  supsetneqq: "\u2ACC",
  supsim: "\u2AC8",
  supsub: "\u2AD4",
  supsup: "\u2AD6",
  swArr: "\u21D9",
  swarhk: "\u2926",
  swarr: "\u2199",
  swarrow: "\u2199",
  swnwar: "\u292A",
  szlig: "\xDF",
  target: "\u2316",
  tau: "\u03C4",
  tbrk: "\u23B4",
  tcaron: "\u0165",
  tcedil: "\u0163",
  tcy: "\u0442",
  tdot: "\u20DB",
  telrec: "\u2315",
  tfr: "\u{1D531}",
  there4: "\u2234",
  therefore: "\u2234",
  theta: "\u03B8",
  thetasym: "\u03D1",
  thetav: "\u03D1",
  thickapprox: "\u2248",
  thicksim: "\u223C",
  thinsp: "\u2009",
  thkap: "\u2248",
  thksim: "\u223C",
  thorn: "\xFE",
  tilde: "\u02DC",
  times: "\xD7",
  timesb: "\u22A0",
  timesbar: "\u2A31",
  timesd: "\u2A30",
  tint: "\u222D",
  toea: "\u2928",
  top: "\u22A4",
  topbot: "\u2336",
  topcir: "\u2AF1",
  topf: "\u{1D565}",
  topfork: "\u2ADA",
  tosa: "\u2929",
  tprime: "\u2034",
  trade: "\u2122",
  triangle: "\u25B5",
  triangledown: "\u25BF",
  triangleleft: "\u25C3",
  trianglelefteq: "\u22B4",
  triangleq: "\u225C",
  triangleright: "\u25B9",
  trianglerighteq: "\u22B5",
  tridot: "\u25EC",
  trie: "\u225C",
  triminus: "\u2A3A",
  triplus: "\u2A39",
  trisb: "\u29CD",
  tritime: "\u2A3B",
  trpezium: "\u23E2",
  tscr: "\u{1D4C9}",
  tscy: "\u0446",
  tshcy: "\u045B",
  tstrok: "\u0167",
  twixt: "\u226C",
  twoheadleftarrow: "\u219E",
  twoheadrightarrow: "\u21A0",
  uArr: "\u21D1",
  uHar: "\u2963",
  uacute: "\xFA",
  uarr: "\u2191",
  ubrcy: "\u045E",
  ubreve: "\u016D",
  ucirc: "\xFB",
  ucy: "\u0443",
  udarr: "\u21C5",
  udblac: "\u0171",
  udhar: "\u296E",
  ufisht: "\u297E",
  ufr: "\u{1D532}",
  ugrave: "\xF9",
  uharl: "\u21BF",
  uharr: "\u21BE",
  uhblk: "\u2580",
  ulcorn: "\u231C",
  ulcorner: "\u231C",
  ulcrop: "\u230F",
  ultri: "\u25F8",
  umacr: "\u016B",
  uml: "\xA8",
  uogon: "\u0173",
  uopf: "\u{1D566}",
  uparrow: "\u2191",
  updownarrow: "\u2195",
  upharpoonleft: "\u21BF",
  upharpoonright: "\u21BE",
  uplus: "\u228E",
  upsi: "\u03C5",
  upsih: "\u03D2",
  upsilon: "\u03C5",
  upuparrows: "\u21C8",
  urcorn: "\u231D",
  urcorner: "\u231D",
  urcrop: "\u230E",
  uring: "\u016F",
  urtri: "\u25F9",
  uscr: "\u{1D4CA}",
  utdot: "\u22F0",
  utilde: "\u0169",
  utri: "\u25B5",
  utrif: "\u25B4",
  uuarr: "\u21C8",
  uuml: "\xFC",
  uwangle: "\u29A7",
  vArr: "\u21D5",
  vBar: "\u2AE8",
  vBarv: "\u2AE9",
  vDash: "\u22A8",
  vangrt: "\u299C",
  varepsilon: "\u03F5",
  varkappa: "\u03F0",
  varnothing: "\u2205",
  varphi: "\u03D5",
  varpi: "\u03D6",
  varpropto: "\u221D",
  varr: "\u2195",
  varrho: "\u03F1",
  varsigma: "\u03C2",
  varsubsetneq: "\u228A\uFE00",
  varsubsetneqq: "\u2ACB\uFE00",
  varsupsetneq: "\u228B\uFE00",
  varsupsetneqq: "\u2ACC\uFE00",
  vartheta: "\u03D1",
  vartriangleleft: "\u22B2",
  vartriangleright: "\u22B3",
  vcy: "\u0432",
  vdash: "\u22A2",
  vee: "\u2228",
  veebar: "\u22BB",
  veeeq: "\u225A",
  vellip: "\u22EE",
  verbar: "|",
  vert: "|",
  vfr: "\u{1D533}",
  vltri: "\u22B2",
  vnsub: "\u2282\u20D2",
  vnsup: "\u2283\u20D2",
  vopf: "\u{1D567}",
  vprop: "\u221D",
  vrtri: "\u22B3",
  vscr: "\u{1D4CB}",
  vsubnE: "\u2ACB\uFE00",
  vsubne: "\u228A\uFE00",
  vsupnE: "\u2ACC\uFE00",
  vsupne: "\u228B\uFE00",
  vzigzag: "\u299A",
  wcirc: "\u0175",
  wedbar: "\u2A5F",
  wedge: "\u2227",
  wedgeq: "\u2259",
  weierp: "\u2118",
  wfr: "\u{1D534}",
  wopf: "\u{1D568}",
  wp: "\u2118",
  wr: "\u2240",
  wreath: "\u2240",
  wscr: "\u{1D4CC}",
  xcap: "\u22C2",
  xcirc: "\u25EF",
  xcup: "\u22C3",
  xdtri: "\u25BD",
  xfr: "\u{1D535}",
  xhArr: "\u27FA",
  xharr: "\u27F7",
  xi: "\u03BE",
  xlArr: "\u27F8",
  xlarr: "\u27F5",
  xmap: "\u27FC",
  xnis: "\u22FB",
  xodot: "\u2A00",
  xopf: "\u{1D569}",
  xoplus: "\u2A01",
  xotime: "\u2A02",
  xrArr: "\u27F9",
  xrarr: "\u27F6",
  xscr: "\u{1D4CD}",
  xsqcup: "\u2A06",
  xuplus: "\u2A04",
  xutri: "\u25B3",
  xvee: "\u22C1",
  xwedge: "\u22C0",
  yacute: "\xFD",
  yacy: "\u044F",
  ycirc: "\u0177",
  ycy: "\u044B",
  yen: "\xA5",
  yfr: "\u{1D536}",
  yicy: "\u0457",
  yopf: "\u{1D56A}",
  yscr: "\u{1D4CE}",
  yucy: "\u044E",
  yuml: "\xFF",
  zacute: "\u017A",
  zcaron: "\u017E",
  zcy: "\u0437",
  zdot: "\u017C",
  zeetrf: "\u2128",
  zeta: "\u03B6",
  zfr: "\u{1D537}",
  zhcy: "\u0436",
  zigrarr: "\u21DD",
  zopf: "\u{1D56B}",
  zscr: "\u{1D4CF}",
  zwj: "\u200D",
  zwnj: "\u200C"
};

var own = {}.hasOwnProperty;
function decodeNamedCharacterReference(value) {
  return own.call(characterEntities, value) ? characterEntities[value] : false;
}

function decodeNumericCharacterReference(value, base7) {
  const code3 = Number.parseInt(value, base7);
  if (
    code3 < 9 || code3 === 11 || code3 > 13 && code3 < 32 ||
    code3 > 126 && code3 < 160 ||
    code3 > 55295 && code3 < 57344 ||
    code3 > 64975 && code3 < 65008 ||
    (code3 & 65535) === 65535 || (code3 & 65535) === 65534 ||
    code3 > 1114111
  ) {
    return "\uFFFD";
  }
  return String.fromCodePoint(code3);
}

var characterEscapeOrReference = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function decodeString(value) {
  return value.replace(characterEscapeOrReference, decode2);
}
function decode2($0, $1, $2) {
  if ($1) {
    return $1;
  }
  const head = $2.charCodeAt(0);
  if (head === 35) {
    const head2 = $2.charCodeAt(1);
    const hex = head2 === 120 || head2 === 88;
    return decodeNumericCharacterReference($2.slice(hex ? 2 : 1), hex ? 16 : 10);
  }
  return decodeNamedCharacterReference($2) || $0;
}

function gfmTableFromMarkdown() {
  return {
    enter: {
      table: enterTable,
      tableData: enterCell,
      tableHeader: enterCell,
      tableRow: enterRow
    },
    exit: {
      codeText: exitCodeText,
      table: exitTable,
      tableData: exit,
      tableHeader: exit,
      tableRow: exit
    }
  };
}
function enterTable(token) {
  const align = token._align;
  ok(align, "expected `_align` on table");
  this.enter(
    {
      type: "table",
      align: align.map(function(d) {
        return d === "none" ? null : d;
      }),
      children: []
    },
    token
  );
  this.data.inTable = true;
}
function exitTable(token) {
  this.exit(token);
  this.data.inTable = void 0;
}
function enterRow(token) {
  this.enter({ type: "tableRow", children: [] }, token);
}
function exit(token) {
  this.exit(token);
}
function enterCell(token) {
  this.enter({ type: "tableCell", children: [] }, token);
}
function exitCodeText(token) {
  let value = this.resume();
  if (this.data.inTable) {
    value = value.replace(/\\([\\|])/g, replace);
  }
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "inlineCode");
  node2.value = value;
  this.exit(token);
}
function replace($0, $1) {
  return $1 === "|" ? $1 : $0;
}
function gfmTableToMarkdown(options) {
  const settings = options || {};
  const padding = settings.tableCellPadding;
  const alignDelimiters = settings.tablePipeAlign;
  const stringLength = settings.stringLength;
  const around = padding ? " " : "|";
  return {
    unsafe: [
      { character: "\r", inConstruct: "tableCell" },
      { character: "\n", inConstruct: "tableCell" },
      { atBreak: true, character: "|", after: "[	 :-]" },
      { character: "|", inConstruct: "tableCell" },
      { atBreak: true, character: ":", after: "-" },
      { atBreak: true, character: "-", after: "[:|-]" }
    ],
    handlers: {
      inlineCode: inlineCodeWithTable,
      table: handleTable,
      tableCell: handleTableCell,
      tableRow: handleTableRow
    }
  };
  function handleTable(node2, _, state, info) {
    return serializeData(handleTableAsData(node2, state, info), node2.align);
  }
  function handleTableRow(node2, _, state, info) {
    const row = handleTableRowAsData(node2, state, info);
    const value = serializeData([row]);
    return value.slice(0, value.indexOf("\n"));
  }
  function handleTableCell(node2, _, state, info) {
    const exit3 = state.enter("tableCell");
    const subexit = state.enter("phrasing");
    const value = state.containerPhrasing(node2, {
      ...info,
      before: around,
      after: around
    });
    subexit();
    exit3();
    return value;
  }
  function serializeData(matrix, align) {
    return markdownTable(matrix, {
      align,
      alignDelimiters,
      padding,
      stringLength
    });
  }
  function handleTableAsData(node2, state, info) {
    const children = node2.children;
    let index2 = -1;
    const result = [];
    const subexit = state.enter("table");
    while (++index2 < children.length) {
      result[index2] = handleTableRowAsData(children[index2], state, info);
    }
    subexit();
    return result;
  }
  function handleTableRowAsData(node2, state, info) {
    const children = node2.children;
    let index2 = -1;
    const result = [];
    const subexit = state.enter("tableRow");
    while (++index2 < children.length) {
      result[index2] = handleTableCell(children[index2], node2, state, info);
    }
    subexit();
    return result;
  }
  function inlineCodeWithTable(node2, parent, state) {
    let value = handle.inlineCode(node2, parent, state);
    if (state.stack.includes("tableCell")) {
      value = value.replace(/\|/g, "\\$&");
    }
    return value;
  }
}

function gfmTaskListItemFromMarkdown() {
  return {
    exit: {
      taskListCheckValueChecked: exitCheck,
      taskListCheckValueUnchecked: exitCheck,
      paragraph: exitParagraphWithTaskListItem
    }
  };
}
function gfmTaskListItemToMarkdown() {
  return {
    unsafe: [{ atBreak: true, character: "-", after: "[:|-]" }],
    handlers: { listItem: listItemWithTaskListItem }
  };
}
function exitCheck(token) {
  const node2 = this.stack[this.stack.length - 2];
  ok(node2.type === "listItem");
  node2.checked = token.type === "taskListCheckValueChecked";
}
function exitParagraphWithTaskListItem(token) {
  const parent = this.stack[this.stack.length - 2];
  if (parent && parent.type === "listItem" && typeof parent.checked === "boolean") {
    const node2 = this.stack[this.stack.length - 1];
    ok(node2.type === "paragraph");
    const head = node2.children[0];
    if (head && head.type === "text") {
      const siblings = parent.children;
      let index2 = -1;
      let firstParaghraph;
      while (++index2 < siblings.length) {
        const sibling = siblings[index2];
        if (sibling.type === "paragraph") {
          firstParaghraph = sibling;
          break;
        }
      }
      if (firstParaghraph === node2) {
        head.value = head.value.slice(1);
        if (head.value.length === 0) {
          node2.children.shift();
        } else if (node2.position && head.position && typeof head.position.start.offset === "number") {
          head.position.start.column++;
          head.position.start.offset++;
          node2.position.start = Object.assign({}, head.position.start);
        }
      }
    }
  }
  this.exit(token);
}
function listItemWithTaskListItem(node2, parent, state, info) {
  const head = node2.children[0];
  const checkable = typeof node2.checked === "boolean" && head && head.type === "paragraph";
  const checkbox = "[" + (node2.checked ? "x" : " ") + "] ";
  const tracker = state.createTracker(info);
  if (checkable) {
    tracker.move(checkbox);
  }
  let value = handle.listItem(node2, parent, state, {
    ...info,
    ...tracker.current()
  });
  if (checkable) {
    value = value.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, check2);
  }
  return value;
  function check2($0) {
    return $0 + checkbox;
  }
}

function gfmFromMarkdown() {
  return [
    gfmAutolinkLiteralFromMarkdown(),
    gfmFootnoteFromMarkdown(),
    gfmStrikethroughFromMarkdown(),
    gfmTableFromMarkdown(),
    gfmTaskListItemFromMarkdown()
  ];
}
function gfmToMarkdown(options) {
  return {
    extensions: [
      gfmAutolinkLiteralToMarkdown(),
      gfmFootnoteToMarkdown(options),
      gfmStrikethroughToMarkdown(),
      gfmTableToMarkdown(options),
      gfmTaskListItemToMarkdown()
    ]
  };
}

function splice(list3, start, remove, items) {
  const end = list3.length;
  let chunkStart = 0;
  let parameters;
  if (start < 0) {
    start = -start > end ? 0 : end + start;
  } else {
    start = start > end ? end : start;
  }
  remove = remove > 0 ? remove : 0;
  if (items.length < 1e4) {
    parameters = Array.from(items);
    parameters.unshift(start, remove);
    list3.splice(...parameters);
  } else {
    if (remove) list3.splice(start, remove);
    while (chunkStart < items.length) {
      parameters = items.slice(chunkStart, chunkStart + 1e4);
      parameters.unshift(start, 0);
      list3.splice(...parameters);
      chunkStart += 1e4;
      start += 1e4;
    }
  }
}
function push(list3, items) {
  if (list3.length > 0) {
    splice(list3, list3.length, 0, items);
    return list3;
  }
  return items;
}

var hasOwnProperty = {}.hasOwnProperty;
function combineExtensions(extensions) {
  const all2 = {};
  let index2 = -1;
  while (++index2 < extensions.length) {
    syntaxExtension(all2, extensions[index2]);
  }
  return all2;
}
function syntaxExtension(all2, extension2) {
  let hook;
  for (hook in extension2) {
    const maybe = hasOwnProperty.call(all2, hook) ? all2[hook] : void 0;
    const left = maybe || (all2[hook] = {});
    const right = extension2[hook];
    let code3;
    if (right) {
      for (code3 in right) {
        if (!hasOwnProperty.call(left, code3)) left[code3] = [];
        const value = right[code3];
        constructs(
          left[code3],
          Array.isArray(value) ? value : value ? [value] : []
        );
      }
    }
  }
}
function constructs(existing, list3) {
  let index2 = -1;
  const before = [];
  while (++index2 < list3.length) {
    ;
    (list3[index2].add === "after" ? existing : before).push(list3[index2]);
  }
  splice(existing, 0, 0, before);
}

var wwwPrefix = {
  tokenize: tokenizeWwwPrefix,
  partial: true
};
var domain = {
  tokenize: tokenizeDomain,
  partial: true
};
var path = {
  tokenize: tokenizePath,
  partial: true
};
var trail = {
  tokenize: tokenizeTrail,
  partial: true
};
var emailDomainDotTrail = {
  tokenize: tokenizeEmailDomainDotTrail,
  partial: true
};
var wwwAutolink = {
  name: "wwwAutolink",
  tokenize: tokenizeWwwAutolink,
  previous: previousWww
};
var protocolAutolink = {
  name: "protocolAutolink",
  tokenize: tokenizeProtocolAutolink,
  previous: previousProtocol
};
var emailAutolink = {
  name: "emailAutolink",
  tokenize: tokenizeEmailAutolink,
  previous: previousEmail
};
var text3 = {};
function gfmAutolinkLiteral() {
  return {
    text: text3
  };
}
var code2 = 48;
while (code2 < 123) {
  text3[code2] = emailAutolink;
  code2++;
  if (code2 === 58) code2 = 65;
  else if (code2 === 91) code2 = 97;
}
text3[43] = emailAutolink;
text3[45] = emailAutolink;
text3[46] = emailAutolink;
text3[95] = emailAutolink;
text3[72] = [emailAutolink, protocolAutolink];
text3[104] = [emailAutolink, protocolAutolink];
text3[87] = [emailAutolink, wwwAutolink];
text3[119] = [emailAutolink, wwwAutolink];
function tokenizeEmailAutolink(effects, ok3, nok) {
  const self = this;
  let dot;
  let data;
  return start;
  function start(code3) {
    if (!gfmAtext(code3) || !previousEmail.call(self, self.previous) || previousUnbalanced(self.events)) {
      return nok(code3);
    }
    effects.enter("literalAutolink");
    effects.enter("literalAutolinkEmail");
    return atext(code3);
  }
  function atext(code3) {
    if (gfmAtext(code3)) {
      effects.consume(code3);
      return atext;
    }
    if (code3 === 64) {
      effects.consume(code3);
      return emailDomain;
    }
    return nok(code3);
  }
  function emailDomain(code3) {
    if (code3 === 46) {
      return effects.check(emailDomainDotTrail, emailDomainAfter, emailDomainDot)(code3);
    }
    if (code3 === 45 || code3 === 95 || asciiAlphanumeric(code3)) {
      data = true;
      effects.consume(code3);
      return emailDomain;
    }
    return emailDomainAfter(code3);
  }
  function emailDomainDot(code3) {
    effects.consume(code3);
    dot = true;
    return emailDomain;
  }
  function emailDomainAfter(code3) {
    if (data && dot && asciiAlpha(self.previous)) {
      effects.exit("literalAutolinkEmail");
      effects.exit("literalAutolink");
      return ok3(code3);
    }
    return nok(code3);
  }
}
function tokenizeWwwAutolink(effects, ok3, nok) {
  const self = this;
  return wwwStart;
  function wwwStart(code3) {
    if (code3 !== 87 && code3 !== 119 || !previousWww.call(self, self.previous) || previousUnbalanced(self.events)) {
      return nok(code3);
    }
    effects.enter("literalAutolink");
    effects.enter("literalAutolinkWww");
    return effects.check(wwwPrefix, effects.attempt(domain, effects.attempt(path, wwwAfter), nok), nok)(code3);
  }
  function wwwAfter(code3) {
    effects.exit("literalAutolinkWww");
    effects.exit("literalAutolink");
    return ok3(code3);
  }
}
function tokenizeProtocolAutolink(effects, ok3, nok) {
  const self = this;
  let buffer = "";
  let seen = false;
  return protocolStart;
  function protocolStart(code3) {
    if ((code3 === 72 || code3 === 104) && previousProtocol.call(self, self.previous) && !previousUnbalanced(self.events)) {
      effects.enter("literalAutolink");
      effects.enter("literalAutolinkHttp");
      buffer += String.fromCodePoint(code3);
      effects.consume(code3);
      return protocolPrefixInside;
    }
    return nok(code3);
  }
  function protocolPrefixInside(code3) {
    if (asciiAlpha(code3) && buffer.length < 5) {
      buffer += String.fromCodePoint(code3);
      effects.consume(code3);
      return protocolPrefixInside;
    }
    if (code3 === 58) {
      const protocol = buffer.toLowerCase();
      if (protocol === "http" || protocol === "https") {
        effects.consume(code3);
        return protocolSlashesInside;
      }
    }
    return nok(code3);
  }
  function protocolSlashesInside(code3) {
    if (code3 === 47) {
      effects.consume(code3);
      if (seen) {
        return afterProtocol;
      }
      seen = true;
      return protocolSlashesInside;
    }
    return nok(code3);
  }
  function afterProtocol(code3) {
    return code3 === null || asciiControl(code3) || markdownLineEndingOrSpace(code3) || unicodeWhitespace(code3) || unicodePunctuation(code3) ? nok(code3) : effects.attempt(domain, effects.attempt(path, protocolAfter), nok)(code3);
  }
  function protocolAfter(code3) {
    effects.exit("literalAutolinkHttp");
    effects.exit("literalAutolink");
    return ok3(code3);
  }
}
function tokenizeWwwPrefix(effects, ok3, nok) {
  let size = 0;
  return wwwPrefixInside;
  function wwwPrefixInside(code3) {
    if ((code3 === 87 || code3 === 119) && size < 3) {
      size++;
      effects.consume(code3);
      return wwwPrefixInside;
    }
    if (code3 === 46 && size === 3) {
      effects.consume(code3);
      return wwwPrefixAfter;
    }
    return nok(code3);
  }
  function wwwPrefixAfter(code3) {
    return code3 === null ? nok(code3) : ok3(code3);
  }
}
function tokenizeDomain(effects, ok3, nok) {
  let underscoreInLastSegment;
  let underscoreInLastLastSegment;
  let seen;
  return domainInside;
  function domainInside(code3) {
    if (code3 === 46 || code3 === 95) {
      return effects.check(trail, domainAfter, domainAtPunctuation)(code3);
    }
    if (code3 === null || markdownLineEndingOrSpace(code3) || unicodeWhitespace(code3) || code3 !== 45 && unicodePunctuation(code3)) {
      return domainAfter(code3);
    }
    seen = true;
    effects.consume(code3);
    return domainInside;
  }
  function domainAtPunctuation(code3) {
    if (code3 === 95) {
      underscoreInLastSegment = true;
    } else {
      underscoreInLastLastSegment = underscoreInLastSegment;
      underscoreInLastSegment = void 0;
    }
    effects.consume(code3);
    return domainInside;
  }
  function domainAfter(code3) {
    if (underscoreInLastLastSegment || underscoreInLastSegment || !seen) {
      return nok(code3);
    }
    return ok3(code3);
  }
}
function tokenizePath(effects, ok3) {
  let sizeOpen = 0;
  let sizeClose = 0;
  return pathInside;
  function pathInside(code3) {
    if (code3 === 40) {
      sizeOpen++;
      effects.consume(code3);
      return pathInside;
    }
    if (code3 === 41 && sizeClose < sizeOpen) {
      return pathAtPunctuation(code3);
    }
    if (code3 === 33 || code3 === 34 || code3 === 38 || code3 === 39 || code3 === 41 || code3 === 42 || code3 === 44 || code3 === 46 || code3 === 58 || code3 === 59 || code3 === 60 || code3 === 63 || code3 === 93 || code3 === 95 || code3 === 126) {
      return effects.check(trail, ok3, pathAtPunctuation)(code3);
    }
    if (code3 === null || markdownLineEndingOrSpace(code3) || unicodeWhitespace(code3)) {
      return ok3(code3);
    }
    effects.consume(code3);
    return pathInside;
  }
  function pathAtPunctuation(code3) {
    if (code3 === 41) {
      sizeClose++;
    }
    effects.consume(code3);
    return pathInside;
  }
}
function tokenizeTrail(effects, ok3, nok) {
  return trail2;
  function trail2(code3) {
    if (code3 === 33 || code3 === 34 || code3 === 39 || code3 === 41 || code3 === 42 || code3 === 44 || code3 === 46 || code3 === 58 || code3 === 59 || code3 === 63 || code3 === 95 || code3 === 126) {
      effects.consume(code3);
      return trail2;
    }
    if (code3 === 38) {
      effects.consume(code3);
      return trailCharacterReferenceStart;
    }
    if (code3 === 93) {
      effects.consume(code3);
      return trailBracketAfter;
    }
    if (
      code3 === 60 ||
      code3 === null || markdownLineEndingOrSpace(code3) || unicodeWhitespace(code3)
    ) {
      return ok3(code3);
    }
    return nok(code3);
  }
  function trailBracketAfter(code3) {
    if (code3 === null || code3 === 40 || code3 === 91 || markdownLineEndingOrSpace(code3) || unicodeWhitespace(code3)) {
      return ok3(code3);
    }
    return trail2(code3);
  }
  function trailCharacterReferenceStart(code3) {
    return asciiAlpha(code3) ? trailCharacterReferenceInside(code3) : nok(code3);
  }
  function trailCharacterReferenceInside(code3) {
    if (code3 === 59) {
      effects.consume(code3);
      return trail2;
    }
    if (asciiAlpha(code3)) {
      effects.consume(code3);
      return trailCharacterReferenceInside;
    }
    return nok(code3);
  }
}
function tokenizeEmailDomainDotTrail(effects, ok3, nok) {
  return start;
  function start(code3) {
    effects.consume(code3);
    return after;
  }
  function after(code3) {
    return asciiAlphanumeric(code3) ? nok(code3) : ok3(code3);
  }
}
function previousWww(code3) {
  return code3 === null || code3 === 40 || code3 === 42 || code3 === 95 || code3 === 91 || code3 === 93 || code3 === 126 || markdownLineEndingOrSpace(code3);
}
function previousProtocol(code3) {
  return !asciiAlpha(code3);
}
function previousEmail(code3) {
  return !(code3 === 47 || gfmAtext(code3));
}
function gfmAtext(code3) {
  return code3 === 43 || code3 === 45 || code3 === 46 || code3 === 95 || asciiAlphanumeric(code3);
}
function previousUnbalanced(events) {
  let index2 = events.length;
  let result = false;
  while (index2--) {
    const token = events[index2][1];
    if ((token.type === "labelLink" || token.type === "labelImage") && !token._balanced) {
      result = true;
      break;
    }
    if (token._gfmAutolinkLiteralWalkedInto) {
      result = false;
      break;
    }
  }
  if (events.length > 0 && !result) {
    events[events.length - 1][1]._gfmAutolinkLiteralWalkedInto = true;
  }
  return result;
}

function resolveAll(constructs2, events, context) {
  const called = [];
  let index2 = -1;
  while (++index2 < constructs2.length) {
    const resolve3 = constructs2[index2].resolveAll;
    if (resolve3 && !called.includes(resolve3)) {
      events = resolve3(events, context);
      called.push(resolve3);
    }
  }
  return events;
}

var attention = {
  name: "attention",
  resolveAll: resolveAllAttention,
  tokenize: tokenizeAttention
};
function resolveAllAttention(events, context) {
  let index2 = -1;
  let open;
  let group;
  let text6;
  let openingSequence;
  let closingSequence;
  let use;
  let nextEvents;
  let offset;
  while (++index2 < events.length) {
    if (events[index2][0] === "enter" && events[index2][1].type === "attentionSequence" && events[index2][1]._close) {
      open = index2;
      while (open--) {
        if (events[open][0] === "exit" && events[open][1].type === "attentionSequence" && events[open][1]._open &&
        context.sliceSerialize(events[open][1]).charCodeAt(0) === context.sliceSerialize(events[index2][1]).charCodeAt(0)) {
          if ((events[open][1]._close || events[index2][1]._open) && (events[index2][1].end.offset - events[index2][1].start.offset) % 3 && !((events[open][1].end.offset - events[open][1].start.offset + events[index2][1].end.offset - events[index2][1].start.offset) % 3)) {
            continue;
          }
          use = events[open][1].end.offset - events[open][1].start.offset > 1 && events[index2][1].end.offset - events[index2][1].start.offset > 1 ? 2 : 1;
          const start = {
            ...events[open][1].end
          };
          const end = {
            ...events[index2][1].start
          };
          movePoint(start, -use);
          movePoint(end, use);
          openingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start,
            end: {
              ...events[open][1].end
            }
          };
          closingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start: {
              ...events[index2][1].start
            },
            end
          };
          text6 = {
            type: use > 1 ? "strongText" : "emphasisText",
            start: {
              ...events[open][1].end
            },
            end: {
              ...events[index2][1].start
            }
          };
          group = {
            type: use > 1 ? "strong" : "emphasis",
            start: {
              ...openingSequence.start
            },
            end: {
              ...closingSequence.end
            }
          };
          events[open][1].end = {
            ...openingSequence.start
          };
          events[index2][1].start = {
            ...closingSequence.end
          };
          nextEvents = [];
          if (events[open][1].end.offset - events[open][1].start.offset) {
            nextEvents = push(nextEvents, [["enter", events[open][1], context], ["exit", events[open][1], context]]);
          }
          nextEvents = push(nextEvents, [["enter", group, context], ["enter", openingSequence, context], ["exit", openingSequence, context], ["enter", text6, context]]);
          nextEvents = push(nextEvents, resolveAll(context.parser.constructs.insideSpan.null, events.slice(open + 1, index2), context));
          nextEvents = push(nextEvents, [["exit", text6, context], ["enter", closingSequence, context], ["exit", closingSequence, context], ["exit", group, context]]);
          if (events[index2][1].end.offset - events[index2][1].start.offset) {
            offset = 2;
            nextEvents = push(nextEvents, [["enter", events[index2][1], context], ["exit", events[index2][1], context]]);
          } else {
            offset = 0;
          }
          splice(events, open - 1, index2 - open + 3, nextEvents);
          index2 = open + nextEvents.length - offset - 2;
          break;
        }
      }
    }
  }
  index2 = -1;
  while (++index2 < events.length) {
    if (events[index2][1].type === "attentionSequence") {
      events[index2][1].type = "data";
    }
  }
  return events;
}
function tokenizeAttention(effects, ok3) {
  const attentionMarkers2 = this.parser.constructs.attentionMarkers.null;
  const previous3 = this.previous;
  const before = classifyCharacter(previous3);
  let marker;
  return start;
  function start(code3) {
    marker = code3;
    effects.enter("attentionSequence");
    return inside(code3);
  }
  function inside(code3) {
    if (code3 === marker) {
      effects.consume(code3);
      return inside;
    }
    const token = effects.exit("attentionSequence");
    const after = classifyCharacter(code3);
    const open = !after || after === 2 && before || attentionMarkers2.includes(code3);
    const close = !before || before === 2 && after || attentionMarkers2.includes(previous3);
    token._open = Boolean(marker === 42 ? open : open && (before || !close));
    token._close = Boolean(marker === 42 ? close : close && (after || !open));
    return ok3(code3);
  }
}
function movePoint(point3, offset) {
  point3.column += offset;
  point3.offset += offset;
  point3._bufferIndex += offset;
}

var autolink = {
  name: "autolink",
  tokenize: tokenizeAutolink
};
function tokenizeAutolink(effects, ok3, nok) {
  let size = 0;
  return start;
  function start(code3) {
    effects.enter("autolink");
    effects.enter("autolinkMarker");
    effects.consume(code3);
    effects.exit("autolinkMarker");
    effects.enter("autolinkProtocol");
    return open;
  }
  function open(code3) {
    if (asciiAlpha(code3)) {
      effects.consume(code3);
      return schemeOrEmailAtext;
    }
    if (code3 === 64) {
      return nok(code3);
    }
    return emailAtext(code3);
  }
  function schemeOrEmailAtext(code3) {
    if (code3 === 43 || code3 === 45 || code3 === 46 || asciiAlphanumeric(code3)) {
      size = 1;
      return schemeInsideOrEmailAtext(code3);
    }
    return emailAtext(code3);
  }
  function schemeInsideOrEmailAtext(code3) {
    if (code3 === 58) {
      effects.consume(code3);
      size = 0;
      return urlInside;
    }
    if ((code3 === 43 || code3 === 45 || code3 === 46 || asciiAlphanumeric(code3)) && size++ < 32) {
      effects.consume(code3);
      return schemeInsideOrEmailAtext;
    }
    size = 0;
    return emailAtext(code3);
  }
  function urlInside(code3) {
    if (code3 === 62) {
      effects.exit("autolinkProtocol");
      effects.enter("autolinkMarker");
      effects.consume(code3);
      effects.exit("autolinkMarker");
      effects.exit("autolink");
      return ok3;
    }
    if (code3 === null || code3 === 32 || code3 === 60 || asciiControl(code3)) {
      return nok(code3);
    }
    effects.consume(code3);
    return urlInside;
  }
  function emailAtext(code3) {
    if (code3 === 64) {
      effects.consume(code3);
      return emailAtSignOrDot;
    }
    if (asciiAtext(code3)) {
      effects.consume(code3);
      return emailAtext;
    }
    return nok(code3);
  }
  function emailAtSignOrDot(code3) {
    return asciiAlphanumeric(code3) ? emailLabel(code3) : nok(code3);
  }
  function emailLabel(code3) {
    if (code3 === 46) {
      effects.consume(code3);
      size = 0;
      return emailAtSignOrDot;
    }
    if (code3 === 62) {
      effects.exit("autolinkProtocol").type = "autolinkEmail";
      effects.enter("autolinkMarker");
      effects.consume(code3);
      effects.exit("autolinkMarker");
      effects.exit("autolink");
      return ok3;
    }
    return emailValue(code3);
  }
  function emailValue(code3) {
    if ((code3 === 45 || asciiAlphanumeric(code3)) && size++ < 63) {
      const next = code3 === 45 ? emailValue : emailLabel;
      effects.consume(code3);
      return next;
    }
    return nok(code3);
  }
}

function factorySpace(effects, ok3, type, max) {
  const limit = max ? max - 1 : Number.POSITIVE_INFINITY;
  let size = 0;
  return start;
  function start(code3) {
    if (markdownSpace(code3)) {
      effects.enter(type);
      return prefix(code3);
    }
    return ok3(code3);
  }
  function prefix(code3) {
    if (markdownSpace(code3) && size++ < limit) {
      effects.consume(code3);
      return prefix;
    }
    effects.exit(type);
    return ok3(code3);
  }
}

var blankLine = {
  partial: true,
  tokenize: tokenizeBlankLine
};
function tokenizeBlankLine(effects, ok3, nok) {
  return start;
  function start(code3) {
    return markdownSpace(code3) ? factorySpace(effects, after, "linePrefix")(code3) : after(code3);
  }
  function after(code3) {
    return code3 === null || markdownLineEnding(code3) ? ok3(code3) : nok(code3);
  }
}

var blockQuote = {
  continuation: {
    tokenize: tokenizeBlockQuoteContinuation
  },
  exit: exit2,
  name: "blockQuote",
  tokenize: tokenizeBlockQuoteStart
};
function tokenizeBlockQuoteStart(effects, ok3, nok) {
  const self = this;
  return start;
  function start(code3) {
    if (code3 === 62) {
      const state = self.containerState;
      if (!state.open) {
        effects.enter("blockQuote", {
          _container: true
        });
        state.open = true;
      }
      effects.enter("blockQuotePrefix");
      effects.enter("blockQuoteMarker");
      effects.consume(code3);
      effects.exit("blockQuoteMarker");
      return after;
    }
    return nok(code3);
  }
  function after(code3) {
    if (markdownSpace(code3)) {
      effects.enter("blockQuotePrefixWhitespace");
      effects.consume(code3);
      effects.exit("blockQuotePrefixWhitespace");
      effects.exit("blockQuotePrefix");
      return ok3;
    }
    effects.exit("blockQuotePrefix");
    return ok3(code3);
  }
}
function tokenizeBlockQuoteContinuation(effects, ok3, nok) {
  const self = this;
  return contStart;
  function contStart(code3) {
    if (markdownSpace(code3)) {
      return factorySpace(effects, contBefore, "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code3);
    }
    return contBefore(code3);
  }
  function contBefore(code3) {
    return effects.attempt(blockQuote, ok3, nok)(code3);
  }
}
function exit2(effects) {
  effects.exit("blockQuote");
}

var characterEscape = {
  name: "characterEscape",
  tokenize: tokenizeCharacterEscape
};
function tokenizeCharacterEscape(effects, ok3, nok) {
  return start;
  function start(code3) {
    effects.enter("characterEscape");
    effects.enter("escapeMarker");
    effects.consume(code3);
    effects.exit("escapeMarker");
    return inside;
  }
  function inside(code3) {
    if (asciiPunctuation(code3)) {
      effects.enter("characterEscapeValue");
      effects.consume(code3);
      effects.exit("characterEscapeValue");
      effects.exit("characterEscape");
      return ok3;
    }
    return nok(code3);
  }
}

var characterReference = {
  name: "characterReference",
  tokenize: tokenizeCharacterReference
};
function tokenizeCharacterReference(effects, ok3, nok) {
  const self = this;
  let size = 0;
  let max;
  let test;
  return start;
  function start(code3) {
    effects.enter("characterReference");
    effects.enter("characterReferenceMarker");
    effects.consume(code3);
    effects.exit("characterReferenceMarker");
    return open;
  }
  function open(code3) {
    if (code3 === 35) {
      effects.enter("characterReferenceMarkerNumeric");
      effects.consume(code3);
      effects.exit("characterReferenceMarkerNumeric");
      return numeric;
    }
    effects.enter("characterReferenceValue");
    max = 31;
    test = asciiAlphanumeric;
    return value(code3);
  }
  function numeric(code3) {
    if (code3 === 88 || code3 === 120) {
      effects.enter("characterReferenceMarkerHexadecimal");
      effects.consume(code3);
      effects.exit("characterReferenceMarkerHexadecimal");
      effects.enter("characterReferenceValue");
      max = 6;
      test = asciiHexDigit;
      return value;
    }
    effects.enter("characterReferenceValue");
    max = 7;
    test = asciiDigit;
    return value(code3);
  }
  function value(code3) {
    if (code3 === 59 && size) {
      const token = effects.exit("characterReferenceValue");
      if (test === asciiAlphanumeric && !decodeNamedCharacterReference(self.sliceSerialize(token))) {
        return nok(code3);
      }
      effects.enter("characterReferenceMarker");
      effects.consume(code3);
      effects.exit("characterReferenceMarker");
      effects.exit("characterReference");
      return ok3;
    }
    if (test(code3) && size++ < max) {
      effects.consume(code3);
      return value;
    }
    return nok(code3);
  }
}

var nonLazyContinuation = {
  partial: true,
  tokenize: tokenizeNonLazyContinuation
};
var codeFenced = {
  concrete: true,
  name: "codeFenced",
  tokenize: tokenizeCodeFenced
};
function tokenizeCodeFenced(effects, ok3, nok) {
  const self = this;
  const closeStart = {
    partial: true,
    tokenize: tokenizeCloseStart
  };
  let initialPrefix = 0;
  let sizeOpen = 0;
  let marker;
  return start;
  function start(code3) {
    return beforeSequenceOpen(code3);
  }
  function beforeSequenceOpen(code3) {
    const tail = self.events[self.events.length - 1];
    initialPrefix = tail && tail[1].type === "linePrefix" ? tail[2].sliceSerialize(tail[1], true).length : 0;
    marker = code3;
    effects.enter("codeFenced");
    effects.enter("codeFencedFence");
    effects.enter("codeFencedFenceSequence");
    return sequenceOpen(code3);
  }
  function sequenceOpen(code3) {
    if (code3 === marker) {
      sizeOpen++;
      effects.consume(code3);
      return sequenceOpen;
    }
    if (sizeOpen < 3) {
      return nok(code3);
    }
    effects.exit("codeFencedFenceSequence");
    return markdownSpace(code3) ? factorySpace(effects, infoBefore, "whitespace")(code3) : infoBefore(code3);
  }
  function infoBefore(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("codeFencedFence");
      return self.interrupt ? ok3(code3) : effects.check(nonLazyContinuation, atNonLazyBreak, after)(code3);
    }
    effects.enter("codeFencedFenceInfo");
    effects.enter("chunkString", {
      contentType: "string"
    });
    return info(code3);
  }
  function info(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceInfo");
      return infoBefore(code3);
    }
    if (markdownSpace(code3)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceInfo");
      return factorySpace(effects, metaBefore, "whitespace")(code3);
    }
    if (code3 === 96 && code3 === marker) {
      return nok(code3);
    }
    effects.consume(code3);
    return info;
  }
  function metaBefore(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      return infoBefore(code3);
    }
    effects.enter("codeFencedFenceMeta");
    effects.enter("chunkString", {
      contentType: "string"
    });
    return meta(code3);
  }
  function meta(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceMeta");
      return infoBefore(code3);
    }
    if (code3 === 96 && code3 === marker) {
      return nok(code3);
    }
    effects.consume(code3);
    return meta;
  }
  function atNonLazyBreak(code3) {
    return effects.attempt(closeStart, after, contentBefore)(code3);
  }
  function contentBefore(code3) {
    effects.enter("lineEnding");
    effects.consume(code3);
    effects.exit("lineEnding");
    return contentStart;
  }
  function contentStart(code3) {
    return initialPrefix > 0 && markdownSpace(code3) ? factorySpace(effects, beforeContentChunk, "linePrefix", initialPrefix + 1)(code3) : beforeContentChunk(code3);
  }
  function beforeContentChunk(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      return effects.check(nonLazyContinuation, atNonLazyBreak, after)(code3);
    }
    effects.enter("codeFlowValue");
    return contentChunk(code3);
  }
  function contentChunk(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("codeFlowValue");
      return beforeContentChunk(code3);
    }
    effects.consume(code3);
    return contentChunk;
  }
  function after(code3) {
    effects.exit("codeFenced");
    return ok3(code3);
  }
  function tokenizeCloseStart(effects2, ok4, nok2) {
    let size = 0;
    return startBefore;
    function startBefore(code3) {
      effects2.enter("lineEnding");
      effects2.consume(code3);
      effects2.exit("lineEnding");
      return start2;
    }
    function start2(code3) {
      effects2.enter("codeFencedFence");
      return markdownSpace(code3) ? factorySpace(effects2, beforeSequenceClose, "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code3) : beforeSequenceClose(code3);
    }
    function beforeSequenceClose(code3) {
      if (code3 === marker) {
        effects2.enter("codeFencedFenceSequence");
        return sequenceClose(code3);
      }
      return nok2(code3);
    }
    function sequenceClose(code3) {
      if (code3 === marker) {
        size++;
        effects2.consume(code3);
        return sequenceClose;
      }
      if (size >= sizeOpen) {
        effects2.exit("codeFencedFenceSequence");
        return markdownSpace(code3) ? factorySpace(effects2, sequenceCloseAfter, "whitespace")(code3) : sequenceCloseAfter(code3);
      }
      return nok2(code3);
    }
    function sequenceCloseAfter(code3) {
      if (code3 === null || markdownLineEnding(code3)) {
        effects2.exit("codeFencedFence");
        return ok4(code3);
      }
      return nok2(code3);
    }
  }
}
function tokenizeNonLazyContinuation(effects, ok3, nok) {
  const self = this;
  return start;
  function start(code3) {
    if (code3 === null) {
      return nok(code3);
    }
    effects.enter("lineEnding");
    effects.consume(code3);
    effects.exit("lineEnding");
    return lineStart;
  }
  function lineStart(code3) {
    return self.parser.lazy[self.now().line] ? nok(code3) : ok3(code3);
  }
}

var codeIndented = {
  name: "codeIndented",
  tokenize: tokenizeCodeIndented
};
var furtherStart = {
  partial: true,
  tokenize: tokenizeFurtherStart
};
function tokenizeCodeIndented(effects, ok3, nok) {
  const self = this;
  return start;
  function start(code3) {
    effects.enter("codeIndented");
    return factorySpace(effects, afterPrefix, "linePrefix", 4 + 1)(code3);
  }
  function afterPrefix(code3) {
    const tail = self.events[self.events.length - 1];
    return tail && tail[1].type === "linePrefix" && tail[2].sliceSerialize(tail[1], true).length >= 4 ? atBreak(code3) : nok(code3);
  }
  function atBreak(code3) {
    if (code3 === null) {
      return after(code3);
    }
    if (markdownLineEnding(code3)) {
      return effects.attempt(furtherStart, atBreak, after)(code3);
    }
    effects.enter("codeFlowValue");
    return inside(code3);
  }
  function inside(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("codeFlowValue");
      return atBreak(code3);
    }
    effects.consume(code3);
    return inside;
  }
  function after(code3) {
    effects.exit("codeIndented");
    return ok3(code3);
  }
}
function tokenizeFurtherStart(effects, ok3, nok) {
  const self = this;
  return furtherStart2;
  function furtherStart2(code3) {
    if (self.parser.lazy[self.now().line]) {
      return nok(code3);
    }
    if (markdownLineEnding(code3)) {
      effects.enter("lineEnding");
      effects.consume(code3);
      effects.exit("lineEnding");
      return furtherStart2;
    }
    return factorySpace(effects, afterPrefix, "linePrefix", 4 + 1)(code3);
  }
  function afterPrefix(code3) {
    const tail = self.events[self.events.length - 1];
    return tail && tail[1].type === "linePrefix" && tail[2].sliceSerialize(tail[1], true).length >= 4 ? ok3(code3) : markdownLineEnding(code3) ? furtherStart2(code3) : nok(code3);
  }
}

var codeText = {
  name: "codeText",
  previous: previous2,
  resolve: resolveCodeText,
  tokenize: tokenizeCodeText
};
function resolveCodeText(events) {
  let tailExitIndex = events.length - 4;
  let headEnterIndex = 3;
  let index2;
  let enter;
  if ((events[headEnterIndex][1].type === "lineEnding" || events[headEnterIndex][1].type === "space") && (events[tailExitIndex][1].type === "lineEnding" || events[tailExitIndex][1].type === "space")) {
    index2 = headEnterIndex;
    while (++index2 < tailExitIndex) {
      if (events[index2][1].type === "codeTextData") {
        events[headEnterIndex][1].type = "codeTextPadding";
        events[tailExitIndex][1].type = "codeTextPadding";
        headEnterIndex += 2;
        tailExitIndex -= 2;
        break;
      }
    }
  }
  index2 = headEnterIndex - 1;
  tailExitIndex++;
  while (++index2 <= tailExitIndex) {
    if (enter === void 0) {
      if (index2 !== tailExitIndex && events[index2][1].type !== "lineEnding") {
        enter = index2;
      }
    } else if (index2 === tailExitIndex || events[index2][1].type === "lineEnding") {
      events[enter][1].type = "codeTextData";
      if (index2 !== enter + 2) {
        events[enter][1].end = events[index2 - 1][1].end;
        events.splice(enter + 2, index2 - enter - 2);
        tailExitIndex -= index2 - enter - 2;
        index2 = enter + 2;
      }
      enter = void 0;
    }
  }
  return events;
}
function previous2(code3) {
  return code3 !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function tokenizeCodeText(effects, ok3, nok) {
  const self = this;
  let sizeOpen = 0;
  let size;
  let token;
  return start;
  function start(code3) {
    effects.enter("codeText");
    effects.enter("codeTextSequence");
    return sequenceOpen(code3);
  }
  function sequenceOpen(code3) {
    if (code3 === 96) {
      effects.consume(code3);
      sizeOpen++;
      return sequenceOpen;
    }
    effects.exit("codeTextSequence");
    return between(code3);
  }
  function between(code3) {
    if (code3 === null) {
      return nok(code3);
    }
    if (code3 === 32) {
      effects.enter("space");
      effects.consume(code3);
      effects.exit("space");
      return between;
    }
    if (code3 === 96) {
      token = effects.enter("codeTextSequence");
      size = 0;
      return sequenceClose(code3);
    }
    if (markdownLineEnding(code3)) {
      effects.enter("lineEnding");
      effects.consume(code3);
      effects.exit("lineEnding");
      return between;
    }
    effects.enter("codeTextData");
    return data(code3);
  }
  function data(code3) {
    if (code3 === null || code3 === 32 || code3 === 96 || markdownLineEnding(code3)) {
      effects.exit("codeTextData");
      return between(code3);
    }
    effects.consume(code3);
    return data;
  }
  function sequenceClose(code3) {
    if (code3 === 96) {
      effects.consume(code3);
      size++;
      return sequenceClose;
    }
    if (size === sizeOpen) {
      effects.exit("codeTextSequence");
      effects.exit("codeText");
      return ok3(code3);
    }
    token.type = "codeTextData";
    return data(code3);
  }
}

var SpliceBuffer = class {
  constructor(initial) {
    this.left = initial ? [...initial] : [];
    this.right = [];
  }
  get(index2) {
    if (index2 < 0 || index2 >= this.left.length + this.right.length) {
      throw new RangeError("Cannot access index `" + index2 + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
    }
    if (index2 < this.left.length) return this.left[index2];
    return this.right[this.right.length - index2 + this.left.length - 1];
  }
  get length() {
    return this.left.length + this.right.length;
  }
  shift() {
    this.setCursor(0);
    return this.right.pop();
  }
  slice(start, end) {
    const stop = end === null || end === void 0 ? Number.POSITIVE_INFINITY : end;
    if (stop < this.left.length) {
      return this.left.slice(start, stop);
    }
    if (start > this.left.length) {
      return this.right.slice(this.right.length - stop + this.left.length, this.right.length - start + this.left.length).reverse();
    }
    return this.left.slice(start).concat(this.right.slice(this.right.length - stop + this.left.length).reverse());
  }
  splice(start, deleteCount, items) {
    const count = deleteCount || 0;
    this.setCursor(Math.trunc(start));
    const removed = this.right.splice(this.right.length - count, Number.POSITIVE_INFINITY);
    if (items) chunkedPush(this.left, items);
    return removed.reverse();
  }
  pop() {
    this.setCursor(Number.POSITIVE_INFINITY);
    return this.left.pop();
  }
  push(item) {
    this.setCursor(Number.POSITIVE_INFINITY);
    this.left.push(item);
  }
  pushMany(items) {
    this.setCursor(Number.POSITIVE_INFINITY);
    chunkedPush(this.left, items);
  }
  unshift(item) {
    this.setCursor(0);
    this.right.push(item);
  }
  unshiftMany(items) {
    this.setCursor(0);
    chunkedPush(this.right, items.reverse());
  }
  setCursor(n) {
    if (n === this.left.length || n > this.left.length && this.right.length === 0 || n < 0 && this.left.length === 0) return;
    if (n < this.left.length) {
      const removed = this.left.splice(n, Number.POSITIVE_INFINITY);
      chunkedPush(this.right, removed.reverse());
    } else {
      const removed = this.right.splice(this.left.length + this.right.length - n, Number.POSITIVE_INFINITY);
      chunkedPush(this.left, removed.reverse());
    }
  }
};
function chunkedPush(list3, right) {
  let chunkStart = 0;
  if (right.length < 1e4) {
    list3.push(...right);
  } else {
    while (chunkStart < right.length) {
      list3.push(...right.slice(chunkStart, chunkStart + 1e4));
      chunkStart += 1e4;
    }
  }
}

function subtokenize(eventsArray) {
  const jumps = {};
  let index2 = -1;
  let event2;
  let lineIndex;
  let otherIndex;
  let otherEvent;
  let parameters;
  let subevents;
  let more;
  const events = new SpliceBuffer(eventsArray);
  while (++index2 < events.length) {
    while (index2 in jumps) {
      index2 = jumps[index2];
    }
    event2 = events.get(index2);
    if (index2 && event2[1].type === "chunkFlow" && events.get(index2 - 1)[1].type === "listItemPrefix") {
      subevents = event2[1]._tokenizer.events;
      otherIndex = 0;
      if (otherIndex < subevents.length && subevents[otherIndex][1].type === "lineEndingBlank") {
        otherIndex += 2;
      }
      if (otherIndex < subevents.length && subevents[otherIndex][1].type === "content") {
        while (++otherIndex < subevents.length) {
          if (subevents[otherIndex][1].type === "content") {
            break;
          }
          if (subevents[otherIndex][1].type === "chunkText") {
            subevents[otherIndex][1]._isInFirstContentOfListItem = true;
            otherIndex++;
          }
        }
      }
    }
    if (event2[0] === "enter") {
      if (event2[1].contentType) {
        Object.assign(jumps, subcontent(events, index2));
        index2 = jumps[index2];
        more = true;
      }
    } else if (event2[1]._container) {
      otherIndex = index2;
      lineIndex = void 0;
      while (otherIndex--) {
        otherEvent = events.get(otherIndex);
        if (otherEvent[1].type === "lineEnding" || otherEvent[1].type === "lineEndingBlank") {
          if (otherEvent[0] === "enter") {
            if (lineIndex) {
              events.get(lineIndex)[1].type = "lineEndingBlank";
            }
            otherEvent[1].type = "lineEnding";
            lineIndex = otherIndex;
          }
        } else if (otherEvent[1].type === "linePrefix" || otherEvent[1].type === "listItemIndent") {
        } else {
          break;
        }
      }
      if (lineIndex) {
        event2[1].end = {
          ...events.get(lineIndex)[1].start
        };
        parameters = events.slice(lineIndex, index2);
        parameters.unshift(event2);
        events.splice(lineIndex, index2 - lineIndex + 1, parameters);
      }
    }
  }
  splice(eventsArray, 0, Number.POSITIVE_INFINITY, events.slice(0));
  return !more;
}
function subcontent(events, eventIndex) {
  const token = events.get(eventIndex)[1];
  const context = events.get(eventIndex)[2];
  let startPosition = eventIndex - 1;
  const startPositions = [];
  let tokenizer = token._tokenizer;
  if (!tokenizer) {
    tokenizer = context.parser[token.contentType](token.start);
    if (token._contentTypeTextTrailing) {
      tokenizer._contentTypeTextTrailing = true;
    }
  }
  const childEvents = tokenizer.events;
  const jumps = [];
  const gaps = {};
  let stream;
  let previous3;
  let index2 = -1;
  let current = token;
  let adjust = 0;
  let start = 0;
  const breaks = [start];
  while (current) {
    while (events.get(++startPosition)[1] !== current) {
    }
    startPositions.push(startPosition);
    if (!current._tokenizer) {
      stream = context.sliceStream(current);
      if (!current.next) {
        stream.push(null);
      }
      if (previous3) {
        tokenizer.defineSkip(current.start);
      }
      if (current._isInFirstContentOfListItem) {
        tokenizer._gfmTasklistFirstContentOfListItem = true;
      }
      tokenizer.write(stream);
      if (current._isInFirstContentOfListItem) {
        tokenizer._gfmTasklistFirstContentOfListItem = void 0;
      }
    }
    previous3 = current;
    current = current.next;
  }
  current = token;
  while (++index2 < childEvents.length) {
    if (
      childEvents[index2][0] === "exit" && childEvents[index2 - 1][0] === "enter" && childEvents[index2][1].type === childEvents[index2 - 1][1].type && childEvents[index2][1].start.line !== childEvents[index2][1].end.line
    ) {
      start = index2 + 1;
      breaks.push(start);
      current._tokenizer = void 0;
      current.previous = void 0;
      current = current.next;
    }
  }
  tokenizer.events = [];
  if (current) {
    current._tokenizer = void 0;
    current.previous = void 0;
  } else {
    breaks.pop();
  }
  index2 = breaks.length;
  while (index2--) {
    const slice = childEvents.slice(breaks[index2], breaks[index2 + 1]);
    const start2 = startPositions.pop();
    jumps.push([start2, start2 + slice.length - 1]);
    events.splice(start2, 2, slice);
  }
  jumps.reverse();
  index2 = -1;
  while (++index2 < jumps.length) {
    gaps[adjust + jumps[index2][0]] = adjust + jumps[index2][1];
    adjust += jumps[index2][1] - jumps[index2][0] - 1;
  }
  return gaps;
}

var content = {
  resolve: resolveContent,
  tokenize: tokenizeContent
};
var continuationConstruct = {
  partial: true,
  tokenize: tokenizeContinuation
};
function resolveContent(events) {
  subtokenize(events);
  return events;
}
function tokenizeContent(effects, ok3) {
  let previous3;
  return chunkStart;
  function chunkStart(code3) {
    effects.enter("content");
    previous3 = effects.enter("chunkContent", {
      contentType: "content"
    });
    return chunkInside(code3);
  }
  function chunkInside(code3) {
    if (code3 === null) {
      return contentEnd(code3);
    }
    if (markdownLineEnding(code3)) {
      return effects.check(continuationConstruct, contentContinue, contentEnd)(code3);
    }
    effects.consume(code3);
    return chunkInside;
  }
  function contentEnd(code3) {
    effects.exit("chunkContent");
    effects.exit("content");
    return ok3(code3);
  }
  function contentContinue(code3) {
    effects.consume(code3);
    effects.exit("chunkContent");
    previous3.next = effects.enter("chunkContent", {
      contentType: "content",
      previous: previous3
    });
    previous3 = previous3.next;
    return chunkInside;
  }
}
function tokenizeContinuation(effects, ok3, nok) {
  const self = this;
  return startLookahead;
  function startLookahead(code3) {
    effects.exit("chunkContent");
    effects.enter("lineEnding");
    effects.consume(code3);
    effects.exit("lineEnding");
    return factorySpace(effects, prefixed, "linePrefix");
  }
  function prefixed(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      return nok(code3);
    }
    const tail = self.events[self.events.length - 1];
    if (!self.parser.constructs.disable.null.includes("codeIndented") && tail && tail[1].type === "linePrefix" && tail[2].sliceSerialize(tail[1], true).length >= 4) {
      return ok3(code3);
    }
    return effects.interrupt(self.parser.constructs.flow, nok, ok3)(code3);
  }
}

function factoryDestination(effects, ok3, nok, type, literalType, literalMarkerType, rawType, stringType, max) {
  const limit = max || Number.POSITIVE_INFINITY;
  let balance = 0;
  return start;
  function start(code3) {
    if (code3 === 60) {
      effects.enter(type);
      effects.enter(literalType);
      effects.enter(literalMarkerType);
      effects.consume(code3);
      effects.exit(literalMarkerType);
      return enclosedBefore;
    }
    if (code3 === null || code3 === 32 || code3 === 41 || asciiControl(code3)) {
      return nok(code3);
    }
    effects.enter(type);
    effects.enter(rawType);
    effects.enter(stringType);
    effects.enter("chunkString", {
      contentType: "string"
    });
    return raw(code3);
  }
  function enclosedBefore(code3) {
    if (code3 === 62) {
      effects.enter(literalMarkerType);
      effects.consume(code3);
      effects.exit(literalMarkerType);
      effects.exit(literalType);
      effects.exit(type);
      return ok3;
    }
    effects.enter(stringType);
    effects.enter("chunkString", {
      contentType: "string"
    });
    return enclosed(code3);
  }
  function enclosed(code3) {
    if (code3 === 62) {
      effects.exit("chunkString");
      effects.exit(stringType);
      return enclosedBefore(code3);
    }
    if (code3 === null || code3 === 60 || markdownLineEnding(code3)) {
      return nok(code3);
    }
    effects.consume(code3);
    return code3 === 92 ? enclosedEscape : enclosed;
  }
  function enclosedEscape(code3) {
    if (code3 === 60 || code3 === 62 || code3 === 92) {
      effects.consume(code3);
      return enclosed;
    }
    return enclosed(code3);
  }
  function raw(code3) {
    if (!balance && (code3 === null || code3 === 41 || markdownLineEndingOrSpace(code3))) {
      effects.exit("chunkString");
      effects.exit(stringType);
      effects.exit(rawType);
      effects.exit(type);
      return ok3(code3);
    }
    if (balance < limit && code3 === 40) {
      effects.consume(code3);
      balance++;
      return raw;
    }
    if (code3 === 41) {
      effects.consume(code3);
      balance--;
      return raw;
    }
    if (code3 === null || code3 === 32 || code3 === 40 || asciiControl(code3)) {
      return nok(code3);
    }
    effects.consume(code3);
    return code3 === 92 ? rawEscape : raw;
  }
  function rawEscape(code3) {
    if (code3 === 40 || code3 === 41 || code3 === 92) {
      effects.consume(code3);
      return raw;
    }
    return raw(code3);
  }
}

function factoryLabel(effects, ok3, nok, type, markerType, stringType) {
  const self = this;
  let size = 0;
  let seen;
  return start;
  function start(code3) {
    effects.enter(type);
    effects.enter(markerType);
    effects.consume(code3);
    effects.exit(markerType);
    effects.enter(stringType);
    return atBreak;
  }
  function atBreak(code3) {
    if (size > 999 || code3 === null || code3 === 91 || code3 === 93 && !seen ||
    code3 === 94 && !size && "_hiddenFootnoteSupport" in self.parser.constructs) {
      return nok(code3);
    }
    if (code3 === 93) {
      effects.exit(stringType);
      effects.enter(markerType);
      effects.consume(code3);
      effects.exit(markerType);
      effects.exit(type);
      return ok3;
    }
    if (markdownLineEnding(code3)) {
      effects.enter("lineEnding");
      effects.consume(code3);
      effects.exit("lineEnding");
      return atBreak;
    }
    effects.enter("chunkString", {
      contentType: "string"
    });
    return labelInside(code3);
  }
  function labelInside(code3) {
    if (code3 === null || code3 === 91 || code3 === 93 || markdownLineEnding(code3) || size++ > 999) {
      effects.exit("chunkString");
      return atBreak(code3);
    }
    effects.consume(code3);
    if (!seen) seen = !markdownSpace(code3);
    return code3 === 92 ? labelEscape : labelInside;
  }
  function labelEscape(code3) {
    if (code3 === 91 || code3 === 92 || code3 === 93) {
      effects.consume(code3);
      size++;
      return labelInside;
    }
    return labelInside(code3);
  }
}

function factoryTitle(effects, ok3, nok, type, markerType, stringType) {
  let marker;
  return start;
  function start(code3) {
    if (code3 === 34 || code3 === 39 || code3 === 40) {
      effects.enter(type);
      effects.enter(markerType);
      effects.consume(code3);
      effects.exit(markerType);
      marker = code3 === 40 ? 41 : code3;
      return begin;
    }
    return nok(code3);
  }
  function begin(code3) {
    if (code3 === marker) {
      effects.enter(markerType);
      effects.consume(code3);
      effects.exit(markerType);
      effects.exit(type);
      return ok3;
    }
    effects.enter(stringType);
    return atBreak(code3);
  }
  function atBreak(code3) {
    if (code3 === marker) {
      effects.exit(stringType);
      return begin(marker);
    }
    if (code3 === null) {
      return nok(code3);
    }
    if (markdownLineEnding(code3)) {
      effects.enter("lineEnding");
      effects.consume(code3);
      effects.exit("lineEnding");
      return factorySpace(effects, atBreak, "linePrefix");
    }
    effects.enter("chunkString", {
      contentType: "string"
    });
    return inside(code3);
  }
  function inside(code3) {
    if (code3 === marker || code3 === null || markdownLineEnding(code3)) {
      effects.exit("chunkString");
      return atBreak(code3);
    }
    effects.consume(code3);
    return code3 === 92 ? escape : inside;
  }
  function escape(code3) {
    if (code3 === marker || code3 === 92) {
      effects.consume(code3);
      return inside;
    }
    return inside(code3);
  }
}

function factoryWhitespace(effects, ok3) {
  let seen;
  return start;
  function start(code3) {
    if (markdownLineEnding(code3)) {
      effects.enter("lineEnding");
      effects.consume(code3);
      effects.exit("lineEnding");
      seen = true;
      return start;
    }
    if (markdownSpace(code3)) {
      return factorySpace(effects, start, seen ? "linePrefix" : "lineSuffix")(code3);
    }
    return ok3(code3);
  }
}

var definition2 = {
  name: "definition",
  tokenize: tokenizeDefinition
};
var titleBefore = {
  partial: true,
  tokenize: tokenizeTitleBefore
};
function tokenizeDefinition(effects, ok3, nok) {
  const self = this;
  let identifier;
  return start;
  function start(code3) {
    effects.enter("definition");
    return before(code3);
  }
  function before(code3) {
    return factoryLabel.call(
      self,
      effects,
      labelAfter,
      nok,
      "definitionLabel",
      "definitionLabelMarker",
      "definitionLabelString"
    )(code3);
  }
  function labelAfter(code3) {
    identifier = normalizeIdentifier(self.sliceSerialize(self.events[self.events.length - 1][1]).slice(1, -1));
    if (code3 === 58) {
      effects.enter("definitionMarker");
      effects.consume(code3);
      effects.exit("definitionMarker");
      return markerAfter;
    }
    return nok(code3);
  }
  function markerAfter(code3) {
    return markdownLineEndingOrSpace(code3) ? factoryWhitespace(effects, destinationBefore)(code3) : destinationBefore(code3);
  }
  function destinationBefore(code3) {
    return factoryDestination(
      effects,
      destinationAfter,
      nok,
      "definitionDestination",
      "definitionDestinationLiteral",
      "definitionDestinationLiteralMarker",
      "definitionDestinationRaw",
      "definitionDestinationString"
    )(code3);
  }
  function destinationAfter(code3) {
    return effects.attempt(titleBefore, after, after)(code3);
  }
  function after(code3) {
    return markdownSpace(code3) ? factorySpace(effects, afterWhitespace, "whitespace")(code3) : afterWhitespace(code3);
  }
  function afterWhitespace(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("definition");
      self.parser.defined.push(identifier);
      return ok3(code3);
    }
    return nok(code3);
  }
}
function tokenizeTitleBefore(effects, ok3, nok) {
  return titleBefore2;
  function titleBefore2(code3) {
    return markdownLineEndingOrSpace(code3) ? factoryWhitespace(effects, beforeMarker)(code3) : nok(code3);
  }
  function beforeMarker(code3) {
    return factoryTitle(effects, titleAfter, nok, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(code3);
  }
  function titleAfter(code3) {
    return markdownSpace(code3) ? factorySpace(effects, titleAfterOptionalWhitespace, "whitespace")(code3) : titleAfterOptionalWhitespace(code3);
  }
  function titleAfterOptionalWhitespace(code3) {
    return code3 === null || markdownLineEnding(code3) ? ok3(code3) : nok(code3);
  }
}

var hardBreakEscape = {
  name: "hardBreakEscape",
  tokenize: tokenizeHardBreakEscape
};
function tokenizeHardBreakEscape(effects, ok3, nok) {
  return start;
  function start(code3) {
    effects.enter("hardBreakEscape");
    effects.consume(code3);
    return after;
  }
  function after(code3) {
    if (markdownLineEnding(code3)) {
      effects.exit("hardBreakEscape");
      return ok3(code3);
    }
    return nok(code3);
  }
}

var headingAtx = {
  name: "headingAtx",
  resolve: resolveHeadingAtx,
  tokenize: tokenizeHeadingAtx
};
function resolveHeadingAtx(events, context) {
  let contentEnd = events.length - 2;
  let contentStart = 3;
  let content3;
  let text6;
  if (events[contentStart][1].type === "whitespace") {
    contentStart += 2;
  }
  if (contentEnd - 2 > contentStart && events[contentEnd][1].type === "whitespace") {
    contentEnd -= 2;
  }
  if (events[contentEnd][1].type === "atxHeadingSequence" && (contentStart === contentEnd - 1 || contentEnd - 4 > contentStart && events[contentEnd - 2][1].type === "whitespace")) {
    contentEnd -= contentStart + 1 === contentEnd ? 2 : 4;
  }
  if (contentEnd > contentStart) {
    content3 = {
      type: "atxHeadingText",
      start: events[contentStart][1].start,
      end: events[contentEnd][1].end
    };
    text6 = {
      type: "chunkText",
      start: events[contentStart][1].start,
      end: events[contentEnd][1].end,
      contentType: "text"
    };
    splice(events, contentStart, contentEnd - contentStart + 1, [["enter", content3, context], ["enter", text6, context], ["exit", text6, context], ["exit", content3, context]]);
  }
  return events;
}
function tokenizeHeadingAtx(effects, ok3, nok) {
  let size = 0;
  return start;
  function start(code3) {
    effects.enter("atxHeading");
    return before(code3);
  }
  function before(code3) {
    effects.enter("atxHeadingSequence");
    return sequenceOpen(code3);
  }
  function sequenceOpen(code3) {
    if (code3 === 35 && size++ < 6) {
      effects.consume(code3);
      return sequenceOpen;
    }
    if (code3 === null || markdownLineEndingOrSpace(code3)) {
      effects.exit("atxHeadingSequence");
      return atBreak(code3);
    }
    return nok(code3);
  }
  function atBreak(code3) {
    if (code3 === 35) {
      effects.enter("atxHeadingSequence");
      return sequenceFurther(code3);
    }
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("atxHeading");
      return ok3(code3);
    }
    if (markdownSpace(code3)) {
      return factorySpace(effects, atBreak, "whitespace")(code3);
    }
    effects.enter("atxHeadingText");
    return data(code3);
  }
  function sequenceFurther(code3) {
    if (code3 === 35) {
      effects.consume(code3);
      return sequenceFurther;
    }
    effects.exit("atxHeadingSequence");
    return atBreak(code3);
  }
  function data(code3) {
    if (code3 === null || code3 === 35 || markdownLineEndingOrSpace(code3)) {
      effects.exit("atxHeadingText");
      return atBreak(code3);
    }
    effects.consume(code3);
    return data;
  }
}

var htmlBlockNames = [
  "address",
  "article",
  "aside",
  "base",
  "basefont",
  "blockquote",
  "body",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hr",
  "html",
  "iframe",
  "legend",
  "li",
  "link",
  "main",
  "menu",
  "menuitem",
  "nav",
  "noframes",
  "ol",
  "optgroup",
  "option",
  "p",
  "param",
  "search",
  "section",
  "summary",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul"
];
var htmlRawNames = ["pre", "script", "style", "textarea"];

var htmlFlow = {
  concrete: true,
  name: "htmlFlow",
  resolveTo: resolveToHtmlFlow,
  tokenize: tokenizeHtmlFlow
};
var blankLineBefore = {
  partial: true,
  tokenize: tokenizeBlankLineBefore
};
var nonLazyContinuationStart = {
  partial: true,
  tokenize: tokenizeNonLazyContinuationStart
};
function resolveToHtmlFlow(events) {
  let index2 = events.length;
  while (index2--) {
    if (events[index2][0] === "enter" && events[index2][1].type === "htmlFlow") {
      break;
    }
  }
  if (index2 > 1 && events[index2 - 2][1].type === "linePrefix") {
    events[index2][1].start = events[index2 - 2][1].start;
    events[index2 + 1][1].start = events[index2 - 2][1].start;
    events.splice(index2 - 2, 2);
  }
  return events;
}
function tokenizeHtmlFlow(effects, ok3, nok) {
  const self = this;
  let marker;
  let closingTag;
  let buffer;
  let index2;
  let markerB;
  return start;
  function start(code3) {
    return before(code3);
  }
  function before(code3) {
    effects.enter("htmlFlow");
    effects.enter("htmlFlowData");
    effects.consume(code3);
    return open;
  }
  function open(code3) {
    if (code3 === 33) {
      effects.consume(code3);
      return declarationOpen;
    }
    if (code3 === 47) {
      effects.consume(code3);
      closingTag = true;
      return tagCloseStart;
    }
    if (code3 === 63) {
      effects.consume(code3);
      marker = 3;
      return self.interrupt ? ok3 : continuationDeclarationInside;
    }
    if (asciiAlpha(code3)) {
      effects.consume(code3);
      buffer = String.fromCharCode(code3);
      return tagName;
    }
    return nok(code3);
  }
  function declarationOpen(code3) {
    if (code3 === 45) {
      effects.consume(code3);
      marker = 2;
      return commentOpenInside;
    }
    if (code3 === 91) {
      effects.consume(code3);
      marker = 5;
      index2 = 0;
      return cdataOpenInside;
    }
    if (asciiAlpha(code3)) {
      effects.consume(code3);
      marker = 4;
      return self.interrupt ? ok3 : continuationDeclarationInside;
    }
    return nok(code3);
  }
  function commentOpenInside(code3) {
    if (code3 === 45) {
      effects.consume(code3);
      return self.interrupt ? ok3 : continuationDeclarationInside;
    }
    return nok(code3);
  }
  function cdataOpenInside(code3) {
    const value = "CDATA[";
    if (code3 === value.charCodeAt(index2++)) {
      effects.consume(code3);
      if (index2 === value.length) {
        return self.interrupt ? ok3 : continuation;
      }
      return cdataOpenInside;
    }
    return nok(code3);
  }
  function tagCloseStart(code3) {
    if (asciiAlpha(code3)) {
      effects.consume(code3);
      buffer = String.fromCharCode(code3);
      return tagName;
    }
    return nok(code3);
  }
  function tagName(code3) {
    if (code3 === null || code3 === 47 || code3 === 62 || markdownLineEndingOrSpace(code3)) {
      const slash = code3 === 47;
      const name = buffer.toLowerCase();
      if (!slash && !closingTag && htmlRawNames.includes(name)) {
        marker = 1;
        return self.interrupt ? ok3(code3) : continuation(code3);
      }
      if (htmlBlockNames.includes(buffer.toLowerCase())) {
        marker = 6;
        if (slash) {
          effects.consume(code3);
          return basicSelfClosing;
        }
        return self.interrupt ? ok3(code3) : continuation(code3);
      }
      marker = 7;
      return self.interrupt && !self.parser.lazy[self.now().line] ? nok(code3) : closingTag ? completeClosingTagAfter(code3) : completeAttributeNameBefore(code3);
    }
    if (code3 === 45 || asciiAlphanumeric(code3)) {
      effects.consume(code3);
      buffer += String.fromCharCode(code3);
      return tagName;
    }
    return nok(code3);
  }
  function basicSelfClosing(code3) {
    if (code3 === 62) {
      effects.consume(code3);
      return self.interrupt ? ok3 : continuation;
    }
    return nok(code3);
  }
  function completeClosingTagAfter(code3) {
    if (markdownSpace(code3)) {
      effects.consume(code3);
      return completeClosingTagAfter;
    }
    return completeEnd(code3);
  }
  function completeAttributeNameBefore(code3) {
    if (code3 === 47) {
      effects.consume(code3);
      return completeEnd;
    }
    if (code3 === 58 || code3 === 95 || asciiAlpha(code3)) {
      effects.consume(code3);
      return completeAttributeName;
    }
    if (markdownSpace(code3)) {
      effects.consume(code3);
      return completeAttributeNameBefore;
    }
    return completeEnd(code3);
  }
  function completeAttributeName(code3) {
    if (code3 === 45 || code3 === 46 || code3 === 58 || code3 === 95 || asciiAlphanumeric(code3)) {
      effects.consume(code3);
      return completeAttributeName;
    }
    return completeAttributeNameAfter(code3);
  }
  function completeAttributeNameAfter(code3) {
    if (code3 === 61) {
      effects.consume(code3);
      return completeAttributeValueBefore;
    }
    if (markdownSpace(code3)) {
      effects.consume(code3);
      return completeAttributeNameAfter;
    }
    return completeAttributeNameBefore(code3);
  }
  function completeAttributeValueBefore(code3) {
    if (code3 === null || code3 === 60 || code3 === 61 || code3 === 62 || code3 === 96) {
      return nok(code3);
    }
    if (code3 === 34 || code3 === 39) {
      effects.consume(code3);
      markerB = code3;
      return completeAttributeValueQuoted;
    }
    if (markdownSpace(code3)) {
      effects.consume(code3);
      return completeAttributeValueBefore;
    }
    return completeAttributeValueUnquoted(code3);
  }
  function completeAttributeValueQuoted(code3) {
    if (code3 === markerB) {
      effects.consume(code3);
      markerB = null;
      return completeAttributeValueQuotedAfter;
    }
    if (code3 === null || markdownLineEnding(code3)) {
      return nok(code3);
    }
    effects.consume(code3);
    return completeAttributeValueQuoted;
  }
  function completeAttributeValueUnquoted(code3) {
    if (code3 === null || code3 === 34 || code3 === 39 || code3 === 47 || code3 === 60 || code3 === 61 || code3 === 62 || code3 === 96 || markdownLineEndingOrSpace(code3)) {
      return completeAttributeNameAfter(code3);
    }
    effects.consume(code3);
    return completeAttributeValueUnquoted;
  }
  function completeAttributeValueQuotedAfter(code3) {
    if (code3 === 47 || code3 === 62 || markdownSpace(code3)) {
      return completeAttributeNameBefore(code3);
    }
    return nok(code3);
  }
  function completeEnd(code3) {
    if (code3 === 62) {
      effects.consume(code3);
      return completeAfter;
    }
    return nok(code3);
  }
  function completeAfter(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      return continuation(code3);
    }
    if (markdownSpace(code3)) {
      effects.consume(code3);
      return completeAfter;
    }
    return nok(code3);
  }
  function continuation(code3) {
    if (code3 === 45 && marker === 2) {
      effects.consume(code3);
      return continuationCommentInside;
    }
    if (code3 === 60 && marker === 1) {
      effects.consume(code3);
      return continuationRawTagOpen;
    }
    if (code3 === 62 && marker === 4) {
      effects.consume(code3);
      return continuationClose;
    }
    if (code3 === 63 && marker === 3) {
      effects.consume(code3);
      return continuationDeclarationInside;
    }
    if (code3 === 93 && marker === 5) {
      effects.consume(code3);
      return continuationCdataInside;
    }
    if (markdownLineEnding(code3) && (marker === 6 || marker === 7)) {
      effects.exit("htmlFlowData");
      return effects.check(blankLineBefore, continuationAfter, continuationStart)(code3);
    }
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("htmlFlowData");
      return continuationStart(code3);
    }
    effects.consume(code3);
    return continuation;
  }
  function continuationStart(code3) {
    return effects.check(nonLazyContinuationStart, continuationStartNonLazy, continuationAfter)(code3);
  }
  function continuationStartNonLazy(code3) {
    effects.enter("lineEnding");
    effects.consume(code3);
    effects.exit("lineEnding");
    return continuationBefore;
  }
  function continuationBefore(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      return continuationStart(code3);
    }
    effects.enter("htmlFlowData");
    return continuation(code3);
  }
  function continuationCommentInside(code3) {
    if (code3 === 45) {
      effects.consume(code3);
      return continuationDeclarationInside;
    }
    return continuation(code3);
  }
  function continuationRawTagOpen(code3) {
    if (code3 === 47) {
      effects.consume(code3);
      buffer = "";
      return continuationRawEndTag;
    }
    return continuation(code3);
  }
  function continuationRawEndTag(code3) {
    if (code3 === 62) {
      const name = buffer.toLowerCase();
      if (htmlRawNames.includes(name)) {
        effects.consume(code3);
        return continuationClose;
      }
      return continuation(code3);
    }
    if (asciiAlpha(code3) && buffer.length < 8) {
      effects.consume(code3);
      buffer += String.fromCharCode(code3);
      return continuationRawEndTag;
    }
    return continuation(code3);
  }
  function continuationCdataInside(code3) {
    if (code3 === 93) {
      effects.consume(code3);
      return continuationDeclarationInside;
    }
    return continuation(code3);
  }
  function continuationDeclarationInside(code3) {
    if (code3 === 62) {
      effects.consume(code3);
      return continuationClose;
    }
    if (code3 === 45 && marker === 2) {
      effects.consume(code3);
      return continuationDeclarationInside;
    }
    return continuation(code3);
  }
  function continuationClose(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("htmlFlowData");
      return continuationAfter(code3);
    }
    effects.consume(code3);
    return continuationClose;
  }
  function continuationAfter(code3) {
    effects.exit("htmlFlow");
    return ok3(code3);
  }
}
function tokenizeNonLazyContinuationStart(effects, ok3, nok) {
  const self = this;
  return start;
  function start(code3) {
    if (markdownLineEnding(code3)) {
      effects.enter("lineEnding");
      effects.consume(code3);
      effects.exit("lineEnding");
      return after;
    }
    return nok(code3);
  }
  function after(code3) {
    return self.parser.lazy[self.now().line] ? nok(code3) : ok3(code3);
  }
}
function tokenizeBlankLineBefore(effects, ok3, nok) {
  return start;
  function start(code3) {
    effects.enter("lineEnding");
    effects.consume(code3);
    effects.exit("lineEnding");
    return effects.attempt(blankLine, ok3, nok);
  }
}

var htmlText = {
  name: "htmlText",
  tokenize: tokenizeHtmlText
};
function tokenizeHtmlText(effects, ok3, nok) {
  const self = this;
  let marker;
  let index2;
  let returnState;
  return start;
  function start(code3) {
    effects.enter("htmlText");
    effects.enter("htmlTextData");
    effects.consume(code3);
    return open;
  }
  function open(code3) {
    if (code3 === 33) {
      effects.consume(code3);
      return declarationOpen;
    }
    if (code3 === 47) {
      effects.consume(code3);
      return tagCloseStart;
    }
    if (code3 === 63) {
      effects.consume(code3);
      return instruction;
    }
    if (asciiAlpha(code3)) {
      effects.consume(code3);
      return tagOpen;
    }
    return nok(code3);
  }
  function declarationOpen(code3) {
    if (code3 === 45) {
      effects.consume(code3);
      return commentOpenInside;
    }
    if (code3 === 91) {
      effects.consume(code3);
      index2 = 0;
      return cdataOpenInside;
    }
    if (asciiAlpha(code3)) {
      effects.consume(code3);
      return declaration;
    }
    return nok(code3);
  }
  function commentOpenInside(code3) {
    if (code3 === 45) {
      effects.consume(code3);
      return commentEnd;
    }
    return nok(code3);
  }
  function comment2(code3) {
    if (code3 === null) {
      return nok(code3);
    }
    if (code3 === 45) {
      effects.consume(code3);
      return commentClose;
    }
    if (markdownLineEnding(code3)) {
      returnState = comment2;
      return lineEndingBefore(code3);
    }
    effects.consume(code3);
    return comment2;
  }
  function commentClose(code3) {
    if (code3 === 45) {
      effects.consume(code3);
      return commentEnd;
    }
    return comment2(code3);
  }
  function commentEnd(code3) {
    return code3 === 62 ? end(code3) : code3 === 45 ? commentClose(code3) : comment2(code3);
  }
  function cdataOpenInside(code3) {
    const value = "CDATA[";
    if (code3 === value.charCodeAt(index2++)) {
      effects.consume(code3);
      return index2 === value.length ? cdata : cdataOpenInside;
    }
    return nok(code3);
  }
  function cdata(code3) {
    if (code3 === null) {
      return nok(code3);
    }
    if (code3 === 93) {
      effects.consume(code3);
      return cdataClose;
    }
    if (markdownLineEnding(code3)) {
      returnState = cdata;
      return lineEndingBefore(code3);
    }
    effects.consume(code3);
    return cdata;
  }
  function cdataClose(code3) {
    if (code3 === 93) {
      effects.consume(code3);
      return cdataEnd;
    }
    return cdata(code3);
  }
  function cdataEnd(code3) {
    if (code3 === 62) {
      return end(code3);
    }
    if (code3 === 93) {
      effects.consume(code3);
      return cdataEnd;
    }
    return cdata(code3);
  }
  function declaration(code3) {
    if (code3 === null || code3 === 62) {
      return end(code3);
    }
    if (markdownLineEnding(code3)) {
      returnState = declaration;
      return lineEndingBefore(code3);
    }
    effects.consume(code3);
    return declaration;
  }
  function instruction(code3) {
    if (code3 === null) {
      return nok(code3);
    }
    if (code3 === 63) {
      effects.consume(code3);
      return instructionClose;
    }
    if (markdownLineEnding(code3)) {
      returnState = instruction;
      return lineEndingBefore(code3);
    }
    effects.consume(code3);
    return instruction;
  }
  function instructionClose(code3) {
    return code3 === 62 ? end(code3) : instruction(code3);
  }
  function tagCloseStart(code3) {
    if (asciiAlpha(code3)) {
      effects.consume(code3);
      return tagClose;
    }
    return nok(code3);
  }
  function tagClose(code3) {
    if (code3 === 45 || asciiAlphanumeric(code3)) {
      effects.consume(code3);
      return tagClose;
    }
    return tagCloseBetween(code3);
  }
  function tagCloseBetween(code3) {
    if (markdownLineEnding(code3)) {
      returnState = tagCloseBetween;
      return lineEndingBefore(code3);
    }
    if (markdownSpace(code3)) {
      effects.consume(code3);
      return tagCloseBetween;
    }
    return end(code3);
  }
  function tagOpen(code3) {
    if (code3 === 45 || asciiAlphanumeric(code3)) {
      effects.consume(code3);
      return tagOpen;
    }
    if (code3 === 47 || code3 === 62 || markdownLineEndingOrSpace(code3)) {
      return tagOpenBetween(code3);
    }
    return nok(code3);
  }
  function tagOpenBetween(code3) {
    if (code3 === 47) {
      effects.consume(code3);
      return end;
    }
    if (code3 === 58 || code3 === 95 || asciiAlpha(code3)) {
      effects.consume(code3);
      return tagOpenAttributeName;
    }
    if (markdownLineEnding(code3)) {
      returnState = tagOpenBetween;
      return lineEndingBefore(code3);
    }
    if (markdownSpace(code3)) {
      effects.consume(code3);
      return tagOpenBetween;
    }
    return end(code3);
  }
  function tagOpenAttributeName(code3) {
    if (code3 === 45 || code3 === 46 || code3 === 58 || code3 === 95 || asciiAlphanumeric(code3)) {
      effects.consume(code3);
      return tagOpenAttributeName;
    }
    return tagOpenAttributeNameAfter(code3);
  }
  function tagOpenAttributeNameAfter(code3) {
    if (code3 === 61) {
      effects.consume(code3);
      return tagOpenAttributeValueBefore;
    }
    if (markdownLineEnding(code3)) {
      returnState = tagOpenAttributeNameAfter;
      return lineEndingBefore(code3);
    }
    if (markdownSpace(code3)) {
      effects.consume(code3);
      return tagOpenAttributeNameAfter;
    }
    return tagOpenBetween(code3);
  }
  function tagOpenAttributeValueBefore(code3) {
    if (code3 === null || code3 === 60 || code3 === 61 || code3 === 62 || code3 === 96) {
      return nok(code3);
    }
    if (code3 === 34 || code3 === 39) {
      effects.consume(code3);
      marker = code3;
      return tagOpenAttributeValueQuoted;
    }
    if (markdownLineEnding(code3)) {
      returnState = tagOpenAttributeValueBefore;
      return lineEndingBefore(code3);
    }
    if (markdownSpace(code3)) {
      effects.consume(code3);
      return tagOpenAttributeValueBefore;
    }
    effects.consume(code3);
    return tagOpenAttributeValueUnquoted;
  }
  function tagOpenAttributeValueQuoted(code3) {
    if (code3 === marker) {
      effects.consume(code3);
      marker = void 0;
      return tagOpenAttributeValueQuotedAfter;
    }
    if (code3 === null) {
      return nok(code3);
    }
    if (markdownLineEnding(code3)) {
      returnState = tagOpenAttributeValueQuoted;
      return lineEndingBefore(code3);
    }
    effects.consume(code3);
    return tagOpenAttributeValueQuoted;
  }
  function tagOpenAttributeValueUnquoted(code3) {
    if (code3 === null || code3 === 34 || code3 === 39 || code3 === 60 || code3 === 61 || code3 === 96) {
      return nok(code3);
    }
    if (code3 === 47 || code3 === 62 || markdownLineEndingOrSpace(code3)) {
      return tagOpenBetween(code3);
    }
    effects.consume(code3);
    return tagOpenAttributeValueUnquoted;
  }
  function tagOpenAttributeValueQuotedAfter(code3) {
    if (code3 === 47 || code3 === 62 || markdownLineEndingOrSpace(code3)) {
      return tagOpenBetween(code3);
    }
    return nok(code3);
  }
  function end(code3) {
    if (code3 === 62) {
      effects.consume(code3);
      effects.exit("htmlTextData");
      effects.exit("htmlText");
      return ok3;
    }
    return nok(code3);
  }
  function lineEndingBefore(code3) {
    effects.exit("htmlTextData");
    effects.enter("lineEnding");
    effects.consume(code3);
    effects.exit("lineEnding");
    return lineEndingAfter;
  }
  function lineEndingAfter(code3) {
    return markdownSpace(code3) ? factorySpace(effects, lineEndingAfterPrefix, "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code3) : lineEndingAfterPrefix(code3);
  }
  function lineEndingAfterPrefix(code3) {
    effects.enter("htmlTextData");
    return returnState(code3);
  }
}

var labelEnd = {
  name: "labelEnd",
  resolveAll: resolveAllLabelEnd,
  resolveTo: resolveToLabelEnd,
  tokenize: tokenizeLabelEnd
};
var resourceConstruct = {
  tokenize: tokenizeResource
};
var referenceFullConstruct = {
  tokenize: tokenizeReferenceFull
};
var referenceCollapsedConstruct = {
  tokenize: tokenizeReferenceCollapsed
};
function resolveAllLabelEnd(events) {
  let index2 = -1;
  const newEvents = [];
  while (++index2 < events.length) {
    const token = events[index2][1];
    newEvents.push(events[index2]);
    if (token.type === "labelImage" || token.type === "labelLink" || token.type === "labelEnd") {
      const offset = token.type === "labelImage" ? 4 : 2;
      token.type = "data";
      index2 += offset;
    }
  }
  if (events.length !== newEvents.length) {
    splice(events, 0, events.length, newEvents);
  }
  return events;
}
function resolveToLabelEnd(events, context) {
  let index2 = events.length;
  let offset = 0;
  let token;
  let open;
  let close;
  let media;
  while (index2--) {
    token = events[index2][1];
    if (open) {
      if (token.type === "link" || token.type === "labelLink" && token._inactive) {
        break;
      }
      if (events[index2][0] === "enter" && token.type === "labelLink") {
        token._inactive = true;
      }
    } else if (close) {
      if (events[index2][0] === "enter" && (token.type === "labelImage" || token.type === "labelLink") && !token._balanced) {
        open = index2;
        if (token.type !== "labelLink") {
          offset = 2;
          break;
        }
      }
    } else if (token.type === "labelEnd") {
      close = index2;
    }
  }
  const group = {
    type: events[open][1].type === "labelLink" ? "link" : "image",
    start: {
      ...events[open][1].start
    },
    end: {
      ...events[events.length - 1][1].end
    }
  };
  const label = {
    type: "label",
    start: {
      ...events[open][1].start
    },
    end: {
      ...events[close][1].end
    }
  };
  const text6 = {
    type: "labelText",
    start: {
      ...events[open + offset + 2][1].end
    },
    end: {
      ...events[close - 2][1].start
    }
  };
  media = [["enter", group, context], ["enter", label, context]];
  media = push(media, events.slice(open + 1, open + offset + 3));
  media = push(media, [["enter", text6, context]]);
  media = push(media, resolveAll(context.parser.constructs.insideSpan.null, events.slice(open + offset + 4, close - 3), context));
  media = push(media, [["exit", text6, context], events[close - 2], events[close - 1], ["exit", label, context]]);
  media = push(media, events.slice(close + 1));
  media = push(media, [["exit", group, context]]);
  splice(events, open, events.length, media);
  return events;
}
function tokenizeLabelEnd(effects, ok3, nok) {
  const self = this;
  let index2 = self.events.length;
  let labelStart;
  let defined;
  while (index2--) {
    if ((self.events[index2][1].type === "labelImage" || self.events[index2][1].type === "labelLink") && !self.events[index2][1]._balanced) {
      labelStart = self.events[index2][1];
      break;
    }
  }
  return start;
  function start(code3) {
    if (!labelStart) {
      return nok(code3);
    }
    if (labelStart._inactive) {
      return labelEndNok(code3);
    }
    defined = self.parser.defined.includes(normalizeIdentifier(self.sliceSerialize({
      start: labelStart.end,
      end: self.now()
    })));
    effects.enter("labelEnd");
    effects.enter("labelMarker");
    effects.consume(code3);
    effects.exit("labelMarker");
    effects.exit("labelEnd");
    return after;
  }
  function after(code3) {
    if (code3 === 40) {
      return effects.attempt(resourceConstruct, labelEndOk, defined ? labelEndOk : labelEndNok)(code3);
    }
    if (code3 === 91) {
      return effects.attempt(referenceFullConstruct, labelEndOk, defined ? referenceNotFull : labelEndNok)(code3);
    }
    return defined ? labelEndOk(code3) : labelEndNok(code3);
  }
  function referenceNotFull(code3) {
    return effects.attempt(referenceCollapsedConstruct, labelEndOk, labelEndNok)(code3);
  }
  function labelEndOk(code3) {
    return ok3(code3);
  }
  function labelEndNok(code3) {
    labelStart._balanced = true;
    return nok(code3);
  }
}
function tokenizeResource(effects, ok3, nok) {
  return resourceStart;
  function resourceStart(code3) {
    effects.enter("resource");
    effects.enter("resourceMarker");
    effects.consume(code3);
    effects.exit("resourceMarker");
    return resourceBefore;
  }
  function resourceBefore(code3) {
    return markdownLineEndingOrSpace(code3) ? factoryWhitespace(effects, resourceOpen)(code3) : resourceOpen(code3);
  }
  function resourceOpen(code3) {
    if (code3 === 41) {
      return resourceEnd(code3);
    }
    return factoryDestination(effects, resourceDestinationAfter, resourceDestinationMissing, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(code3);
  }
  function resourceDestinationAfter(code3) {
    return markdownLineEndingOrSpace(code3) ? factoryWhitespace(effects, resourceBetween)(code3) : resourceEnd(code3);
  }
  function resourceDestinationMissing(code3) {
    return nok(code3);
  }
  function resourceBetween(code3) {
    if (code3 === 34 || code3 === 39 || code3 === 40) {
      return factoryTitle(effects, resourceTitleAfter, nok, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(code3);
    }
    return resourceEnd(code3);
  }
  function resourceTitleAfter(code3) {
    return markdownLineEndingOrSpace(code3) ? factoryWhitespace(effects, resourceEnd)(code3) : resourceEnd(code3);
  }
  function resourceEnd(code3) {
    if (code3 === 41) {
      effects.enter("resourceMarker");
      effects.consume(code3);
      effects.exit("resourceMarker");
      effects.exit("resource");
      return ok3;
    }
    return nok(code3);
  }
}
function tokenizeReferenceFull(effects, ok3, nok) {
  const self = this;
  return referenceFull;
  function referenceFull(code3) {
    return factoryLabel.call(self, effects, referenceFullAfter, referenceFullMissing, "reference", "referenceMarker", "referenceString")(code3);
  }
  function referenceFullAfter(code3) {
    return self.parser.defined.includes(normalizeIdentifier(self.sliceSerialize(self.events[self.events.length - 1][1]).slice(1, -1))) ? ok3(code3) : nok(code3);
  }
  function referenceFullMissing(code3) {
    return nok(code3);
  }
}
function tokenizeReferenceCollapsed(effects, ok3, nok) {
  return referenceCollapsedStart;
  function referenceCollapsedStart(code3) {
    effects.enter("reference");
    effects.enter("referenceMarker");
    effects.consume(code3);
    effects.exit("referenceMarker");
    return referenceCollapsedOpen;
  }
  function referenceCollapsedOpen(code3) {
    if (code3 === 93) {
      effects.enter("referenceMarker");
      effects.consume(code3);
      effects.exit("referenceMarker");
      effects.exit("reference");
      return ok3;
    }
    return nok(code3);
  }
}

var labelStartImage = {
  name: "labelStartImage",
  resolveAll: labelEnd.resolveAll,
  tokenize: tokenizeLabelStartImage
};
function tokenizeLabelStartImage(effects, ok3, nok) {
  const self = this;
  return start;
  function start(code3) {
    effects.enter("labelImage");
    effects.enter("labelImageMarker");
    effects.consume(code3);
    effects.exit("labelImageMarker");
    return open;
  }
  function open(code3) {
    if (code3 === 91) {
      effects.enter("labelMarker");
      effects.consume(code3);
      effects.exit("labelMarker");
      effects.exit("labelImage");
      return after;
    }
    return nok(code3);
  }
  function after(code3) {
    return code3 === 94 && "_hiddenFootnoteSupport" in self.parser.constructs ? nok(code3) : ok3(code3);
  }
}

var labelStartLink = {
  name: "labelStartLink",
  resolveAll: labelEnd.resolveAll,
  tokenize: tokenizeLabelStartLink
};
function tokenizeLabelStartLink(effects, ok3, nok) {
  const self = this;
  return start;
  function start(code3) {
    effects.enter("labelLink");
    effects.enter("labelMarker");
    effects.consume(code3);
    effects.exit("labelMarker");
    effects.exit("labelLink");
    return after;
  }
  function after(code3) {
    return code3 === 94 && "_hiddenFootnoteSupport" in self.parser.constructs ? nok(code3) : ok3(code3);
  }
}

var lineEnding = {
  name: "lineEnding",
  tokenize: tokenizeLineEnding
};
function tokenizeLineEnding(effects, ok3) {
  return start;
  function start(code3) {
    effects.enter("lineEnding");
    effects.consume(code3);
    effects.exit("lineEnding");
    return factorySpace(effects, ok3, "linePrefix");
  }
}

var thematicBreak2 = {
  name: "thematicBreak",
  tokenize: tokenizeThematicBreak
};
function tokenizeThematicBreak(effects, ok3, nok) {
  let size = 0;
  let marker;
  return start;
  function start(code3) {
    effects.enter("thematicBreak");
    return before(code3);
  }
  function before(code3) {
    marker = code3;
    return atBreak(code3);
  }
  function atBreak(code3) {
    if (code3 === marker) {
      effects.enter("thematicBreakSequence");
      return sequence(code3);
    }
    if (size >= 3 && (code3 === null || markdownLineEnding(code3))) {
      effects.exit("thematicBreak");
      return ok3(code3);
    }
    return nok(code3);
  }
  function sequence(code3) {
    if (code3 === marker) {
      effects.consume(code3);
      size++;
      return sequence;
    }
    effects.exit("thematicBreakSequence");
    return markdownSpace(code3) ? factorySpace(effects, atBreak, "whitespace")(code3) : atBreak(code3);
  }
}

var list2 = {
  continuation: {
    tokenize: tokenizeListContinuation
  },
  exit: tokenizeListEnd,
  name: "list",
  tokenize: tokenizeListStart
};
var listItemPrefixWhitespaceConstruct = {
  partial: true,
  tokenize: tokenizeListItemPrefixWhitespace
};
var indentConstruct = {
  partial: true,
  tokenize: tokenizeIndent
};
function tokenizeListStart(effects, ok3, nok) {
  const self = this;
  const tail = self.events[self.events.length - 1];
  let initialSize = tail && tail[1].type === "linePrefix" ? tail[2].sliceSerialize(tail[1], true).length : 0;
  let size = 0;
  return start;
  function start(code3) {
    const kind = self.containerState.type || (code3 === 42 || code3 === 43 || code3 === 45 ? "listUnordered" : "listOrdered");
    if (kind === "listUnordered" ? !self.containerState.marker || code3 === self.containerState.marker : asciiDigit(code3)) {
      if (!self.containerState.type) {
        self.containerState.type = kind;
        effects.enter(kind, {
          _container: true
        });
      }
      if (kind === "listUnordered") {
        effects.enter("listItemPrefix");
        return code3 === 42 || code3 === 45 ? effects.check(thematicBreak2, nok, atMarker)(code3) : atMarker(code3);
      }
      if (!self.interrupt || code3 === 49) {
        effects.enter("listItemPrefix");
        effects.enter("listItemValue");
        return inside(code3);
      }
    }
    return nok(code3);
  }
  function inside(code3) {
    if (asciiDigit(code3) && ++size < 10) {
      effects.consume(code3);
      return inside;
    }
    if ((!self.interrupt || size < 2) && (self.containerState.marker ? code3 === self.containerState.marker : code3 === 41 || code3 === 46)) {
      effects.exit("listItemValue");
      return atMarker(code3);
    }
    return nok(code3);
  }
  function atMarker(code3) {
    effects.enter("listItemMarker");
    effects.consume(code3);
    effects.exit("listItemMarker");
    self.containerState.marker = self.containerState.marker || code3;
    return effects.check(
      blankLine,
      self.interrupt ? nok : onBlank,
      effects.attempt(listItemPrefixWhitespaceConstruct, endOfPrefix, otherPrefix)
    );
  }
  function onBlank(code3) {
    self.containerState.initialBlankLine = true;
    initialSize++;
    return endOfPrefix(code3);
  }
  function otherPrefix(code3) {
    if (markdownSpace(code3)) {
      effects.enter("listItemPrefixWhitespace");
      effects.consume(code3);
      effects.exit("listItemPrefixWhitespace");
      return endOfPrefix;
    }
    return nok(code3);
  }
  function endOfPrefix(code3) {
    self.containerState.size = initialSize + self.sliceSerialize(effects.exit("listItemPrefix"), true).length;
    return ok3(code3);
  }
}
function tokenizeListContinuation(effects, ok3, nok) {
  const self = this;
  self.containerState._closeFlow = void 0;
  return effects.check(blankLine, onBlank, notBlank);
  function onBlank(code3) {
    self.containerState.furtherBlankLines = self.containerState.furtherBlankLines || self.containerState.initialBlankLine;
    return factorySpace(effects, ok3, "listItemIndent", self.containerState.size + 1)(code3);
  }
  function notBlank(code3) {
    if (self.containerState.furtherBlankLines || !markdownSpace(code3)) {
      self.containerState.furtherBlankLines = void 0;
      self.containerState.initialBlankLine = void 0;
      return notInCurrentItem(code3);
    }
    self.containerState.furtherBlankLines = void 0;
    self.containerState.initialBlankLine = void 0;
    return effects.attempt(indentConstruct, ok3, notInCurrentItem)(code3);
  }
  function notInCurrentItem(code3) {
    self.containerState._closeFlow = true;
    self.interrupt = void 0;
    return factorySpace(effects, effects.attempt(list2, ok3, nok), "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code3);
  }
}
function tokenizeIndent(effects, ok3, nok) {
  const self = this;
  return factorySpace(effects, afterPrefix, "listItemIndent", self.containerState.size + 1);
  function afterPrefix(code3) {
    const tail = self.events[self.events.length - 1];
    return tail && tail[1].type === "listItemIndent" && tail[2].sliceSerialize(tail[1], true).length === self.containerState.size ? ok3(code3) : nok(code3);
  }
}
function tokenizeListEnd(effects) {
  effects.exit(this.containerState.type);
}
function tokenizeListItemPrefixWhitespace(effects, ok3, nok) {
  const self = this;
  return factorySpace(effects, afterPrefix, "listItemPrefixWhitespace", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4 + 1);
  function afterPrefix(code3) {
    const tail = self.events[self.events.length - 1];
    return !markdownSpace(code3) && tail && tail[1].type === "listItemPrefixWhitespace" ? ok3(code3) : nok(code3);
  }
}

var setextUnderline = {
  name: "setextUnderline",
  resolveTo: resolveToSetextUnderline,
  tokenize: tokenizeSetextUnderline
};
function resolveToSetextUnderline(events, context) {
  let index2 = events.length;
  let content3;
  let text6;
  let definition3;
  while (index2--) {
    if (events[index2][0] === "enter") {
      if (events[index2][1].type === "content") {
        content3 = index2;
        break;
      }
      if (events[index2][1].type === "paragraph") {
        text6 = index2;
      }
    } else {
      if (events[index2][1].type === "content") {
        events.splice(index2, 1);
      }
      if (!definition3 && events[index2][1].type === "definition") {
        definition3 = index2;
      }
    }
  }
  const heading2 = {
    type: "setextHeading",
    start: {
      ...events[content3][1].start
    },
    end: {
      ...events[events.length - 1][1].end
    }
  };
  events[text6][1].type = "setextHeadingText";
  if (definition3) {
    events.splice(text6, 0, ["enter", heading2, context]);
    events.splice(definition3 + 1, 0, ["exit", events[content3][1], context]);
    events[content3][1].end = {
      ...events[definition3][1].end
    };
  } else {
    events[content3][1] = heading2;
  }
  events.push(["exit", heading2, context]);
  return events;
}
function tokenizeSetextUnderline(effects, ok3, nok) {
  const self = this;
  let marker;
  return start;
  function start(code3) {
    let index2 = self.events.length;
    let paragraph2;
    while (index2--) {
      if (self.events[index2][1].type !== "lineEnding" && self.events[index2][1].type !== "linePrefix" && self.events[index2][1].type !== "content") {
        paragraph2 = self.events[index2][1].type === "paragraph";
        break;
      }
    }
    if (!self.parser.lazy[self.now().line] && (self.interrupt || paragraph2)) {
      effects.enter("setextHeadingLine");
      marker = code3;
      return before(code3);
    }
    return nok(code3);
  }
  function before(code3) {
    effects.enter("setextHeadingLineSequence");
    return inside(code3);
  }
  function inside(code3) {
    if (code3 === marker) {
      effects.consume(code3);
      return inside;
    }
    effects.exit("setextHeadingLineSequence");
    return markdownSpace(code3) ? factorySpace(effects, after, "lineSuffix")(code3) : after(code3);
  }
  function after(code3) {
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("setextHeadingLine");
      return ok3(code3);
    }
    return nok(code3);
  }
}

var indent = {
  tokenize: tokenizeIndent2,
  partial: true
};
function gfmFootnote() {
  return {
    document: {
      [91]: {
        name: "gfmFootnoteDefinition",
        tokenize: tokenizeDefinitionStart,
        continuation: {
          tokenize: tokenizeDefinitionContinuation
        },
        exit: gfmFootnoteDefinitionEnd
      }
    },
    text: {
      [91]: {
        name: "gfmFootnoteCall",
        tokenize: tokenizeGfmFootnoteCall
      },
      [93]: {
        name: "gfmPotentialFootnoteCall",
        add: "after",
        tokenize: tokenizePotentialGfmFootnoteCall,
        resolveTo: resolveToPotentialGfmFootnoteCall
      }
    }
  };
}
function tokenizePotentialGfmFootnoteCall(effects, ok3, nok) {
  const self = this;
  let index2 = self.events.length;
  const defined = self.parser.gfmFootnotes || (self.parser.gfmFootnotes = []);
  let labelStart;
  while (index2--) {
    const token = self.events[index2][1];
    if (token.type === "labelImage") {
      labelStart = token;
      break;
    }
    if (token.type === "gfmFootnoteCall" || token.type === "labelLink" || token.type === "label" || token.type === "image" || token.type === "link") {
      break;
    }
  }
  return start;
  function start(code3) {
    if (!labelStart || !labelStart._balanced) {
      return nok(code3);
    }
    const id = normalizeIdentifier(self.sliceSerialize({
      start: labelStart.end,
      end: self.now()
    }));
    if (id.codePointAt(0) !== 94 || !defined.includes(id.slice(1))) {
      return nok(code3);
    }
    effects.enter("gfmFootnoteCallLabelMarker");
    effects.consume(code3);
    effects.exit("gfmFootnoteCallLabelMarker");
    return ok3(code3);
  }
}
function resolveToPotentialGfmFootnoteCall(events, context) {
  let index2 = events.length;
  let labelStart;
  while (index2--) {
    if (events[index2][1].type === "labelImage" && events[index2][0] === "enter") {
      labelStart = events[index2][1];
      break;
    }
  }
  events[index2 + 1][1].type = "data";
  events[index2 + 3][1].type = "gfmFootnoteCallLabelMarker";
  const call = {
    type: "gfmFootnoteCall",
    start: Object.assign({}, events[index2 + 3][1].start),
    end: Object.assign({}, events[events.length - 1][1].end)
  };
  const marker = {
    type: "gfmFootnoteCallMarker",
    start: Object.assign({}, events[index2 + 3][1].end),
    end: Object.assign({}, events[index2 + 3][1].end)
  };
  marker.end.column++;
  marker.end.offset++;
  marker.end._bufferIndex++;
  const string3 = {
    type: "gfmFootnoteCallString",
    start: Object.assign({}, marker.end),
    end: Object.assign({}, events[events.length - 1][1].start)
  };
  const chunk = {
    type: "chunkString",
    contentType: "string",
    start: Object.assign({}, string3.start),
    end: Object.assign({}, string3.end)
  };
  const replacement = [
    events[index2 + 1],
    events[index2 + 2],
    ["enter", call, context],
    events[index2 + 3],
    events[index2 + 4],
    ["enter", marker, context],
    ["exit", marker, context],
    ["enter", string3, context],
    ["enter", chunk, context],
    ["exit", chunk, context],
    ["exit", string3, context],
    events[events.length - 2],
    events[events.length - 1],
    ["exit", call, context]
  ];
  events.splice(index2, events.length - index2 + 1, ...replacement);
  return events;
}
function tokenizeGfmFootnoteCall(effects, ok3, nok) {
  const self = this;
  const defined = self.parser.gfmFootnotes || (self.parser.gfmFootnotes = []);
  let size = 0;
  let data;
  return start;
  function start(code3) {
    effects.enter("gfmFootnoteCall");
    effects.enter("gfmFootnoteCallLabelMarker");
    effects.consume(code3);
    effects.exit("gfmFootnoteCallLabelMarker");
    return callStart;
  }
  function callStart(code3) {
    if (code3 !== 94) return nok(code3);
    effects.enter("gfmFootnoteCallMarker");
    effects.consume(code3);
    effects.exit("gfmFootnoteCallMarker");
    effects.enter("gfmFootnoteCallString");
    effects.enter("chunkString").contentType = "string";
    return callData;
  }
  function callData(code3) {
    if (
      size > 999 ||
      code3 === 93 && !data ||
      code3 === null || code3 === 91 || markdownLineEndingOrSpace(code3)
    ) {
      return nok(code3);
    }
    if (code3 === 93) {
      effects.exit("chunkString");
      const token = effects.exit("gfmFootnoteCallString");
      if (!defined.includes(normalizeIdentifier(self.sliceSerialize(token)))) {
        return nok(code3);
      }
      effects.enter("gfmFootnoteCallLabelMarker");
      effects.consume(code3);
      effects.exit("gfmFootnoteCallLabelMarker");
      effects.exit("gfmFootnoteCall");
      return ok3;
    }
    if (!markdownLineEndingOrSpace(code3)) {
      data = true;
    }
    size++;
    effects.consume(code3);
    return code3 === 92 ? callEscape : callData;
  }
  function callEscape(code3) {
    if (code3 === 91 || code3 === 92 || code3 === 93) {
      effects.consume(code3);
      size++;
      return callData;
    }
    return callData(code3);
  }
}
function tokenizeDefinitionStart(effects, ok3, nok) {
  const self = this;
  const defined = self.parser.gfmFootnotes || (self.parser.gfmFootnotes = []);
  let identifier;
  let size = 0;
  let data;
  return start;
  function start(code3) {
    effects.enter("gfmFootnoteDefinition")._container = true;
    effects.enter("gfmFootnoteDefinitionLabel");
    effects.enter("gfmFootnoteDefinitionLabelMarker");
    effects.consume(code3);
    effects.exit("gfmFootnoteDefinitionLabelMarker");
    return labelAtMarker;
  }
  function labelAtMarker(code3) {
    if (code3 === 94) {
      effects.enter("gfmFootnoteDefinitionMarker");
      effects.consume(code3);
      effects.exit("gfmFootnoteDefinitionMarker");
      effects.enter("gfmFootnoteDefinitionLabelString");
      effects.enter("chunkString").contentType = "string";
      return labelInside;
    }
    return nok(code3);
  }
  function labelInside(code3) {
    if (
      size > 999 ||
      code3 === 93 && !data ||
      code3 === null || code3 === 91 || markdownLineEndingOrSpace(code3)
    ) {
      return nok(code3);
    }
    if (code3 === 93) {
      effects.exit("chunkString");
      const token = effects.exit("gfmFootnoteDefinitionLabelString");
      identifier = normalizeIdentifier(self.sliceSerialize(token));
      effects.enter("gfmFootnoteDefinitionLabelMarker");
      effects.consume(code3);
      effects.exit("gfmFootnoteDefinitionLabelMarker");
      effects.exit("gfmFootnoteDefinitionLabel");
      return labelAfter;
    }
    if (!markdownLineEndingOrSpace(code3)) {
      data = true;
    }
    size++;
    effects.consume(code3);
    return code3 === 92 ? labelEscape : labelInside;
  }
  function labelEscape(code3) {
    if (code3 === 91 || code3 === 92 || code3 === 93) {
      effects.consume(code3);
      size++;
      return labelInside;
    }
    return labelInside(code3);
  }
  function labelAfter(code3) {
    if (code3 === 58) {
      effects.enter("definitionMarker");
      effects.consume(code3);
      effects.exit("definitionMarker");
      if (!defined.includes(identifier)) {
        defined.push(identifier);
      }
      return factorySpace(effects, whitespaceAfter, "gfmFootnoteDefinitionWhitespace");
    }
    return nok(code3);
  }
  function whitespaceAfter(code3) {
    return ok3(code3);
  }
}
function tokenizeDefinitionContinuation(effects, ok3, nok) {
  return effects.check(blankLine, ok3, effects.attempt(indent, ok3, nok));
}
function gfmFootnoteDefinitionEnd(effects) {
  effects.exit("gfmFootnoteDefinition");
}
function tokenizeIndent2(effects, ok3, nok) {
  const self = this;
  return factorySpace(effects, afterPrefix, "gfmFootnoteDefinitionIndent", 4 + 1);
  function afterPrefix(code3) {
    const tail = self.events[self.events.length - 1];
    return tail && tail[1].type === "gfmFootnoteDefinitionIndent" && tail[2].sliceSerialize(tail[1], true).length === 4 ? ok3(code3) : nok(code3);
  }
}

function gfmStrikethrough(options) {
  const options_ = options || {};
  let single = options_.singleTilde;
  const tokenizer = {
    name: "strikethrough",
    tokenize: tokenizeStrikethrough,
    resolveAll: resolveAllStrikethrough
  };
  if (single === null || single === void 0) {
    single = true;
  }
  return {
    text: {
      [126]: tokenizer
    },
    insideSpan: {
      null: [tokenizer]
    },
    attentionMarkers: {
      null: [126]
    }
  };
  function resolveAllStrikethrough(events, context) {
    let index2 = -1;
    while (++index2 < events.length) {
      if (events[index2][0] === "enter" && events[index2][1].type === "strikethroughSequenceTemporary" && events[index2][1]._close) {
        let open = index2;
        while (open--) {
          if (events[open][0] === "exit" && events[open][1].type === "strikethroughSequenceTemporary" && events[open][1]._open &&
          events[index2][1].end.offset - events[index2][1].start.offset === events[open][1].end.offset - events[open][1].start.offset) {
            events[index2][1].type = "strikethroughSequence";
            events[open][1].type = "strikethroughSequence";
            const strikethrough = {
              type: "strikethrough",
              start: Object.assign({}, events[open][1].start),
              end: Object.assign({}, events[index2][1].end)
            };
            const text6 = {
              type: "strikethroughText",
              start: Object.assign({}, events[open][1].end),
              end: Object.assign({}, events[index2][1].start)
            };
            const nextEvents = [["enter", strikethrough, context], ["enter", events[open][1], context], ["exit", events[open][1], context], ["enter", text6, context]];
            const insideSpan2 = context.parser.constructs.insideSpan.null;
            if (insideSpan2) {
              splice(nextEvents, nextEvents.length, 0, resolveAll(insideSpan2, events.slice(open + 1, index2), context));
            }
            splice(nextEvents, nextEvents.length, 0, [["exit", text6, context], ["enter", events[index2][1], context], ["exit", events[index2][1], context], ["exit", strikethrough, context]]);
            splice(events, open - 1, index2 - open + 3, nextEvents);
            index2 = open + nextEvents.length - 2;
            break;
          }
        }
      }
    }
    index2 = -1;
    while (++index2 < events.length) {
      if (events[index2][1].type === "strikethroughSequenceTemporary") {
        events[index2][1].type = "data";
      }
    }
    return events;
  }
  function tokenizeStrikethrough(effects, ok3, nok) {
    const previous3 = this.previous;
    const events = this.events;
    let size = 0;
    return start;
    function start(code3) {
      if (previous3 === 126 && events[events.length - 1][1].type !== "characterEscape") {
        return nok(code3);
      }
      effects.enter("strikethroughSequenceTemporary");
      return more(code3);
    }
    function more(code3) {
      const before = classifyCharacter(previous3);
      if (code3 === 126) {
        if (size > 1) return nok(code3);
        effects.consume(code3);
        size++;
        return more;
      }
      if (size < 2 && !single) return nok(code3);
      const token = effects.exit("strikethroughSequenceTemporary");
      const after = classifyCharacter(code3);
      token._open = !after || after === 2 && Boolean(before);
      token._close = !before || before === 2 && Boolean(after);
      return ok3(code3);
    }
  }
}

var EditMap = class {
  constructor() {
    this.map = [];
  }
  add(index2, remove, add) {
    addImplementation(this, index2, remove, add);
  }
  consume(events) {
    this.map.sort(function(a, b) {
      return a[0] - b[0];
    });
    if (this.map.length === 0) {
      return;
    }
    let index2 = this.map.length;
    const vecs = [];
    while (index2 > 0) {
      index2 -= 1;
      vecs.push(events.slice(this.map[index2][0] + this.map[index2][1]), this.map[index2][2]);
      events.length = this.map[index2][0];
    }
    vecs.push(events.slice());
    events.length = 0;
    let slice = vecs.pop();
    while (slice) {
      for (const element of slice) {
        events.push(element);
      }
      slice = vecs.pop();
    }
    this.map.length = 0;
  }
};
function addImplementation(editMap, at, remove, add) {
  let index2 = 0;
  if (remove === 0 && add.length === 0) {
    return;
  }
  while (index2 < editMap.map.length) {
    if (editMap.map[index2][0] === at) {
      editMap.map[index2][1] += remove;
      editMap.map[index2][2].push(...add);
      return;
    }
    index2 += 1;
  }
  editMap.map.push([at, remove, add]);
}

function gfmTableAlign(events, index2) {
  let inDelimiterRow = false;
  const align = [];
  while (index2 < events.length) {
    const event2 = events[index2];
    if (inDelimiterRow) {
      if (event2[0] === "enter") {
        if (event2[1].type === "tableContent") {
          align.push(events[index2 + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
        }
      } else if (event2[1].type === "tableContent") {
        if (events[index2 - 1][1].type === "tableDelimiterMarker") {
          const alignIndex = align.length - 1;
          align[alignIndex] = align[alignIndex] === "left" ? "center" : "right";
        }
      } else if (event2[1].type === "tableDelimiterRow") {
        break;
      }
    } else if (event2[0] === "enter" && event2[1].type === "tableDelimiterRow") {
      inDelimiterRow = true;
    }
    index2 += 1;
  }
  return align;
}

function gfmTable() {
  return {
    flow: {
      null: {
        name: "table",
        tokenize: tokenizeTable,
        resolveAll: resolveTable
      }
    }
  };
}
function tokenizeTable(effects, ok3, nok) {
  const self = this;
  let size = 0;
  let sizeB = 0;
  let seen;
  return start;
  function start(code3) {
    let index2 = self.events.length - 1;
    while (index2 > -1) {
      const type = self.events[index2][1].type;
      if (type === "lineEnding" ||
      type === "linePrefix") index2--;
      else break;
    }
    const tail = index2 > -1 ? self.events[index2][1].type : null;
    const next = tail === "tableHead" || tail === "tableRow" ? bodyRowStart : headRowBefore;
    if (next === bodyRowStart && self.parser.lazy[self.now().line]) {
      return nok(code3);
    }
    return next(code3);
  }
  function headRowBefore(code3) {
    effects.enter("tableHead");
    effects.enter("tableRow");
    return headRowStart(code3);
  }
  function headRowStart(code3) {
    if (code3 === 124) {
      return headRowBreak(code3);
    }
    seen = true;
    sizeB += 1;
    return headRowBreak(code3);
  }
  function headRowBreak(code3) {
    if (code3 === null) {
      return nok(code3);
    }
    if (markdownLineEnding(code3)) {
      if (sizeB > 1) {
        sizeB = 0;
        self.interrupt = true;
        effects.exit("tableRow");
        effects.enter("lineEnding");
        effects.consume(code3);
        effects.exit("lineEnding");
        return headDelimiterStart;
      }
      return nok(code3);
    }
    if (markdownSpace(code3)) {
      return factorySpace(effects, headRowBreak, "whitespace")(code3);
    }
    sizeB += 1;
    if (seen) {
      seen = false;
      size += 1;
    }
    if (code3 === 124) {
      effects.enter("tableCellDivider");
      effects.consume(code3);
      effects.exit("tableCellDivider");
      seen = true;
      return headRowBreak;
    }
    effects.enter("data");
    return headRowData(code3);
  }
  function headRowData(code3) {
    if (code3 === null || code3 === 124 || markdownLineEndingOrSpace(code3)) {
      effects.exit("data");
      return headRowBreak(code3);
    }
    effects.consume(code3);
    return code3 === 92 ? headRowEscape : headRowData;
  }
  function headRowEscape(code3) {
    if (code3 === 92 || code3 === 124) {
      effects.consume(code3);
      return headRowData;
    }
    return headRowData(code3);
  }
  function headDelimiterStart(code3) {
    self.interrupt = false;
    if (self.parser.lazy[self.now().line]) {
      return nok(code3);
    }
    effects.enter("tableDelimiterRow");
    seen = false;
    if (markdownSpace(code3)) {
      return factorySpace(effects, headDelimiterBefore, "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code3);
    }
    return headDelimiterBefore(code3);
  }
  function headDelimiterBefore(code3) {
    if (code3 === 45 || code3 === 58) {
      return headDelimiterValueBefore(code3);
    }
    if (code3 === 124) {
      seen = true;
      effects.enter("tableCellDivider");
      effects.consume(code3);
      effects.exit("tableCellDivider");
      return headDelimiterCellBefore;
    }
    return headDelimiterNok(code3);
  }
  function headDelimiterCellBefore(code3) {
    if (markdownSpace(code3)) {
      return factorySpace(effects, headDelimiterValueBefore, "whitespace")(code3);
    }
    return headDelimiterValueBefore(code3);
  }
  function headDelimiterValueBefore(code3) {
    if (code3 === 58) {
      sizeB += 1;
      seen = true;
      effects.enter("tableDelimiterMarker");
      effects.consume(code3);
      effects.exit("tableDelimiterMarker");
      return headDelimiterLeftAlignmentAfter;
    }
    if (code3 === 45) {
      sizeB += 1;
      return headDelimiterLeftAlignmentAfter(code3);
    }
    if (code3 === null || markdownLineEnding(code3)) {
      return headDelimiterCellAfter(code3);
    }
    return headDelimiterNok(code3);
  }
  function headDelimiterLeftAlignmentAfter(code3) {
    if (code3 === 45) {
      effects.enter("tableDelimiterFiller");
      return headDelimiterFiller(code3);
    }
    return headDelimiterNok(code3);
  }
  function headDelimiterFiller(code3) {
    if (code3 === 45) {
      effects.consume(code3);
      return headDelimiterFiller;
    }
    if (code3 === 58) {
      seen = true;
      effects.exit("tableDelimiterFiller");
      effects.enter("tableDelimiterMarker");
      effects.consume(code3);
      effects.exit("tableDelimiterMarker");
      return headDelimiterRightAlignmentAfter;
    }
    effects.exit("tableDelimiterFiller");
    return headDelimiterRightAlignmentAfter(code3);
  }
  function headDelimiterRightAlignmentAfter(code3) {
    if (markdownSpace(code3)) {
      return factorySpace(effects, headDelimiterCellAfter, "whitespace")(code3);
    }
    return headDelimiterCellAfter(code3);
  }
  function headDelimiterCellAfter(code3) {
    if (code3 === 124) {
      return headDelimiterBefore(code3);
    }
    if (code3 === null || markdownLineEnding(code3)) {
      if (!seen || size !== sizeB) {
        return headDelimiterNok(code3);
      }
      effects.exit("tableDelimiterRow");
      effects.exit("tableHead");
      return ok3(code3);
    }
    return headDelimiterNok(code3);
  }
  function headDelimiterNok(code3) {
    return nok(code3);
  }
  function bodyRowStart(code3) {
    effects.enter("tableRow");
    return bodyRowBreak(code3);
  }
  function bodyRowBreak(code3) {
    if (code3 === 124) {
      effects.enter("tableCellDivider");
      effects.consume(code3);
      effects.exit("tableCellDivider");
      return bodyRowBreak;
    }
    if (code3 === null || markdownLineEnding(code3)) {
      effects.exit("tableRow");
      return ok3(code3);
    }
    if (markdownSpace(code3)) {
      return factorySpace(effects, bodyRowBreak, "whitespace")(code3);
    }
    effects.enter("data");
    return bodyRowData(code3);
  }
  function bodyRowData(code3) {
    if (code3 === null || code3 === 124 || markdownLineEndingOrSpace(code3)) {
      effects.exit("data");
      return bodyRowBreak(code3);
    }
    effects.consume(code3);
    return code3 === 92 ? bodyRowEscape : bodyRowData;
  }
  function bodyRowEscape(code3) {
    if (code3 === 92 || code3 === 124) {
      effects.consume(code3);
      return bodyRowData;
    }
    return bodyRowData(code3);
  }
}
function resolveTable(events, context) {
  let index2 = -1;
  let inFirstCellAwaitingPipe = true;
  let rowKind = 0;
  let lastCell = [0, 0, 0, 0];
  let cell = [0, 0, 0, 0];
  let afterHeadAwaitingFirstBodyRow = false;
  let lastTableEnd = 0;
  let currentTable;
  let currentBody;
  let currentCell;
  const map3 = new EditMap();
  while (++index2 < events.length) {
    const event2 = events[index2];
    const token = event2[1];
    if (event2[0] === "enter") {
      if (token.type === "tableHead") {
        afterHeadAwaitingFirstBodyRow = false;
        if (lastTableEnd !== 0) {
          flushTableEnd(map3, context, lastTableEnd, currentTable, currentBody);
          currentBody = void 0;
          lastTableEnd = 0;
        }
        currentTable = {
          type: "table",
          start: Object.assign({}, token.start),
          end: Object.assign({}, token.end)
        };
        map3.add(index2, 0, [["enter", currentTable, context]]);
      } else if (token.type === "tableRow" || token.type === "tableDelimiterRow") {
        inFirstCellAwaitingPipe = true;
        currentCell = void 0;
        lastCell = [0, 0, 0, 0];
        cell = [0, index2 + 1, 0, 0];
        if (afterHeadAwaitingFirstBodyRow) {
          afterHeadAwaitingFirstBodyRow = false;
          currentBody = {
            type: "tableBody",
            start: Object.assign({}, token.start),
            end: Object.assign({}, token.end)
          };
          map3.add(index2, 0, [["enter", currentBody, context]]);
        }
        rowKind = token.type === "tableDelimiterRow" ? 2 : currentBody ? 3 : 1;
      } else if (rowKind && (token.type === "data" || token.type === "tableDelimiterMarker" || token.type === "tableDelimiterFiller")) {
        inFirstCellAwaitingPipe = false;
        if (cell[2] === 0) {
          if (lastCell[1] !== 0) {
            cell[0] = cell[1];
            currentCell = flushCell(map3, context, lastCell, rowKind, void 0, currentCell);
            lastCell = [0, 0, 0, 0];
          }
          cell[2] = index2;
        }
      } else if (token.type === "tableCellDivider") {
        if (inFirstCellAwaitingPipe) {
          inFirstCellAwaitingPipe = false;
        } else {
          if (lastCell[1] !== 0) {
            cell[0] = cell[1];
            currentCell = flushCell(map3, context, lastCell, rowKind, void 0, currentCell);
          }
          lastCell = cell;
          cell = [lastCell[1], index2, 0, 0];
        }
      }
    } else if (token.type === "tableHead") {
      afterHeadAwaitingFirstBodyRow = true;
      lastTableEnd = index2;
    } else if (token.type === "tableRow" || token.type === "tableDelimiterRow") {
      lastTableEnd = index2;
      if (lastCell[1] !== 0) {
        cell[0] = cell[1];
        currentCell = flushCell(map3, context, lastCell, rowKind, index2, currentCell);
      } else if (cell[1] !== 0) {
        currentCell = flushCell(map3, context, cell, rowKind, index2, currentCell);
      }
      rowKind = 0;
    } else if (rowKind && (token.type === "data" || token.type === "tableDelimiterMarker" || token.type === "tableDelimiterFiller")) {
      cell[3] = index2;
    }
  }
  if (lastTableEnd !== 0) {
    flushTableEnd(map3, context, lastTableEnd, currentTable, currentBody);
  }
  map3.consume(context.events);
  index2 = -1;
  while (++index2 < context.events.length) {
    const event2 = context.events[index2];
    if (event2[0] === "enter" && event2[1].type === "table") {
      event2[1]._align = gfmTableAlign(context.events, index2);
    }
  }
  return events;
}
function flushCell(map3, context, range, rowKind, rowEnd, previousCell) {
  const groupName = rowKind === 1 ? "tableHeader" : rowKind === 2 ? "tableDelimiter" : "tableData";
  const valueName = "tableContent";
  if (range[0] !== 0) {
    previousCell.end = Object.assign({}, getPoint(context.events, range[0]));
    map3.add(range[0], 0, [["exit", previousCell, context]]);
  }
  const now = getPoint(context.events, range[1]);
  previousCell = {
    type: groupName,
    start: Object.assign({}, now),
    end: Object.assign({}, now)
  };
  map3.add(range[1], 0, [["enter", previousCell, context]]);
  if (range[2] !== 0) {
    const relatedStart = getPoint(context.events, range[2]);
    const relatedEnd = getPoint(context.events, range[3]);
    const valueToken = {
      type: valueName,
      start: Object.assign({}, relatedStart),
      end: Object.assign({}, relatedEnd)
    };
    map3.add(range[2], 0, [["enter", valueToken, context]]);
    if (rowKind !== 2) {
      const start = context.events[range[2]];
      const end = context.events[range[3]];
      start[1].end = Object.assign({}, end[1].end);
      start[1].type = "chunkText";
      start[1].contentType = "text";
      if (range[3] > range[2] + 1) {
        const a = range[2] + 1;
        const b = range[3] - range[2] - 1;
        map3.add(a, b, []);
      }
    }
    map3.add(range[3] + 1, 0, [["exit", valueToken, context]]);
  }
  if (rowEnd !== void 0) {
    previousCell.end = Object.assign({}, getPoint(context.events, rowEnd));
    map3.add(rowEnd, 0, [["exit", previousCell, context]]);
    previousCell = void 0;
  }
  return previousCell;
}
function flushTableEnd(map3, context, index2, table, tableBody) {
  const exits = [];
  const related = getPoint(context.events, index2);
  if (tableBody) {
    tableBody.end = Object.assign({}, related);
    exits.push(["exit", tableBody, context]);
  }
  table.end = Object.assign({}, related);
  exits.push(["exit", table, context]);
  map3.add(index2 + 1, 0, exits);
}
function getPoint(events, index2) {
  const event2 = events[index2];
  const side = event2[0] === "enter" ? "start" : "end";
  return event2[1][side];
}

var tasklistCheck = {
  name: "tasklistCheck",
  tokenize: tokenizeTasklistCheck
};
function gfmTaskListItem() {
  return {
    text: {
      [91]: tasklistCheck
    }
  };
}
function tokenizeTasklistCheck(effects, ok3, nok) {
  const self = this;
  return open;
  function open(code3) {
    if (
      self.previous !== null ||
      !self._gfmTasklistFirstContentOfListItem
    ) {
      return nok(code3);
    }
    effects.enter("taskListCheck");
    effects.enter("taskListCheckMarker");
    effects.consume(code3);
    effects.exit("taskListCheckMarker");
    return inside;
  }
  function inside(code3) {
    if (markdownLineEndingOrSpace(code3)) {
      effects.enter("taskListCheckValueUnchecked");
      effects.consume(code3);
      effects.exit("taskListCheckValueUnchecked");
      return close;
    }
    if (code3 === 88 || code3 === 120) {
      effects.enter("taskListCheckValueChecked");
      effects.consume(code3);
      effects.exit("taskListCheckValueChecked");
      return close;
    }
    return nok(code3);
  }
  function close(code3) {
    if (code3 === 93) {
      effects.enter("taskListCheckMarker");
      effects.consume(code3);
      effects.exit("taskListCheckMarker");
      effects.exit("taskListCheck");
      return after;
    }
    return nok(code3);
  }
  function after(code3) {
    if (markdownLineEnding(code3)) {
      return ok3(code3);
    }
    if (markdownSpace(code3)) {
      return effects.check({
        tokenize: spaceThenNonSpace
      }, ok3, nok)(code3);
    }
    return nok(code3);
  }
}
function spaceThenNonSpace(effects, ok3, nok) {
  return factorySpace(effects, after, "whitespace");
  function after(code3) {
    return code3 === null ? nok(code3) : ok3(code3);
  }
}

function gfm(options) {
  return combineExtensions([
    gfmAutolinkLiteral(),
    gfmFootnote(),
    gfmStrikethrough(options),
    gfmTable(),
    gfmTaskListItem()
  ]);
}

var emptyOptions2 = {};
function remarkGfm(options) {
  const self = (
    this
  );
  const settings = options || emptyOptions2;
  const data = self.data();
  const micromarkExtensions = data.micromarkExtensions || (data.micromarkExtensions = []);
  const fromMarkdownExtensions = data.fromMarkdownExtensions || (data.fromMarkdownExtensions = []);
  const toMarkdownExtensions = data.toMarkdownExtensions || (data.toMarkdownExtensions = []);
  micromarkExtensions.push(gfm(settings));
  fromMarkdownExtensions.push(gfmFromMarkdown());
  toMarkdownExtensions.push(gfmToMarkdown(settings));
}

var content2 = {
  tokenize: initializeContent
};
function initializeContent(effects) {
  const contentStart = effects.attempt(this.parser.constructs.contentInitial, afterContentStartConstruct, paragraphInitial);
  let previous3;
  return contentStart;
  function afterContentStartConstruct(code3) {
    if (code3 === null) {
      effects.consume(code3);
      return;
    }
    effects.enter("lineEnding");
    effects.consume(code3);
    effects.exit("lineEnding");
    return factorySpace(effects, contentStart, "linePrefix");
  }
  function paragraphInitial(code3) {
    effects.enter("paragraph");
    return lineStart(code3);
  }
  function lineStart(code3) {
    const token = effects.enter("chunkText", {
      contentType: "text",
      previous: previous3
    });
    if (previous3) {
      previous3.next = token;
    }
    previous3 = token;
    return data(code3);
  }
  function data(code3) {
    if (code3 === null) {
      effects.exit("chunkText");
      effects.exit("paragraph");
      effects.consume(code3);
      return;
    }
    if (markdownLineEnding(code3)) {
      effects.consume(code3);
      effects.exit("chunkText");
      return lineStart;
    }
    effects.consume(code3);
    return data;
  }
}

var document = {
  tokenize: initializeDocument
};
var containerConstruct = {
  tokenize: tokenizeContainer
};
function initializeDocument(effects) {
  const self = this;
  const stack = [];
  let continued = 0;
  let childFlow;
  let childToken;
  let lineStartOffset;
  return start;
  function start(code3) {
    if (continued < stack.length) {
      const item = stack[continued];
      self.containerState = item[1];
      return effects.attempt(item[0].continuation, documentContinue, checkNewContainers)(code3);
    }
    return checkNewContainers(code3);
  }
  function documentContinue(code3) {
    continued++;
    if (self.containerState._closeFlow) {
      self.containerState._closeFlow = void 0;
      if (childFlow) {
        closeFlow();
      }
      const indexBeforeExits = self.events.length;
      let indexBeforeFlow = indexBeforeExits;
      let point3;
      while (indexBeforeFlow--) {
        if (self.events[indexBeforeFlow][0] === "exit" && self.events[indexBeforeFlow][1].type === "chunkFlow") {
          point3 = self.events[indexBeforeFlow][1].end;
          break;
        }
      }
      exitContainers(continued);
      let index2 = indexBeforeExits;
      while (index2 < self.events.length) {
        self.events[index2][1].end = {
          ...point3
        };
        index2++;
      }
      splice(self.events, indexBeforeFlow + 1, 0, self.events.slice(indexBeforeExits));
      self.events.length = index2;
      return checkNewContainers(code3);
    }
    return start(code3);
  }
  function checkNewContainers(code3) {
    if (continued === stack.length) {
      if (!childFlow) {
        return documentContinued(code3);
      }
      if (childFlow.currentConstruct && childFlow.currentConstruct.concrete) {
        return flowStart(code3);
      }
      self.interrupt = Boolean(childFlow.currentConstruct && !childFlow._gfmTableDynamicInterruptHack);
    }
    self.containerState = {};
    return effects.check(containerConstruct, thereIsANewContainer, thereIsNoNewContainer)(code3);
  }
  function thereIsANewContainer(code3) {
    if (childFlow) closeFlow();
    exitContainers(continued);
    return documentContinued(code3);
  }
  function thereIsNoNewContainer(code3) {
    self.parser.lazy[self.now().line] = continued !== stack.length;
    lineStartOffset = self.now().offset;
    return flowStart(code3);
  }
  function documentContinued(code3) {
    self.containerState = {};
    return effects.attempt(containerConstruct, containerContinue, flowStart)(code3);
  }
  function containerContinue(code3) {
    continued++;
    stack.push([self.currentConstruct, self.containerState]);
    return documentContinued(code3);
  }
  function flowStart(code3) {
    if (code3 === null) {
      if (childFlow) closeFlow();
      exitContainers(0);
      effects.consume(code3);
      return;
    }
    childFlow = childFlow || self.parser.flow(self.now());
    effects.enter("chunkFlow", {
      _tokenizer: childFlow,
      contentType: "flow",
      previous: childToken
    });
    return flowContinue(code3);
  }
  function flowContinue(code3) {
    if (code3 === null) {
      writeToChild(effects.exit("chunkFlow"), true);
      exitContainers(0);
      effects.consume(code3);
      return;
    }
    if (markdownLineEnding(code3)) {
      effects.consume(code3);
      writeToChild(effects.exit("chunkFlow"));
      continued = 0;
      self.interrupt = void 0;
      return start;
    }
    effects.consume(code3);
    return flowContinue;
  }
  function writeToChild(token, endOfFile) {
    const stream = self.sliceStream(token);
    if (endOfFile) stream.push(null);
    token.previous = childToken;
    if (childToken) childToken.next = token;
    childToken = token;
    childFlow.defineSkip(token.start);
    childFlow.write(stream);
    if (self.parser.lazy[token.start.line]) {
      let index2 = childFlow.events.length;
      while (index2--) {
        if (
          childFlow.events[index2][1].start.offset < lineStartOffset &&
          (!childFlow.events[index2][1].end ||
          childFlow.events[index2][1].end.offset > lineStartOffset)
        ) {
          return;
        }
      }
      const indexBeforeExits = self.events.length;
      let indexBeforeFlow = indexBeforeExits;
      let seen;
      let point3;
      while (indexBeforeFlow--) {
        if (self.events[indexBeforeFlow][0] === "exit" && self.events[indexBeforeFlow][1].type === "chunkFlow") {
          if (seen) {
            point3 = self.events[indexBeforeFlow][1].end;
            break;
          }
          seen = true;
        }
      }
      exitContainers(continued);
      index2 = indexBeforeExits;
      while (index2 < self.events.length) {
        self.events[index2][1].end = {
          ...point3
        };
        index2++;
      }
      splice(self.events, indexBeforeFlow + 1, 0, self.events.slice(indexBeforeExits));
      self.events.length = index2;
    }
  }
  function exitContainers(size) {
    let index2 = stack.length;
    while (index2-- > size) {
      const entry = stack[index2];
      self.containerState = entry[1];
      entry[0].exit.call(self, effects);
    }
    stack.length = size;
  }
  function closeFlow() {
    childFlow.write([null]);
    childToken = void 0;
    childFlow = void 0;
    self.containerState._closeFlow = void 0;
  }
}
function tokenizeContainer(effects, ok3, nok) {
  return factorySpace(effects, effects.attempt(this.parser.constructs.document, ok3, nok), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}

var flow = {
  tokenize: initializeFlow
};
function initializeFlow(effects) {
  const self = this;
  const initial = effects.attempt(
    blankLine,
    atBlankEnding,
    effects.attempt(this.parser.constructs.flowInitial, afterConstruct, factorySpace(effects, effects.attempt(this.parser.constructs.flow, afterConstruct, effects.attempt(content, afterConstruct)), "linePrefix"))
  );
  return initial;
  function atBlankEnding(code3) {
    if (code3 === null) {
      effects.consume(code3);
      return;
    }
    effects.enter("lineEndingBlank");
    effects.consume(code3);
    effects.exit("lineEndingBlank");
    self.currentConstruct = void 0;
    return initial;
  }
  function afterConstruct(code3) {
    if (code3 === null) {
      effects.consume(code3);
      return;
    }
    effects.enter("lineEnding");
    effects.consume(code3);
    effects.exit("lineEnding");
    self.currentConstruct = void 0;
    return initial;
  }
}

var resolver = {
  resolveAll: createResolver()
};
var string = initializeFactory("string");
var text4 = initializeFactory("text");
function initializeFactory(field) {
  return {
    resolveAll: createResolver(field === "text" ? resolveAllLineSuffixes : void 0),
    tokenize: initializeText
  };
  function initializeText(effects) {
    const self = this;
    const constructs2 = this.parser.constructs[field];
    const text6 = effects.attempt(constructs2, start, notText);
    return start;
    function start(code3) {
      return atBreak(code3) ? text6(code3) : notText(code3);
    }
    function notText(code3) {
      if (code3 === null) {
        effects.consume(code3);
        return;
      }
      effects.enter("data");
      effects.consume(code3);
      return data;
    }
    function data(code3) {
      if (atBreak(code3)) {
        effects.exit("data");
        return text6(code3);
      }
      effects.consume(code3);
      return data;
    }
    function atBreak(code3) {
      if (code3 === null) {
        return true;
      }
      const list3 = constructs2[code3];
      let index2 = -1;
      if (list3) {
        while (++index2 < list3.length) {
          const item = list3[index2];
          if (!item.previous || item.previous.call(self, self.previous)) {
            return true;
          }
        }
      }
      return false;
    }
  }
}
function createResolver(extraResolver) {
  return resolveAllText;
  function resolveAllText(events, context) {
    let index2 = -1;
    let enter;
    while (++index2 <= events.length) {
      if (enter === void 0) {
        if (events[index2] && events[index2][1].type === "data") {
          enter = index2;
          index2++;
        }
      } else if (!events[index2] || events[index2][1].type !== "data") {
        if (index2 !== enter + 2) {
          events[enter][1].end = events[index2 - 1][1].end;
          events.splice(enter + 2, index2 - enter - 2);
          index2 = enter + 2;
        }
        enter = void 0;
      }
    }
    return extraResolver ? extraResolver(events, context) : events;
  }
}
function resolveAllLineSuffixes(events, context) {
  let eventIndex = 0;
  while (++eventIndex <= events.length) {
    if ((eventIndex === events.length || events[eventIndex][1].type === "lineEnding") && events[eventIndex - 1][1].type === "data") {
      const data = events[eventIndex - 1][1];
      const chunks = context.sliceStream(data);
      let index2 = chunks.length;
      let bufferIndex = -1;
      let size = 0;
      let tabs;
      while (index2--) {
        const chunk = chunks[index2];
        if (typeof chunk === "string") {
          bufferIndex = chunk.length;
          while (chunk.charCodeAt(bufferIndex - 1) === 32) {
            size++;
            bufferIndex--;
          }
          if (bufferIndex) break;
          bufferIndex = -1;
        } else if (chunk === -2) {
          tabs = true;
          size++;
        } else if (chunk === -1) {
        } else {
          index2++;
          break;
        }
      }
      if (context._contentTypeTextTrailing && eventIndex === events.length) {
        size = 0;
      }
      if (size) {
        const token = {
          type: eventIndex === events.length || tabs || size < 2 ? "lineSuffix" : "hardBreakTrailing",
          start: {
            _bufferIndex: index2 ? bufferIndex : data.start._bufferIndex + bufferIndex,
            _index: data.start._index + index2,
            line: data.end.line,
            column: data.end.column - size,
            offset: data.end.offset - size
          },
          end: {
            ...data.end
          }
        };
        data.end = {
          ...token.start
        };
        if (data.start.offset === data.end.offset) {
          Object.assign(data, token);
        } else {
          events.splice(eventIndex, 0, ["enter", token, context], ["exit", token, context]);
          eventIndex += 2;
        }
      }
      eventIndex++;
    }
  }
  return events;
}

var constructs_exports = {};
__export(constructs_exports, {
  attentionMarkers: () => attentionMarkers,
  contentInitial: () => contentInitial,
  disable: () => disable,
  document: () => document2,
  flow: () => flow2,
  flowInitial: () => flowInitial,
  insideSpan: () => insideSpan,
  string: () => string2,
  text: () => text5
});
var document2 = {
  [42]: list2,
  [43]: list2,
  [45]: list2,
  [48]: list2,
  [49]: list2,
  [50]: list2,
  [51]: list2,
  [52]: list2,
  [53]: list2,
  [54]: list2,
  [55]: list2,
  [56]: list2,
  [57]: list2,
  [62]: blockQuote
};
var contentInitial = {
  [91]: definition2
};
var flowInitial = {
  [-2]: codeIndented,
  [-1]: codeIndented,
  [32]: codeIndented
};
var flow2 = {
  [35]: headingAtx,
  [42]: thematicBreak2,
  [45]: [setextUnderline, thematicBreak2],
  [60]: htmlFlow,
  [61]: setextUnderline,
  [95]: thematicBreak2,
  [96]: codeFenced,
  [126]: codeFenced
};
var string2 = {
  [38]: characterReference,
  [92]: characterEscape
};
var text5 = {
  [-5]: lineEnding,
  [-4]: lineEnding,
  [-3]: lineEnding,
  [33]: labelStartImage,
  [38]: characterReference,
  [42]: attention,
  [60]: [autolink, htmlText],
  [91]: labelStartLink,
  [92]: [hardBreakEscape, characterEscape],
  [93]: labelEnd,
  [95]: attention,
  [96]: codeText
};
var insideSpan = {
  null: [attention, resolver]
};
var attentionMarkers = {
  null: [42, 95]
};
var disable = {
  null: []
};

function createTokenizer(parser, initialize, from) {
  let point3 = {
    _bufferIndex: -1,
    _index: 0,
    line: from && from.line || 1,
    column: from && from.column || 1,
    offset: from && from.offset || 0
  };
  const columnStart = {};
  const resolveAllConstructs = [];
  let chunks = [];
  let stack = [];
  let consumed = true;
  const effects = {
    attempt: constructFactory(onsuccessfulconstruct),
    check: constructFactory(onsuccessfulcheck),
    consume,
    enter,
    exit: exit3,
    interrupt: constructFactory(onsuccessfulcheck, {
      interrupt: true
    })
  };
  const context = {
    code: null,
    containerState: {},
    defineSkip,
    events: [],
    now,
    parser,
    previous: null,
    sliceSerialize,
    sliceStream,
    write
  };
  let state = initialize.tokenize.call(context, effects);
  let expectedCode;
  if (initialize.resolveAll) {
    resolveAllConstructs.push(initialize);
  }
  return context;
  function write(slice) {
    chunks = push(chunks, slice);
    main();
    if (chunks[chunks.length - 1] !== null) {
      return [];
    }
    addResult(initialize, 0);
    context.events = resolveAll(resolveAllConstructs, context.events, context);
    return context.events;
  }
  function sliceSerialize(token, expandTabs) {
    return serializeChunks(sliceStream(token), expandTabs);
  }
  function sliceStream(token) {
    return sliceChunks(chunks, token);
  }
  function now() {
    const {
      _bufferIndex,
      _index,
      line,
      column,
      offset
    } = point3;
    return {
      _bufferIndex,
      _index,
      line,
      column,
      offset
    };
  }
  function defineSkip(value) {
    columnStart[value.line] = value.column;
    accountForPotentialSkip();
  }
  function main() {
    let chunkIndex;
    while (point3._index < chunks.length) {
      const chunk = chunks[point3._index];
      if (typeof chunk === "string") {
        chunkIndex = point3._index;
        if (point3._bufferIndex < 0) {
          point3._bufferIndex = 0;
        }
        while (point3._index === chunkIndex && point3._bufferIndex < chunk.length) {
          go(chunk.charCodeAt(point3._bufferIndex));
        }
      } else {
        go(chunk);
      }
    }
  }
  function go(code3) {
    consumed = void 0;
    expectedCode = code3;
    state = state(code3);
  }
  function consume(code3) {
    if (markdownLineEnding(code3)) {
      point3.line++;
      point3.column = 1;
      point3.offset += code3 === -3 ? 2 : 1;
      accountForPotentialSkip();
    } else if (code3 !== -1) {
      point3.column++;
      point3.offset++;
    }
    if (point3._bufferIndex < 0) {
      point3._index++;
    } else {
      point3._bufferIndex++;
      if (point3._bufferIndex ===
      chunks[point3._index].length) {
        point3._bufferIndex = -1;
        point3._index++;
      }
    }
    context.previous = code3;
    consumed = true;
  }
  function enter(type, fields2) {
    const token = fields2 || {};
    token.type = type;
    token.start = now();
    context.events.push(["enter", token, context]);
    stack.push(token);
    return token;
  }
  function exit3(type) {
    const token = stack.pop();
    token.end = now();
    context.events.push(["exit", token, context]);
    return token;
  }
  function onsuccessfulconstruct(construct, info) {
    addResult(construct, info.from);
  }
  function onsuccessfulcheck(_, info) {
    info.restore();
  }
  function constructFactory(onreturn, fields2) {
    return hook;
    function hook(constructs2, returnState, bogusState) {
      let listOfConstructs;
      let constructIndex;
      let currentConstruct;
      let info;
      return Array.isArray(constructs2) ? (
        handleListOfConstructs(constructs2)
      ) : "tokenize" in constructs2 ? (
        handleListOfConstructs([
          constructs2
        ])
      ) : handleMapOfConstructs(constructs2);
      function handleMapOfConstructs(map3) {
        return start;
        function start(code3) {
          const left = code3 !== null && map3[code3];
          const all2 = code3 !== null && map3.null;
          const list3 = [
            ...Array.isArray(left) ? left : left ? [left] : [],
            ...Array.isArray(all2) ? all2 : all2 ? [all2] : []
          ];
          return handleListOfConstructs(list3)(code3);
        }
      }
      function handleListOfConstructs(list3) {
        listOfConstructs = list3;
        constructIndex = 0;
        if (list3.length === 0) {
          return bogusState;
        }
        return handleConstruct(list3[constructIndex]);
      }
      function handleConstruct(construct) {
        return start;
        function start(code3) {
          info = store();
          currentConstruct = construct;
          if (!construct.partial) {
            context.currentConstruct = construct;
          }
          if (construct.name && context.parser.constructs.disable.null.includes(construct.name)) {
            return nok(code3);
          }
          return construct.tokenize.call(
            fields2 ? Object.assign(Object.create(context), fields2) : context,
            effects,
            ok3,
            nok
          )(code3);
        }
      }
      function ok3(code3) {
        consumed = true;
        onreturn(currentConstruct, info);
        return returnState;
      }
      function nok(code3) {
        consumed = true;
        info.restore();
        if (++constructIndex < listOfConstructs.length) {
          return handleConstruct(listOfConstructs[constructIndex]);
        }
        return bogusState;
      }
    }
  }
  function addResult(construct, from2) {
    if (construct.resolveAll && !resolveAllConstructs.includes(construct)) {
      resolveAllConstructs.push(construct);
    }
    if (construct.resolve) {
      splice(context.events, from2, context.events.length - from2, construct.resolve(context.events.slice(from2), context));
    }
    if (construct.resolveTo) {
      context.events = construct.resolveTo(context.events, context);
    }
  }
  function store() {
    const startPoint = now();
    const startPrevious = context.previous;
    const startCurrentConstruct = context.currentConstruct;
    const startEventsIndex = context.events.length;
    const startStack = Array.from(stack);
    return {
      from: startEventsIndex,
      restore
    };
    function restore() {
      point3 = startPoint;
      context.previous = startPrevious;
      context.currentConstruct = startCurrentConstruct;
      context.events.length = startEventsIndex;
      stack = startStack;
      accountForPotentialSkip();
    }
  }
  function accountForPotentialSkip() {
    if (point3.line in columnStart && point3.column < 2) {
      point3.column = columnStart[point3.line];
      point3.offset += columnStart[point3.line] - 1;
    }
  }
}
function sliceChunks(chunks, token) {
  const startIndex = token.start._index;
  const startBufferIndex = token.start._bufferIndex;
  const endIndex = token.end._index;
  const endBufferIndex = token.end._bufferIndex;
  let view;
  if (startIndex === endIndex) {
    view = [chunks[startIndex].slice(startBufferIndex, endBufferIndex)];
  } else {
    view = chunks.slice(startIndex, endIndex);
    if (startBufferIndex > -1) {
      const head = view[0];
      if (typeof head === "string") {
        view[0] = head.slice(startBufferIndex);
      } else {
        view.shift();
      }
    }
    if (endBufferIndex > 0) {
      view.push(chunks[endIndex].slice(0, endBufferIndex));
    }
  }
  return view;
}
function serializeChunks(chunks, expandTabs) {
  let index2 = -1;
  const result = [];
  let atTab;
  while (++index2 < chunks.length) {
    const chunk = chunks[index2];
    let value;
    if (typeof chunk === "string") {
      value = chunk;
    } else switch (chunk) {
      case -5: {
        value = "\r";
        break;
      }
      case -4: {
        value = "\n";
        break;
      }
      case -3: {
        value = "\r\n";
        break;
      }
      case -2: {
        value = expandTabs ? " " : "	";
        break;
      }
      case -1: {
        if (!expandTabs && atTab) continue;
        value = " ";
        break;
      }
      default: {
        value = String.fromCharCode(chunk);
      }
    }
    atTab = chunk === -2;
    result.push(value);
  }
  return result.join("");
}

function parse(options) {
  const settings = options || {};
  const constructs2 = (
    combineExtensions([constructs_exports, ...settings.extensions || []])
  );
  const parser = {
    constructs: constructs2,
    content: create(content2),
    defined: [],
    document: create(document),
    flow: create(flow),
    lazy: {},
    string: create(string),
    text: create(text4)
  };
  return parser;
  function create(initial) {
    return creator;
    function creator(from) {
      return createTokenizer(parser, initial, from);
    }
  }
}

function postprocess(events) {
  while (!subtokenize(events)) {
  }
  return events;
}

var search = /[\0\t\n\r]/g;
function preprocess() {
  let column = 1;
  let buffer = "";
  let start = true;
  let atCarriageReturn;
  return preprocessor;
  function preprocessor(value, encoding, end) {
    const chunks = [];
    let match;
    let next;
    let startPosition;
    let endPosition;
    let code3;
    value = buffer + (typeof value === "string" ? value.toString() : new TextDecoder(encoding || void 0).decode(value));
    startPosition = 0;
    buffer = "";
    if (start) {
      if (value.charCodeAt(0) === 65279) {
        startPosition++;
      }
      start = void 0;
    }
    while (startPosition < value.length) {
      search.lastIndex = startPosition;
      match = search.exec(value);
      endPosition = match && match.index !== void 0 ? match.index : value.length;
      code3 = value.charCodeAt(endPosition);
      if (!match) {
        buffer = value.slice(startPosition);
        break;
      }
      if (code3 === 10 && startPosition === endPosition && atCarriageReturn) {
        chunks.push(-3);
        atCarriageReturn = void 0;
      } else {
        if (atCarriageReturn) {
          chunks.push(-5);
          atCarriageReturn = void 0;
        }
        if (startPosition < endPosition) {
          chunks.push(value.slice(startPosition, endPosition));
          column += endPosition - startPosition;
        }
        switch (code3) {
          case 0: {
            chunks.push(65533);
            column++;
            break;
          }
          case 9: {
            next = Math.ceil(column / 4) * 4;
            chunks.push(-2);
            while (column++ < next) chunks.push(-1);
            break;
          }
          case 10: {
            chunks.push(-4);
            column = 1;
            break;
          }
          default: {
            atCarriageReturn = true;
            column = 1;
          }
        }
      }
      startPosition = endPosition + 1;
    }
    if (end) {
      if (atCarriageReturn) chunks.push(-5);
      if (buffer) chunks.push(buffer);
      chunks.push(null);
    }
    return chunks;
  }
}

function stringifyPosition(value) {
  if (!value || typeof value !== "object") {
    return "";
  }
  if ("position" in value || "type" in value) {
    return position(value.position);
  }
  if ("start" in value || "end" in value) {
    return position(value);
  }
  if ("line" in value || "column" in value) {
    return point(value);
  }
  return "";
}
function point(point3) {
  return index(point3 && point3.line) + ":" + index(point3 && point3.column);
}
function position(pos) {
  return point(pos && pos.start) + "-" + point(pos && pos.end);
}
function index(value) {
  return value && typeof value === "number" ? value : 1;
}

var own2 = {}.hasOwnProperty;
function fromMarkdown(value, encoding, options) {
  if (encoding && typeof encoding === "object") {
    options = encoding;
    encoding = void 0;
  }
  return compiler(options)(postprocess(parse(options).document().write(preprocess()(value, encoding, true))));
}
function compiler(options) {
  const config = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: opener(link2),
      autolinkProtocol: onenterdata,
      autolinkEmail: onenterdata,
      atxHeading: opener(heading2),
      blockQuote: opener(blockQuote2),
      characterEscape: onenterdata,
      characterReference: onenterdata,
      codeFenced: opener(codeFlow),
      codeFencedFenceInfo: buffer,
      codeFencedFenceMeta: buffer,
      codeIndented: opener(codeFlow, buffer),
      codeText: opener(codeText2, buffer),
      codeTextData: onenterdata,
      data: onenterdata,
      codeFlowValue: onenterdata,
      definition: opener(definition3),
      definitionDestinationString: buffer,
      definitionLabelString: buffer,
      definitionTitleString: buffer,
      emphasis: opener(emphasis2),
      hardBreakEscape: opener(hardBreak2),
      hardBreakTrailing: opener(hardBreak2),
      htmlFlow: opener(html2, buffer),
      htmlFlowData: onenterdata,
      htmlText: opener(html2, buffer),
      htmlTextData: onenterdata,
      image: opener(image2),
      label: buffer,
      link: opener(link2),
      listItem: opener(listItem2),
      listItemValue: onenterlistitemvalue,
      listOrdered: opener(list3, onenterlistordered),
      listUnordered: opener(list3),
      paragraph: opener(paragraph2),
      reference: onenterreference,
      referenceString: buffer,
      resourceDestinationString: buffer,
      resourceTitleString: buffer,
      setextHeading: opener(heading2),
      strong: opener(strong2),
      thematicBreak: opener(thematicBreak3)
    },
    exit: {
      atxHeading: closer(),
      atxHeadingSequence: onexitatxheadingsequence,
      autolink: closer(),
      autolinkEmail: onexitautolinkemail,
      autolinkProtocol: onexitautolinkprotocol,
      blockQuote: closer(),
      characterEscapeValue: onexitdata,
      characterReferenceMarkerHexadecimal: onexitcharacterreferencemarker,
      characterReferenceMarkerNumeric: onexitcharacterreferencemarker,
      characterReferenceValue: onexitcharacterreferencevalue,
      characterReference: onexitcharacterreference,
      codeFenced: closer(onexitcodefenced),
      codeFencedFence: onexitcodefencedfence,
      codeFencedFenceInfo: onexitcodefencedfenceinfo,
      codeFencedFenceMeta: onexitcodefencedfencemeta,
      codeFlowValue: onexitdata,
      codeIndented: closer(onexitcodeindented),
      codeText: closer(onexitcodetext),
      codeTextData: onexitdata,
      data: onexitdata,
      definition: closer(),
      definitionDestinationString: onexitdefinitiondestinationstring,
      definitionLabelString: onexitdefinitionlabelstring,
      definitionTitleString: onexitdefinitiontitlestring,
      emphasis: closer(),
      hardBreakEscape: closer(onexithardbreak),
      hardBreakTrailing: closer(onexithardbreak),
      htmlFlow: closer(onexithtmlflow),
      htmlFlowData: onexitdata,
      htmlText: closer(onexithtmltext),
      htmlTextData: onexitdata,
      image: closer(onexitimage),
      label: onexitlabel,
      labelText: onexitlabeltext,
      lineEnding: onexitlineending,
      link: closer(onexitlink),
      listItem: closer(),
      listOrdered: closer(),
      listUnordered: closer(),
      paragraph: closer(),
      referenceString: onexitreferencestring,
      resourceDestinationString: onexitresourcedestinationstring,
      resourceTitleString: onexitresourcetitlestring,
      resource: onexitresource,
      setextHeading: closer(onexitsetextheading),
      setextHeadingLineSequence: onexitsetextheadinglinesequence,
      setextHeadingText: onexitsetextheadingtext,
      strong: closer(),
      thematicBreak: closer()
    }
  };
  configure(config, (options || {}).mdastExtensions || []);
  const data = {};
  return compile;
  function compile(events) {
    let tree = {
      type: "root",
      children: []
    };
    const context = {
      stack: [tree],
      tokenStack: [],
      config,
      enter,
      exit: exit3,
      buffer,
      resume,
      data
    };
    const listStack = [];
    let index2 = -1;
    while (++index2 < events.length) {
      if (events[index2][1].type === "listOrdered" || events[index2][1].type === "listUnordered") {
        if (events[index2][0] === "enter") {
          listStack.push(index2);
        } else {
          const tail = listStack.pop();
          index2 = prepareList(events, tail, index2);
        }
      }
    }
    index2 = -1;
    while (++index2 < events.length) {
      const handler = config[events[index2][0]];
      if (own2.call(handler, events[index2][1].type)) {
        handler[events[index2][1].type].call(Object.assign({
          sliceSerialize: events[index2][2].sliceSerialize
        }, context), events[index2][1]);
      }
    }
    if (context.tokenStack.length > 0) {
      const tail = context.tokenStack[context.tokenStack.length - 1];
      const handler = tail[1] || defaultOnError;
      handler.call(context, void 0, tail[0]);
    }
    tree.position = {
      start: point2(events.length > 0 ? events[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: point2(events.length > 0 ? events[events.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    };
    index2 = -1;
    while (++index2 < config.transforms.length) {
      tree = config.transforms[index2](tree) || tree;
    }
    return tree;
  }
  function prepareList(events, start, length) {
    let index2 = start - 1;
    let containerBalance = -1;
    let listSpread = false;
    let listItem3;
    let lineIndex;
    let firstBlankLineIndex;
    let atMarker;
    while (++index2 <= length) {
      const event2 = events[index2];
      switch (event2[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote": {
          if (event2[0] === "enter") {
            containerBalance++;
          } else {
            containerBalance--;
          }
          atMarker = void 0;
          break;
        }
        case "lineEndingBlank": {
          if (event2[0] === "enter") {
            if (listItem3 && !atMarker && !containerBalance && !firstBlankLineIndex) {
              firstBlankLineIndex = index2;
            }
            atMarker = void 0;
          }
          break;
        }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace": {
          break;
        }
        default: {
          atMarker = void 0;
        }
      }
      if (!containerBalance && event2[0] === "enter" && event2[1].type === "listItemPrefix" || containerBalance === -1 && event2[0] === "exit" && (event2[1].type === "listUnordered" || event2[1].type === "listOrdered")) {
        if (listItem3) {
          let tailIndex = index2;
          lineIndex = void 0;
          while (tailIndex--) {
            const tailEvent = events[tailIndex];
            if (tailEvent[1].type === "lineEnding" || tailEvent[1].type === "lineEndingBlank") {
              if (tailEvent[0] === "exit") continue;
              if (lineIndex) {
                events[lineIndex][1].type = "lineEndingBlank";
                listSpread = true;
              }
              tailEvent[1].type = "lineEnding";
              lineIndex = tailIndex;
            } else if (tailEvent[1].type === "linePrefix" || tailEvent[1].type === "blockQuotePrefix" || tailEvent[1].type === "blockQuotePrefixWhitespace" || tailEvent[1].type === "blockQuoteMarker" || tailEvent[1].type === "listItemIndent") {
            } else {
              break;
            }
          }
          if (firstBlankLineIndex && (!lineIndex || firstBlankLineIndex < lineIndex)) {
            listItem3._spread = true;
          }
          listItem3.end = Object.assign({}, lineIndex ? events[lineIndex][1].start : event2[1].end);
          events.splice(lineIndex || index2, 0, ["exit", listItem3, event2[2]]);
          index2++;
          length++;
        }
        if (event2[1].type === "listItemPrefix") {
          const item = {
            type: "listItem",
            _spread: false,
            start: Object.assign({}, event2[1].start),
            end: void 0
          };
          listItem3 = item;
          events.splice(index2, 0, ["enter", item, event2[2]]);
          index2++;
          length++;
          firstBlankLineIndex = void 0;
          atMarker = true;
        }
      }
    }
    events[start][1]._spread = listSpread;
    return length;
  }
  function opener(create, and) {
    return open;
    function open(token) {
      enter.call(this, create(token), token);
      if (and) and.call(this, token);
    }
  }
  function buffer() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function enter(node2, token, errorHandler) {
    const parent = this.stack[this.stack.length - 1];
    const siblings = parent.children;
    siblings.push(node2);
    this.stack.push(node2);
    this.tokenStack.push([token, errorHandler || void 0]);
    node2.position = {
      start: point2(token.start),
      end: void 0
    };
  }
  function closer(and) {
    return close;
    function close(token) {
      if (and) and.call(this, token);
      exit3.call(this, token);
    }
  }
  function exit3(token, onExitError) {
    const node2 = this.stack.pop();
    const open = this.tokenStack.pop();
    if (!open) {
      throw new Error("Cannot close `" + token.type + "` (" + stringifyPosition({
        start: token.start,
        end: token.end
      }) + "): it\u2019s not open");
    } else if (open[0].type !== token.type) {
      if (onExitError) {
        onExitError.call(this, token, open[0]);
      } else {
        const handler = open[1] || defaultOnError;
        handler.call(this, token, open[0]);
      }
    }
    node2.position.end = point2(token.end);
  }
  function resume() {
    return toString(this.stack.pop());
  }
  function onenterlistordered() {
    this.data.expectingFirstListItemValue = true;
  }
  function onenterlistitemvalue(token) {
    if (this.data.expectingFirstListItemValue) {
      const ancestor = this.stack[this.stack.length - 2];
      ancestor.start = Number.parseInt(this.sliceSerialize(token), 10);
      this.data.expectingFirstListItemValue = void 0;
    }
  }
  function onexitcodefencedfenceinfo() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.lang = data2;
  }
  function onexitcodefencedfencemeta() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.meta = data2;
  }
  function onexitcodefencedfence() {
    if (this.data.flowCodeInside) return;
    this.buffer();
    this.data.flowCodeInside = true;
  }
  function onexitcodefenced() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, "");
    this.data.flowCodeInside = void 0;
  }
  function onexitcodeindented() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2.replace(/(\r?\n|\r)$/g, "");
  }
  function onexitdefinitionlabelstring(token) {
    const label = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.label = label;
    node2.identifier = normalizeIdentifier(this.sliceSerialize(token)).toLowerCase();
  }
  function onexitdefinitiontitlestring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.title = data2;
  }
  function onexitdefinitiondestinationstring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.url = data2;
  }
  function onexitatxheadingsequence(token) {
    const node2 = this.stack[this.stack.length - 1];
    if (!node2.depth) {
      const depth = this.sliceSerialize(token).length;
      node2.depth = depth;
    }
  }
  function onexitsetextheadingtext() {
    this.data.setextHeadingSlurpLineEnding = true;
  }
  function onexitsetextheadinglinesequence(token) {
    const node2 = this.stack[this.stack.length - 1];
    node2.depth = this.sliceSerialize(token).codePointAt(0) === 61 ? 1 : 2;
  }
  function onexitsetextheading() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function onenterdata(token) {
    const node2 = this.stack[this.stack.length - 1];
    const siblings = node2.children;
    let tail = siblings[siblings.length - 1];
    if (!tail || tail.type !== "text") {
      tail = text6();
      tail.position = {
        start: point2(token.start),
        end: void 0
      };
      siblings.push(tail);
    }
    this.stack.push(tail);
  }
  function onexitdata(token) {
    const tail = this.stack.pop();
    tail.value += this.sliceSerialize(token);
    tail.position.end = point2(token.end);
  }
  function onexitlineending(token) {
    const context = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const tail = context.children[context.children.length - 1];
      tail.position.end = point2(token.end);
      this.data.atHardBreak = void 0;
      return;
    }
    if (!this.data.setextHeadingSlurpLineEnding && config.canContainEols.includes(context.type)) {
      onenterdata.call(this, token);
      onexitdata.call(this, token);
    }
  }
  function onexithardbreak() {
    this.data.atHardBreak = true;
  }
  function onexithtmlflow() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexithtmltext() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexitcodetext() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexitlink() {
    const node2 = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const referenceType = this.data.referenceType || "shortcut";
      node2.type += "Reference";
      node2.referenceType = referenceType;
      delete node2.url;
      delete node2.title;
    } else {
      delete node2.identifier;
      delete node2.label;
    }
    this.data.referenceType = void 0;
  }
  function onexitimage() {
    const node2 = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const referenceType = this.data.referenceType || "shortcut";
      node2.type += "Reference";
      node2.referenceType = referenceType;
      delete node2.url;
      delete node2.title;
    } else {
      delete node2.identifier;
      delete node2.label;
    }
    this.data.referenceType = void 0;
  }
  function onexitlabeltext(token) {
    const string3 = this.sliceSerialize(token);
    const ancestor = this.stack[this.stack.length - 2];
    ancestor.label = decodeString(string3);
    ancestor.identifier = normalizeIdentifier(string3).toLowerCase();
  }
  function onexitlabel() {
    const fragment = this.stack[this.stack.length - 1];
    const value = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    this.data.inReference = true;
    if (node2.type === "link") {
      const children = fragment.children;
      node2.children = children;
    } else {
      node2.alt = value;
    }
  }
  function onexitresourcedestinationstring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.url = data2;
  }
  function onexitresourcetitlestring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.title = data2;
  }
  function onexitresource() {
    this.data.inReference = void 0;
  }
  function onenterreference() {
    this.data.referenceType = "collapsed";
  }
  function onexitreferencestring(token) {
    const label = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.label = label;
    node2.identifier = normalizeIdentifier(this.sliceSerialize(token)).toLowerCase();
    this.data.referenceType = "full";
  }
  function onexitcharacterreferencemarker(token) {
    this.data.characterReferenceType = token.type;
  }
  function onexitcharacterreferencevalue(token) {
    const data2 = this.sliceSerialize(token);
    const type = this.data.characterReferenceType;
    let value;
    if (type) {
      value = decodeNumericCharacterReference(data2, type === "characterReferenceMarkerNumeric" ? 10 : 16);
      this.data.characterReferenceType = void 0;
    } else {
      const result = decodeNamedCharacterReference(data2);
      value = result;
    }
    const tail = this.stack[this.stack.length - 1];
    tail.value += value;
  }
  function onexitcharacterreference(token) {
    const tail = this.stack.pop();
    tail.position.end = point2(token.end);
  }
  function onexitautolinkprotocol(token) {
    onexitdata.call(this, token);
    const node2 = this.stack[this.stack.length - 1];
    node2.url = this.sliceSerialize(token);
  }
  function onexitautolinkemail(token) {
    onexitdata.call(this, token);
    const node2 = this.stack[this.stack.length - 1];
    node2.url = "mailto:" + this.sliceSerialize(token);
  }
  function blockQuote2() {
    return {
      type: "blockquote",
      children: []
    };
  }
  function codeFlow() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
    };
  }
  function codeText2() {
    return {
      type: "inlineCode",
      value: ""
    };
  }
  function definition3() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: ""
    };
  }
  function emphasis2() {
    return {
      type: "emphasis",
      children: []
    };
  }
  function heading2() {
    return {
      type: "heading",
      depth: 0,
      children: []
    };
  }
  function hardBreak2() {
    return {
      type: "break"
    };
  }
  function html2() {
    return {
      type: "html",
      value: ""
    };
  }
  function image2() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null
    };
  }
  function link2() {
    return {
      type: "link",
      title: null,
      url: "",
      children: []
    };
  }
  function list3(token) {
    return {
      type: "list",
      ordered: token.type === "listOrdered",
      start: null,
      spread: token._spread,
      children: []
    };
  }
  function listItem2(token) {
    return {
      type: "listItem",
      spread: token._spread,
      checked: null,
      children: []
    };
  }
  function paragraph2() {
    return {
      type: "paragraph",
      children: []
    };
  }
  function strong2() {
    return {
      type: "strong",
      children: []
    };
  }
  function text6() {
    return {
      type: "text",
      value: ""
    };
  }
  function thematicBreak3() {
    return {
      type: "thematicBreak"
    };
  }
}
function point2(d) {
  return {
    line: d.line,
    column: d.column,
    offset: d.offset
  };
}
function configure(combined, extensions) {
  let index2 = -1;
  while (++index2 < extensions.length) {
    const value = extensions[index2];
    if (Array.isArray(value)) {
      configure(combined, value);
    } else {
      extension(combined, value);
    }
  }
}
function extension(combined, extension2) {
  let key;
  for (key in extension2) {
    if (own2.call(extension2, key)) {
      switch (key) {
        case "canContainEols": {
          const right = extension2[key];
          if (right) {
            combined[key].push(...right);
          }
          break;
        }
        case "transforms": {
          const right = extension2[key];
          if (right) {
            combined[key].push(...right);
          }
          break;
        }
        case "enter":
        case "exit": {
          const right = extension2[key];
          if (right) {
            Object.assign(combined[key], right);
          }
          break;
        }
      }
    }
  }
}
function defaultOnError(left, right) {
  if (left) {
    throw new Error("Cannot close `" + left.type + "` (" + stringifyPosition({
      start: left.start,
      end: left.end
    }) + "): a different token (`" + right.type + "`, " + stringifyPosition({
      start: right.start,
      end: right.end
    }) + ") is open");
  } else {
    throw new Error("Cannot close document, a token (`" + right.type + "`, " + stringifyPosition({
      start: right.start,
      end: right.end
    }) + ") is still open");
  }
}

function remarkParse(options) {
  const self = this;
  self.parser = parser;
  function parser(doc) {
    return fromMarkdown(doc, {
      ...self.data("settings"),
      ...options,
      extensions: self.data("micromarkExtensions") || [],
      mdastExtensions: self.data("fromMarkdownExtensions") || []
    });
  }
}

function bail(error) {
  if (error) {
    throw error;
  }
}

var import_extend = __toESM(require_extend(), 1);

function isPlainObject(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return (prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null) && !(Symbol.toStringTag in value) && !(Symbol.iterator in value);
}

function trough() {
  const fns = [];
  const pipeline = { run, use };
  return pipeline;
  function run(...values) {
    let middlewareIndex = -1;
    const callback = values.pop();
    if (typeof callback !== "function") {
      throw new TypeError("Expected function as last argument, not " + callback);
    }
    next(null, ...values);
    function next(error, ...output) {
      const fn = fns[++middlewareIndex];
      let index2 = -1;
      if (error) {
        callback(error);
        return;
      }
      while (++index2 < values.length) {
        if (output[index2] === null || output[index2] === void 0) {
          output[index2] = values[index2];
        }
      }
      values = output;
      if (fn) {
        wrap(fn, next)(...output);
      } else {
        callback(null, ...output);
      }
    }
  }
  function use(middelware) {
    if (typeof middelware !== "function") {
      throw new TypeError(
        "Expected `middelware` to be a function, not " + middelware
      );
    }
    fns.push(middelware);
    return pipeline;
  }
}
function wrap(middleware, callback) {
  let called;
  return wrapped;
  function wrapped(...parameters) {
    const fnExpectsCallback = middleware.length > parameters.length;
    let result;
    if (fnExpectsCallback) {
      parameters.push(done);
    }
    try {
      result = middleware.apply(this, parameters);
    } catch (error) {
      const exception = (
        error
      );
      if (fnExpectsCallback && called) {
        throw exception;
      }
      return done(exception);
    }
    if (!fnExpectsCallback) {
      if (result && result.then && typeof result.then === "function") {
        result.then(then, done);
      } else if (result instanceof Error) {
        done(result);
      } else {
        then(result);
      }
    }
  }
  function done(error, ...output) {
    if (!called) {
      called = true;
      callback(error, ...output);
    }
  }
  function then(value) {
    done(null, value);
  }
}

var VFileMessage = class extends Error {
  constructor(causeOrReason, optionsOrParentOrPlace, origin) {
    super();
    if (typeof optionsOrParentOrPlace === "string") {
      origin = optionsOrParentOrPlace;
      optionsOrParentOrPlace = void 0;
    }
    let reason = "";
    let options = {};
    let legacyCause = false;
    if (optionsOrParentOrPlace) {
      if ("line" in optionsOrParentOrPlace && "column" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("start" in optionsOrParentOrPlace && "end" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("type" in optionsOrParentOrPlace) {
        options = {
          ancestors: [optionsOrParentOrPlace],
          place: optionsOrParentOrPlace.position
        };
      } else {
        options = { ...optionsOrParentOrPlace };
      }
    }
    if (typeof causeOrReason === "string") {
      reason = causeOrReason;
    } else if (!options.cause && causeOrReason) {
      legacyCause = true;
      reason = causeOrReason.message;
      options.cause = causeOrReason;
    }
    if (!options.ruleId && !options.source && typeof origin === "string") {
      const index2 = origin.indexOf(":");
      if (index2 === -1) {
        options.ruleId = origin;
      } else {
        options.source = origin.slice(0, index2);
        options.ruleId = origin.slice(index2 + 1);
      }
    }
    if (!options.place && options.ancestors && options.ancestors) {
      const parent = options.ancestors[options.ancestors.length - 1];
      if (parent) {
        options.place = parent.position;
      }
    }
    const start = options.place && "start" in options.place ? options.place.start : options.place;
    this.ancestors = options.ancestors || void 0;
    this.cause = options.cause || void 0;
    this.column = start ? start.column : void 0;
    this.fatal = void 0;
    this.file = "";
    this.message = reason;
    this.line = start ? start.line : void 0;
    this.name = stringifyPosition(options.place) || "1:1";
    this.place = options.place || void 0;
    this.reason = this.message;
    this.ruleId = options.ruleId || void 0;
    this.source = options.source || void 0;
    this.stack = legacyCause && options.cause && typeof options.cause.stack === "string" ? options.cause.stack : "";
    this.actual = void 0;
    this.expected = void 0;
    this.note = void 0;
    this.url = void 0;
  }
};
VFileMessage.prototype.file = "";
VFileMessage.prototype.name = "";
VFileMessage.prototype.reason = "";
VFileMessage.prototype.message = "";
VFileMessage.prototype.stack = "";
VFileMessage.prototype.column = void 0;
VFileMessage.prototype.line = void 0;
VFileMessage.prototype.ancestors = void 0;
VFileMessage.prototype.cause = void 0;
VFileMessage.prototype.fatal = void 0;
VFileMessage.prototype.place = void 0;
VFileMessage.prototype.ruleId = void 0;
VFileMessage.prototype.source = void 0;

import { default as default2 } from "node:path";

import { default as default3 } from "node:process";

import { fileURLToPath } from "node:url";

function isUrl(fileUrlOrPath) {
  return Boolean(
    fileUrlOrPath !== null && typeof fileUrlOrPath === "object" && "href" in fileUrlOrPath && fileUrlOrPath.href && "protocol" in fileUrlOrPath && fileUrlOrPath.protocol &&
    fileUrlOrPath.auth === void 0
  );
}

var order = (
  [
    "history",
    "path",
    "basename",
    "stem",
    "extname",
    "dirname"
  ]
);
var VFile = class {
  constructor(value) {
    let options;
    if (!value) {
      options = {};
    } else if (isUrl(value)) {
      options = { path: value };
    } else if (typeof value === "string" || isUint8Array(value)) {
      options = { value };
    } else {
      options = value;
    }
    this.cwd = "cwd" in options ? "" : default3.cwd();
    this.data = {};
    this.history = [];
    this.messages = [];
    this.value;
    this.map;
    this.result;
    this.stored;
    let index2 = -1;
    while (++index2 < order.length) {
      const field2 = order[index2];
      if (field2 in options && options[field2] !== void 0 && options[field2] !== null) {
        this[field2] = field2 === "history" ? [...options[field2]] : options[field2];
      }
    }
    let field;
    for (field in options) {
      if (!order.includes(field)) {
        this[field] = options[field];
      }
    }
  }
  get basename() {
    return typeof this.path === "string" ? default2.basename(this.path) : void 0;
  }
  set basename(basename) {
    assertNonEmpty(basename, "basename");
    assertPart(basename, "basename");
    this.path = default2.join(this.dirname || "", basename);
  }
  get dirname() {
    return typeof this.path === "string" ? default2.dirname(this.path) : void 0;
  }
  set dirname(dirname) {
    assertPath(this.basename, "dirname");
    this.path = default2.join(dirname || "", this.basename);
  }
  get extname() {
    return typeof this.path === "string" ? default2.extname(this.path) : void 0;
  }
  set extname(extname) {
    assertPart(extname, "extname");
    assertPath(this.dirname, "extname");
    if (extname) {
      if (extname.codePointAt(0) !== 46) {
        throw new Error("`extname` must start with `.`");
      }
      if (extname.includes(".", 1)) {
        throw new Error("`extname` cannot contain multiple dots");
      }
    }
    this.path = default2.join(this.dirname, this.stem + (extname || ""));
  }
  get path() {
    return this.history[this.history.length - 1];
  }
  set path(path2) {
    if (isUrl(path2)) {
      path2 = fileURLToPath(path2);
    }
    assertNonEmpty(path2, "path");
    if (this.path !== path2) {
      this.history.push(path2);
    }
  }
  get stem() {
    return typeof this.path === "string" ? default2.basename(this.path, this.extname) : void 0;
  }
  set stem(stem) {
    assertNonEmpty(stem, "stem");
    assertPart(stem, "stem");
    this.path = default2.join(this.dirname || "", stem + (this.extname || ""));
  }
  fail(causeOrReason, optionsOrParentOrPlace, origin) {
    const message = this.message(causeOrReason, optionsOrParentOrPlace, origin);
    message.fatal = true;
    throw message;
  }
  info(causeOrReason, optionsOrParentOrPlace, origin) {
    const message = this.message(causeOrReason, optionsOrParentOrPlace, origin);
    message.fatal = void 0;
    return message;
  }
  message(causeOrReason, optionsOrParentOrPlace, origin) {
    const message = new VFileMessage(
      causeOrReason,
      optionsOrParentOrPlace,
      origin
    );
    if (this.path) {
      message.name = this.path + ":" + message.name;
      message.file = this.path;
    }
    message.fatal = false;
    this.messages.push(message);
    return message;
  }
  toString(encoding) {
    if (this.value === void 0) {
      return "";
    }
    if (typeof this.value === "string") {
      return this.value;
    }
    const decoder = new TextDecoder(encoding || void 0);
    return decoder.decode(this.value);
  }
};
function assertPart(part, name) {
  if (part && part.includes(default2.sep)) {
    throw new Error(
      "`" + name + "` cannot be a path: did not expect `" + default2.sep + "`"
    );
  }
}
function assertNonEmpty(part, name) {
  if (!part) {
    throw new Error("`" + name + "` cannot be empty");
  }
}
function assertPath(path2, name) {
  if (!path2) {
    throw new Error("Setting `" + name + "` requires `path` to be set too");
  }
}
function isUint8Array(value) {
  return Boolean(
    value && typeof value === "object" && "byteLength" in value && "byteOffset" in value
  );
}

var CallableInstance = (
  (function(property) {
    const self = this;
    const constr = self.constructor;
    const proto = (
      constr.prototype
    );
    const value = proto[property];
    const apply = function() {
      return value.apply(apply, arguments);
    };
    Object.setPrototypeOf(apply, proto);
    return apply;
  })
);

var own3 = {}.hasOwnProperty;
var Processor = class _Processor extends CallableInstance {
  constructor() {
    super("copy");
    this.Compiler = void 0;
    this.Parser = void 0;
    this.attachers = [];
    this.compiler = void 0;
    this.freezeIndex = -1;
    this.frozen = void 0;
    this.namespace = {};
    this.parser = void 0;
    this.transformers = trough();
  }
  copy() {
    const destination = (
      new _Processor()
    );
    let index2 = -1;
    while (++index2 < this.attachers.length) {
      const attacher = this.attachers[index2];
      destination.use(...attacher);
    }
    destination.data((0, import_extend.default)(true, {}, this.namespace));
    return destination;
  }
  data(key, value) {
    if (typeof key === "string") {
      if (arguments.length === 2) {
        assertUnfrozen("data", this.frozen);
        this.namespace[key] = value;
        return this;
      }
      return own3.call(this.namespace, key) && this.namespace[key] || void 0;
    }
    if (key) {
      assertUnfrozen("data", this.frozen);
      this.namespace = key;
      return this;
    }
    return this.namespace;
  }
  freeze() {
    if (this.frozen) {
      return this;
    }
    const self = (
      this
    );
    while (++this.freezeIndex < this.attachers.length) {
      const [attacher, ...options] = this.attachers[this.freezeIndex];
      if (options[0] === false) {
        continue;
      }
      if (options[0] === true) {
        options[0] = void 0;
      }
      const transformer = attacher.call(self, ...options);
      if (typeof transformer === "function") {
        this.transformers.use(transformer);
      }
    }
    this.frozen = true;
    this.freezeIndex = Number.POSITIVE_INFINITY;
    return this;
  }
  parse(file) {
    this.freeze();
    const realFile = vfile(file);
    const parser = this.parser || this.Parser;
    assertParser("parse", parser);
    return parser(String(realFile), realFile);
  }
  process(file, done) {
    const self = this;
    this.freeze();
    assertParser("process", this.parser || this.Parser);
    assertCompiler("process", this.compiler || this.Compiler);
    return done ? executor(void 0, done) : new Promise(executor);
    function executor(resolve3, reject) {
      const realFile = vfile(file);
      const parseTree = (
        self.parse(realFile)
      );
      self.run(parseTree, realFile, function(error, tree, file2) {
        if (error || !tree || !file2) {
          return realDone(error);
        }
        const compileTree = (
          tree
        );
        const compileResult = self.stringify(compileTree, file2);
        if (looksLikeAValue(compileResult)) {
          file2.value = compileResult;
        } else {
          file2.result = compileResult;
        }
        realDone(
          error,
          file2
        );
      });
      function realDone(error, file2) {
        if (error || !file2) {
          reject(error);
        } else if (resolve3) {
          resolve3(file2);
        } else {
          ok(done, "`done` is defined if `resolve` is not");
          done(void 0, file2);
        }
      }
    }
  }
  processSync(file) {
    let complete = false;
    let result;
    this.freeze();
    assertParser("processSync", this.parser || this.Parser);
    assertCompiler("processSync", this.compiler || this.Compiler);
    this.process(file, realDone);
    assertDone("processSync", "process", complete);
    ok(result, "we either bailed on an error or have a tree");
    return result;
    function realDone(error, file2) {
      complete = true;
      bail(error);
      result = file2;
    }
  }
  run(tree, file, done) {
    assertNode(tree);
    this.freeze();
    const transformers = this.transformers;
    if (!done && typeof file === "function") {
      done = file;
      file = void 0;
    }
    return done ? executor(void 0, done) : new Promise(executor);
    function executor(resolve3, reject) {
      ok(
        typeof file !== "function",
        "`file` can\u2019t be a `done` anymore, we checked"
      );
      const realFile = vfile(file);
      transformers.run(tree, realFile, realDone);
      function realDone(error, outputTree, file2) {
        const resultingTree = (
          outputTree || tree
        );
        if (error) {
          reject(error);
        } else if (resolve3) {
          resolve3(resultingTree);
        } else {
          ok(done, "`done` is defined if `resolve` is not");
          done(void 0, resultingTree, file2);
        }
      }
    }
  }
  runSync(tree, file) {
    let complete = false;
    let result;
    this.run(tree, file, realDone);
    assertDone("runSync", "run", complete);
    ok(result, "we either bailed on an error or have a tree");
    return result;
    function realDone(error, tree2) {
      bail(error);
      result = tree2;
      complete = true;
    }
  }
  stringify(tree, file) {
    this.freeze();
    const realFile = vfile(file);
    const compiler2 = this.compiler || this.Compiler;
    assertCompiler("stringify", compiler2);
    assertNode(tree);
    return compiler2(tree, realFile);
  }
  use(value, ...parameters) {
    const attachers = this.attachers;
    const namespace = this.namespace;
    assertUnfrozen("use", this.frozen);
    if (value === null || value === void 0) {
    } else if (typeof value === "function") {
      addPlugin(value, parameters);
    } else if (typeof value === "object") {
      if (Array.isArray(value)) {
        addList(value);
      } else {
        addPreset(value);
      }
    } else {
      throw new TypeError("Expected usable value, not `" + value + "`");
    }
    return this;
    function add(value2) {
      if (typeof value2 === "function") {
        addPlugin(value2, []);
      } else if (typeof value2 === "object") {
        if (Array.isArray(value2)) {
          const [plugin, ...parameters2] = (
            value2
          );
          addPlugin(plugin, parameters2);
        } else {
          addPreset(value2);
        }
      } else {
        throw new TypeError("Expected usable value, not `" + value2 + "`");
      }
    }
    function addPreset(result) {
      if (!("plugins" in result) && !("settings" in result)) {
        throw new Error(
          "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither"
        );
      }
      addList(result.plugins);
      if (result.settings) {
        namespace.settings = (0, import_extend.default)(true, namespace.settings, result.settings);
      }
    }
    function addList(plugins) {
      let index2 = -1;
      if (plugins === null || plugins === void 0) {
      } else if (Array.isArray(plugins)) {
        while (++index2 < plugins.length) {
          const thing = plugins[index2];
          add(thing);
        }
      } else {
        throw new TypeError("Expected a list of plugins, not `" + plugins + "`");
      }
    }
    function addPlugin(plugin, parameters2) {
      let index2 = -1;
      let entryIndex = -1;
      while (++index2 < attachers.length) {
        if (attachers[index2][0] === plugin) {
          entryIndex = index2;
          break;
        }
      }
      if (entryIndex === -1) {
        attachers.push([plugin, ...parameters2]);
      } else if (parameters2.length > 0) {
        let [primary, ...rest] = parameters2;
        const currentPrimary = attachers[entryIndex][1];
        if (isPlainObject(currentPrimary) && isPlainObject(primary)) {
          primary = (0, import_extend.default)(true, currentPrimary, primary);
        }
        attachers[entryIndex] = [plugin, primary, ...rest];
      }
    }
  }
};
var unified = new Processor().freeze();
function assertParser(name, value) {
  if (typeof value !== "function") {
    throw new TypeError("Cannot `" + name + "` without `parser`");
  }
}
function assertCompiler(name, value) {
  if (typeof value !== "function") {
    throw new TypeError("Cannot `" + name + "` without `compiler`");
  }
}
function assertUnfrozen(name, frozen) {
  if (frozen) {
    throw new Error(
      "Cannot call `" + name + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`."
    );
  }
}
function assertNode(node2) {
  if (!isPlainObject(node2) || typeof node2.type !== "string") {
    throw new TypeError("Expected node, got `" + node2 + "`");
  }
}
function assertDone(name, asyncName, complete) {
  if (!complete) {
    throw new Error(
      "`" + name + "` finished async. Use `" + asyncName + "` instead"
    );
  }
}
function vfile(value) {
  return looksLikeAVFile(value) ? value : new VFile(value);
}
function looksLikeAVFile(value) {
  return Boolean(
    value && typeof value === "object" && "message" in value && "messages" in value
  );
}
function looksLikeAValue(value) {
  return typeof value === "string" || isUint8Array2(value);
}
function isUint8Array2(value) {
  return Boolean(
    value && typeof value === "object" && "byteLength" in value && "byteOffset" in value
  );
}

var SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
var CONTROL2 = /[\u0000-\u001f\u007f]/;
var MAX_HREF = 2048;
function classifyDocHref(docPath, href) {
  if (SCHEME.test(href) || href.startsWith("//")) return { kind: "external" };
  if (href.startsWith("#")) return { kind: "anchor" };
  if (!href || href.length > MAX_HREF || CONTROL2.test(href) || href.includes("\\"))
    return { kind: "invalid" };
  const hash = href.indexOf("#");
  const fragment = hash === -1 ? "" : href.slice(hash);
  const beforeHash = hash === -1 ? href : href.slice(0, hash);
  const q = beforeHash.indexOf("?");
  const pathPart = q === -1 ? beforeHash : beforeHash.slice(0, q);
  if (!pathPart) return { kind: "invalid" };
  const rooted = pathPart.startsWith("/");
  const out = rooted ? [] : docPath.split("/").slice(0, -1);
  let folder = false;
  for (const raw of (rooted ? pathPart.slice(1) : pathPart).split("/")) {
    let seg;
    try {
      seg = decodeURIComponent(raw);
    } catch {
      return { kind: "invalid" };
    }
    if (seg.includes("/") || seg.includes("\\") || CONTROL2.test(seg))
      return { kind: "invalid" };
    folder = seg === "" || seg === "." || seg === "..";
    if (seg === "" || seg === ".") continue;
    if (seg === "..") {
      if (out.length === 0) return { kind: "invalid" };
      out.pop();
      continue;
    }
    out.push(seg);
  }
  if (out.length === 0) return { kind: "invalid" };
  return {
    kind: "relative",
    path: out.join("/"),
    fragment,
    ...folder ? { folder: true } : {}
  };
}
function docLinkCandidates(path2, folder = false) {
  if (folder) return [`${path2}/README.md`, `${path2}/index.md`];
  if (isSyncedMarkdown(path2) || isUnsyncedDocument(path2)) return [path2];
  return [path2, `${path2}.md`, `${path2}/README.md`, `${path2}/index.md`];
}

var CHECKLIST_ITEMS_MAX = 20;
var CHECKLIST_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
var CHECKLIST_KEY = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
var CHECKLIST_VERSION_MAX = 1e6;
var EVENT_NAME = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,63}$/;
var CHECKLIST_DISPLAYS = ["launcher", "help", "both"];
var isChecklistDisplay = (v) => CHECKLIST_DISPLAYS.includes(v);

var AUDIENCE_DEPTH_MAX = 3;
var AUDIENCE_CONDITIONS_MAX = 30;
var TRAIT_NAME = /^[a-z][a-z0-9_]{0,39}$/;
var TRAIT_VALUE_MAX = 64;
var LIST_MAX = 50;
var PATTERNS_MAX = 20;
var ENVIRONMENT_NAME_MAX = 64;
var WITHIN_DAYS_MAX = 3650;
var NEW_VISITOR_MS = 24 * 60 * 60 * 1e3;
var DAY_MS = 24 * 60 * 60 * 1e3;
var FUTURE_SKEW_MS = 5 * 60 * 1e3;
var GROUP_REFS_MAX = 20;
var GROUP_REF_MAX = 40;
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var OPS = [
  "equals",
  "in",
  "not_in",
  "contains",
  "exists",
  "gt",
  "gte",
  "lt",
  "lte",
  "before",
  "after",
  "within_days"
];
var VISITORS = [
  "verified",
  "anonymous",
  "new",
  "returning"
];
var isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var ISO_DATE2 = /^\d{4}-\d{2}-\d{2}$/;
var ISO_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/;
function realDay(day) {
  const ms = Date.parse(`${day}T00:00:00Z`);
  return Number.isFinite(ms) && new Date(ms).toISOString().startsWith(day);
}
function readDate(v) {
  if (typeof v === "number")
    return Number.isFinite(v) && Math.abs(v) < 1e11 ? v * 1e3 : null;
  if (typeof v !== "string") return null;
  if (ISO_DATE2.test(v)) return realDay(v) ? Date.parse(`${v}T00:00:00Z`) : null;
  if (ISO_TIME.test(v) && realDay(v.slice(0, 10))) {
    const ms = Date.parse(v);
    return Number.isFinite(ms) ? ms : null;
  }
  return null;
}
var scalarOk = (v) => typeof v === "string" && v.length > 0 && v.length <= TRAIT_VALUE_MAX || typeof v === "number" && Number.isFinite(v) || typeof v === "boolean";
function parseGroup(k, v, where2, s2) {
  if ((s2.underNot ?? 0) > 0) {
    s2.errors.push(
      `${where2}: a group can't be used under \`not\`. Name the groups it's for instead.`
    );
    return null;
  }
  const list3 = Array.isArray(v) ? v : [v];
  const values = [];
  for (const raw of list3) {
    const t = typeof raw === "string" ? raw.trim().replace(/\s+/g, " ") : "";
    const ok3 = k === "group_id" ? UUID.test(t) : t.length > 0 && t.length <= GROUP_REF_MAX;
    if (!ok3) {
      s2.errors.push(
        k === "group_id" ? `${where2}: \`group_id\` must list group ids.` : `${where2}: \`group\` must name one or more of your groups, as App users \u203A Groups shows them (up to ${GROUP_REF_MAX} characters each).`
      );
      return null;
    }
    if (k === "group" && t.toLowerCase() === "everyone") {
      s2.errors.push(
        `${where2}: Everyone isn't a group. To show it to everyone, leave \`audience\` out or write \`audience: Everyone\`.`
      );
      return null;
    }
    const key = k === "group_id" ? t.toLowerCase() : t;
    if (!values.some((x) => x.toLowerCase() === key.toLowerCase()))
      values.push(key);
  }
  if (values.length === 0 || values.length > GROUP_REFS_MAX) {
    s2.errors.push(
      `${where2}: name 1 to ${GROUP_REFS_MAX} groups in one condition.`
    );
    return null;
  }
  return { type: "group", by: k === "group_id" ? "id" : "name", values };
}
function parseTrait(r, where2, s2) {
  const raw = r.trait;
  const company = typeof raw === "string" && raw.startsWith("company.");
  const name = typeof raw === "string" ? company ? raw.slice(8) : raw : "";
  if (!TRAIT_NAME.test(name)) {
    s2.errors.push(
      `${where2}: the trait name must be lowercase letters, numbers and underscores, starting with a letter (company traits: \`company.<name>\`).`
    );
    return null;
  }
  const signed = r.signed ?? false;
  if (typeof signed !== "boolean") {
    s2.errors.push(`${where2}: \`signed\` must be true or false.`);
    return null;
  }
  const extra = Object.keys(r).filter(
    (k) => k !== "trait" && k !== "signed" && !OPS.includes(k)
  );
  if (extra.length) {
    s2.errors.push(
      `${where2}: \`${extra[0]}\` isn't something a trait condition understands.`
    );
    return null;
  }
  const ops = OPS.filter((op2) => op2 in r);
  const [op] = ops;
  if (ops.length !== 1 || op === void 0) {
    s2.errors.push(
      `${where2}: a trait condition needs exactly one test (${OPS.join(", ")}).`
    );
    return null;
  }
  const v = r[op];
  const base7 = { type: "trait", name, company, signed };
  const bad = (what) => {
    s2.errors.push(`${where2}: \`${op}\` must be ${what}.`);
    return null;
  };
  switch (op) {
    case "equals":
      return scalarOk(v) ? { ...base7, op, value: v } : bad(
        `text, a number, or true or false (text up to ${TRAIT_VALUE_MAX} characters)`
      );
    case "in":
    case "not_in":
      return Array.isArray(v) && v.length > 0 && v.length <= LIST_MAX && v.every(scalarOk) ? { ...base7, op, value: v } : bad(
        `a list of 1 to ${LIST_MAX} values (text up to ${TRAIT_VALUE_MAX} characters, numbers, true or false)`
      );
    case "contains":
      if (typeof v === "string" && v.includes(","))
        return bad(
          "one value, with no comma: it matches one comma-separated item"
        );
      return typeof v === "string" && v.trim() && v.length <= TRAIT_VALUE_MAX ? { ...base7, op, value: v.trim() } : bad(`text up to ${TRAIT_VALUE_MAX} characters`);
    case "exists":
      return typeof v === "boolean" ? { ...base7, op, value: v } : bad("true or false");
    case "gt":
    case "gte":
    case "lt":
    case "lte":
      return typeof v === "number" && Number.isFinite(v) ? { ...base7, op, value: v } : bad("a number");
    case "before":
    case "after": {
      const ms = readDate(v);
      if (ms === null)
        return bad(
          "a date (2026-11-01, read in UTC), a time with its zone (2026-11-01T09:00:00Z), or Unix seconds"
        );
      const wholeDay = op === "after" && typeof v === "string" && ISO_DATE2.test(v);
      return { ...base7, op, value: wholeDay ? ms + DAY_MS - 1 : ms };
    }
    case "within_days":
      return typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= WITHIN_DAYS_MAX ? { ...base7, op, value: v } : bad(`a whole number of days from 1 to ${WITHIN_DAYS_MAX}`);
  }
}
function parseNode(raw, where2, depth, s2) {
  if (Array.isArray(raw)) return parseNode({ all: raw }, where2, depth, s2);
  if (!isObject(raw)) {
    s2.errors.push(`${where2}: each condition must be a set of fields.`);
    return null;
  }
  const keys = Object.keys(raw);
  const combinators = keys.filter(
    (k2) => k2 === "all" || k2 === "any" || k2 === "not"
  );
  if (combinators.length > 0) {
    if (keys.length > 1) {
      s2.errors.push(
        `${where2}: use only one of all, any or not in one condition (found ${keys.join(", ")}).`
      );
      return null;
    }
    if (depth >= AUDIENCE_DEPTH_MAX) {
      s2.errors.push(
        `${where2}: all, any and not can be nested at most ${AUDIENCE_DEPTH_MAX} levels deep.`
      );
      return null;
    }
    const k2 = combinators[0];
    const v2 = raw[k2];
    if (k2 === "not") {
      s2.underNot = (s2.underNot ?? 0) + 1;
      const of2 = parseNode(v2, `${where2}.not`, depth + 1, s2);
      s2.underNot -= 1;
      return of2 ? { type: "not", of: of2 } : null;
    }
    if (!Array.isArray(v2) || v2.length === 0) {
      s2.errors.push(`${where2}.${k2}: needs a list of at least one condition.`);
      return null;
    }
    const of = v2.map(
      (c, i) => parseNode(c, `${where2}.${k2}[${i + 1}]`, depth + 1, s2)
    );
    return of.every(Boolean) ? { type: k2, of } : null;
  }
  s2.conditions++;
  if ("trait" in raw) return parseTrait(raw, where2, s2);
  const [k] = keys;
  if (keys.length !== 1 || k === void 0) {
    s2.errors.push(
      `${where2}: a condition needs one of all, any, not, group, trait, environment, visitor, date or page.`
    );
    return null;
  }
  const v = raw[k];
  switch (k) {
    case "group":
    case "group_id":
      return parseGroup(k, v, where2, s2);
    case "environment": {
      const names = Array.isArray(v) ? v : [v];
      if (names.length === 0 || names.length > LIST_MAX || !names.every(
        (n) => typeof n === "string" && n.trim() && n.length <= ENVIRONMENT_NAME_MAX
      )) {
        s2.errors.push(
          `${where2}: \`environment\` must name one or more environments, as Settings \u203A Embed shows them.`
        );
        return null;
      }
      return {
        type: "environment",
        names: names.map((n) => n.trim())
      };
    }
    case "visitor":
      if (typeof v === "string" && VISITORS.includes(v))
        return { type: "visitor", is: v };
      s2.errors.push(
        `${where2}: \`visitor\` must be verified, anonymous, new or returning.`
      );
      return null;
    case "date": {
      if (!isObject(v) || Object.keys(v).some((x) => x !== "from" && x !== "until") || v.from === void 0 && v.until === void 0) {
        s2.errors.push(
          `${where2}: \`date\` needs a from or until date (or both).`
        );
        return null;
      }
      const from = v.from === void 0 ? null : readDate(v.from);
      let until = v.until === void 0 ? null : readDate(v.until);
      if (v.from !== void 0 && from === null || v.until !== void 0 && until === null) {
        s2.errors.push(
          `${where2}: \`date\` takes a date (2026-11-01, read in UTC) or a time with its zone (2026-11-01T09:00:00Z).`
        );
        return null;
      }
      if (until !== null && typeof v.until === "string" && ISO_DATE2.test(v.until))
        until += DAY_MS - 1;
      if (from !== null && until !== null && until < from) {
        s2.errors.push(`${where2}: \`date\`'s from must be before its until.`);
        return null;
      }
      return { type: "date", from, until };
    }
    case "page": {
      const patterns = Array.isArray(v) ? v : [v];
      if (patterns.length === 0 || patterns.length > PATTERNS_MAX || !patterns.every((p) => typeof p === "string")) {
        s2.errors.push(
          `${where2}: \`page\` must be a path pattern or a list of up to ${PATTERNS_MAX}.`
        );
        return null;
      }
      const read2 = patterns.map((p) => bracketParams(p));
      const bad = read2.findIndex((r) => !r || !isPathPattern(r.pattern));
      const wrong = bad >= 0 ? patterns[bad] : void 0;
      if (wrong !== void 0) {
        s2.errors.push(
          wrong.startsWith("/") ? `${where2}: \`${wrong.slice(0, 80)}\` isn't a page pattern. Use literal parts, [name] for one part, and * only at the end (/suppliers/*).` : `${where2}: a page pattern must start with / (for example /suppliers/*).`
        );
        return null;
      }
      const kept = read2.filter((r) => r !== null);
      const normalised2 = kept.map((r) => r.pattern);
      const renamed = kept.find((r) => r.changed);
      if (renamed)
        s2.warnings.push(
          `${where2}: \`page\` uses \`:name\`. Write \`[name]\` instead, like \`${renamed.pattern.slice(0, 80)}\`. It's read that way for now.`
        );
      return { type: "page", patterns: normalised2 };
    }
    default:
      s2.errors.push(
        `${where2}: a condition needs one of all, any, not, group, trait, environment, visitor, date or page (not \`${k}\`).`
      );
      return null;
  }
}
function parseAudience(raw) {
  if (typeof raw === "string" || Array.isArray(raw) && raw.length > 0 && raw.every((x) => typeof x === "string"))
    raw = { group: raw };
  if (!isObject(raw) && !Array.isArray(raw))
    return {
      ok: false,
      errors: [
        "`audience` must name your groups (for example `audience: [Suppliers]`), or be a condition or a list of conditions (for example `all: [...]`)."
      ]
    };
  const s2 = { errors: [], warnings: [], conditions: 0 };
  const rule = parseNode(raw, "audience", 0, s2);
  if (s2.conditions > AUDIENCE_CONDITIONS_MAX)
    s2.errors.push(
      `\`audience\` has ${s2.conditions} conditions. It can have at most ${AUDIENCE_CONDITIONS_MAX}.`
    );
  if (!rule || s2.errors.length)
    return { ok: false, errors: s2.errors.slice(0, 10) };
  return s2.warnings.length ? { ok: true, rule, warnings: s2.warnings.slice(0, 10) } : { ok: true, rule };
}
function parseTraitRule(raw, where2) {
  const s2 = { errors: [], warnings: [], conditions: 0 };
  const rule = isObject(raw) ? parseTrait(raw, where2, s2) : null;
  if (!rule || rule.type !== "trait" || s2.errors.length)
    return {
      ok: false,
      errors: s2.errors.length ? s2.errors.slice(0, 10) : [`${where2}: it must be a trait condition.`]
    };
  return { ok: true, rule };
}

var CLICK_SELECTOR_MAX = 200;
var CLICK_PARTS_MAX = 4;
var CLICK_SIMPLES_MAX = 6;
var CLICK_STEP_MAX = 5;
var CLICK_WATCH_MAX = 40;
var TAG = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*/;
var ID = /^#[A-Za-z][A-Za-z0-9_-]{0,63}/;
var CLASS = /^\.-?[A-Za-z_][A-Za-z0-9_-]{0,63}/;
var ATTR = /^\[(data-[a-z0-9]+(?:[_-][a-z0-9]+)*)=(?:"([A-Za-z0-9 _.:/@+-]{1,100})"|'([A-Za-z0-9 _.:/@+-]{1,100})'|([A-Za-z0-9_-]{1,100}))\]/;
var ATTR_NAME_MAX = 48;
function attrAt(rest) {
  const [text6, name, double, single, bare] = ATTR.exec(rest) ?? [];
  const value = double ?? single ?? bare;
  return text6 === void 0 || name === void 0 || value === void 0 ? null : { text: text6, name, value };
}
function read(raw) {
  if (typeof raw !== "string" || raw.length === 0)
    return { ok: false, why: "it must be text" };
  if (raw.length > CLICK_SELECTOR_MAX)
    return {
      ok: false,
      why: `it's longer than ${CLICK_SELECTOR_MAX} characters`
    };
  const parts = [];
  const joins = [];
  let rest = raw;
  for (; ; ) {
    const part = { classes: [], attrs: [] };
    let simples = 0;
    const tag = TAG.exec(rest);
    if (tag) {
      part.tag = tag[0];
      rest = rest.slice(tag[0].length);
      simples++;
    }
    for (; ; ) {
      const id = ID.exec(rest);
      const cls = id ? null : CLASS.exec(rest);
      const attr = id || cls ? null : attrAt(rest);
      if (id) {
        if (part.id !== void 0)
          return { ok: false, why: "one part names two ids" };
        part.id = id[0].slice(1);
        rest = rest.slice(id[0].length);
      } else if (cls) {
        part.classes.push(cls[0].slice(1));
        rest = rest.slice(cls[0].length);
      } else if (attr) {
        if (attr.name.length > ATTR_NAME_MAX)
          return { ok: false, why: "an attribute name is too long" };
        part.attrs.push([attr.name, attr.value]);
        rest = rest.slice(attr.text.length);
      } else break;
      if (++simples > CLICK_SIMPLES_MAX)
        return {
          ok: false,
          why: `one part has more than ${CLICK_SIMPLES_MAX} tests`
        };
    }
    if (simples === 0) return { ok: false, why: refusal(rest) };
    parts.push(part);
    if (rest.length === 0) break;
    const join2 = /^(?: > |> | >|>| )/.exec(rest);
    if (!join2) return { ok: false, why: refusal(rest) };
    joins.push(join2[0].includes(">") ? ">" : " ");
    rest = rest.slice(join2[0].length);
    if (parts.length >= CLICK_PARTS_MAX)
      return {
        ok: false,
        why: `it has more than ${CLICK_PARTS_MAX} parts`
      };
    if (rest.length === 0) return { ok: false, why: "it ends with a join" };
  }
  return { ok: true, selector: { text: raw, parts, joins } };
}
function refusal(rest) {
  if (rest.length === 0) return "it's empty";
  if (/^::?/.test(rest))
    return "it uses a pseudo-class or pseudo-element (like `:has` or `:nth-child`)";
  if (rest.startsWith("["))
    return /^\[data-[a-z0-9_-]+=/.test(rest) ? 'an attribute value must be letters, numbers, spaces or _ . : / @ + -, matched exactly, like `[data-ilumd="invite"]`' : 'only `data-*` attributes matched exactly are allowed, like `[data-ilumd="invite"]`';
  if (/^[*,+~]/.test(rest))
    return "it uses `*`, `,`, `+` or `~`: list several selectors instead";
  if (/^\s/.test(rest))
    return "parts are joined by one space or `>`, nothing else";
  if (rest.startsWith("\\")) return "it uses an escape";
  if (/^[A-Z]/.test(rest)) return "tag names are lower case";
  return `it has something ilumd can't watch: \`${rest.slice(0, 20).replace(/[\u0000-\u001f\u007f`]/g, " ")}\``;
}
function parseClickSelector(raw) {
  const r = read(raw);
  return r.ok ? r.selector : null;
}
function clickSelectorProblem(raw) {
  const r = read(raw);
  return r.ok ? null : r.why;
}
function isMarkedSelector(selector) {
  return selector.parts.some((p) => p.attrs.length > 0);
}
function readClickRule(raw) {
  const list3 = Array.isArray(raw) ? raw : [raw];
  if (list3.length === 0) return { ok: false, why: "the list is empty" };
  if (list3.length > CLICK_STEP_MAX)
    return {
      ok: false,
      why: `a step can list at most ${CLICK_STEP_MAX} selectors`
    };
  const selectors = [];
  for (const s2 of list3) {
    const why = clickSelectorProblem(s2);
    if (why) {
      const shown = typeof s2 === "string" ? `\`${s2.slice(0, 60).replace(/[\u0000-\u001f\u007f`]/g, " ")}\`` : "a selector";
      return { ok: false, why: `${shown}: ${why}` };
    }
    if (!selectors.includes(s2)) selectors.push(s2);
  }
  return { ok: true, selectors };
}

var isMapping3 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var ilumdBlock = (fm) => isMapping3(fm.ilumd) ? fm.ilumd : {};
function checklistFields(fm) {
  const ilumd2 = ilumdBlock(fm);
  const next = isMapping3(ilumd2.checklist) ? ilumd2.checklist : null;
  const out = { ...fm };
  if (next) {
    const { id, ...settings } = next;
    if (id !== void 0) out.id = id;
    out.checklist = isMapping3(fm.checklist) ? { ...fm.checklist, ...settings } : settings;
  }
  if (ilumd2.show_to !== void 0) out.audience = ilumd2.show_to;
  if (ilumd2.delivery !== void 0) out.delivery = ilumd2.delivery;
  return out;
}
function helpFields(fm) {
  const help = isMapping3(ilumdBlock(fm).help) ? ilumdBlock(fm).help : {};
  const out = { ...fm };
  if (help.routes !== void 0) out.routes = help.routes;
  if (help.roles !== void 0) out.roles = help.roles;
  return out;
}
function releaseFields(fm) {
  const out = {};
  const asText = (v) => typeof v === "string" ? v.trim() : typeof v === "number" || typeof v === "boolean" ? String(v) : null;
  const release2 = isMapping3(ilumdBlock(fm).release) ? ilumdBlock(fm).release : {};
  const description = asText(fm.description);
  if (description) out.summary = description;
  const changes = Array.isArray(release2.changes) ? release2.changes : release2.changes !== void 0 ? [release2.changes] : [];
  const first = changes.map(asText).find((v) => !!v);
  if (first) out.type = first;
  const highlight = asText(release2.highlight);
  if (highlight) out.highlight = highlight;
  const image2 = asText(release2.image);
  if (image2) out.image = image2;
  return out;
}

var ID2 = CHECKLIST_ID;
var KEY2 = CHECKLIST_KEY;
var TITLE_MAX2 = 160;
var VERSION_MAX = CHECKLIST_VERSION_MAX;
var HIDE_AFTER_DAYS_MAX = 365;
var DEFAULT_HIDE_AFTER_DAYS = 3;
var TRAIT_FIELDS = new Set([
  "trait",
  "signed",
  "equals",
  "in",
  "not_in",
  "contains",
  "exists",
  "gt",
  "gte",
  "lt",
  "lte",
  "before",
  "after",
  "within_days"
]);
function itemRules(def, n, linked, errors, warnings) {
  const rules = {};
  const at = `Item ${n} (\`${String(def.key)}\`)`;
  const when = def.complete_when;
  if (when !== void 0) {
    if (!isObject2(when)) {
      errors.push(
        `${at}: \`complete_when\` must be a set of fields, like \`{ visit: "/suppliers" }\`.`
      );
    } else if (Object.keys(when).length === 0) {
      errors.push(`${at}: \`complete_when\` is empty.`);
    } else if ("trait" in when) {
      const [other] = Object.keys(when).filter((k) => !TRAIT_FIELDS.has(k));
      if (other !== void 0)
        errors.push(
          `${at}: \`complete_when.trait\` decides the step on its own, so it can't be combined with \`${clean(other).slice(0, 40)}\`.`
        );
      else {
        const parsed = parseTraitRule(when, `${at}: \`complete_when\``);
        if (parsed.ok) rules.trait = parsed.rule;
        else errors.push(...parsed.errors);
      }
    } else {
      for (const name of Object.keys(when)) {
        if (name === "event") {
          if (typeof when.event === "string" && EVENT_NAME.test(when.event))
            rules.event = when.event;
          else
            errors.push(
              `${at}: \`complete_when.event\` must be an event name: letters, numbers, \`_\`, \`-\`, \`.\` or \`:\`, up to 64 characters, like \`campaign_sent\`.`
            );
        } else if (TRAIT_FIELDS.has(name)) {
          errors.push(
            `${at}: \`complete_when.${name}\` needs a \`trait\` to test, like \`{ trait: onboarding_status, equals: COMPLETE }\`.`
          );
        } else if (name === "visit") {
          const read2 = typeof when.visit === "string" ? bracketParams(when.visit) : null;
          if (read2 && isPathPattern(read2.pattern)) {
            rules.visit = read2.pattern;
            if (read2.changed)
              warnings.push(
                `${at}: \`complete_when.visit\` uses \`:name\`. Write \`[name]\` instead, like \`${read2.pattern.slice(0, 80)}\`. It's read that way for now.`
              );
          } else
            errors.push(
              `${at}: \`complete_when.visit\` must be a page in your app, like \`/suppliers\`, \`/suppliers/[id]\` or \`/suppliers/*\`.`
            );
        } else if (name === "opened") {
          if (when.opened !== true)
            errors.push(
              `${at}: \`complete_when.opened\` can only be \`true\`.`
            );
          else if (!linked)
            errors.push(
              `${at}: \`complete_when.opened\` needs the step to link a doc.`
            );
          else rules.opened = true;
        } else if (name === "click") {
          const read2 = readClickRule(when.click);
          if (!read2.ok)
            errors.push(
              `${at}: \`complete_when.click\` ${read2.why}. Use ids, classes, tags or \`[data-ilumd="\u2026"]\`, quoted in YAML, like \`{ click: '[data-ilumd="invite"]' }\`.`
            );
          else {
            rules.click = read2.selectors;
            const loose = read2.selectors.filter((s2) => {
              const parsed = parseClickSelector(s2);
              return parsed === null || !isMarkedSelector(parsed);
            });
            if (loose.length)
              warnings.push(
                `${at}: \`${loose[0]}\` leans on your app's markup, so it can stop matching when the page changes. Add \`data-ilumd="${String(def.key)}"\` to the element and use \`[data-ilumd="${String(def.key)}"]\`.`
              );
          }
        } else {
          errors.push(
            `${at}: \`complete_when\` has a rule ilumd doesn't know: \`${clean(name).slice(0, 40)}\`.`
          );
        }
      }
    }
  }
  if (def.scope !== void 0 && def.scope !== "user") {
    if (def.scope !== "company")
      errors.push(
        `${at}: \`scope\` can be \`company\` (done once for everyone in the same company) or \`user\` (the default).`
      );
    else if (rules.trait)
      errors.push(
        `${at}: a step with \`complete_when.trait\` follows each person's own data, so it can't have \`scope: company\`.`
      );
    else rules.scope = "company";
  }
  if (def.optional === true) rules.optional = true;
  else if (def.optional !== void 0 && def.optional !== false)
    errors.push(
      `${at}: \`optional\` must be true (the checklist is finished without this step) or false (the default).`
    );
  if (def.go !== void 0) {
    const go = goPath(def.go);
    if (go) rules.go = go;
    else
      errors.push(
        `${at}: \`go\` must be a page in your app starting with \`/\`, like \`/settings/team\`. It can't be a pattern or another site.`
      );
  }
  return rules;
}
var isObject2 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var SAYS_CHECKLIST = /doc_type["']?\s*[:=]\s*["']?checklist\b/;
var DOC_PATH_MAX = 512;
var RECORD_MAX_CHARS = 32e3;
var clean = (v) => v.replace(/[\u0000-\u001f\u007f]/g, " ");
var CHECKLIST_FIELDS = new Set([
  "version",
  "order",
  "dismissible",
  "hide_after_days",
  "badge",
  "when_stale",
  "display",
  "items"
]);
var ITEM_FIELDS = new Set([
  "key",
  "doc",
  "complete_when",
  "scope",
  "optional",
  "go"
]);
var WHO_SEES_IT = new Set([
  "audience",
  "show_to",
  "user_types",
  "roles",
  "delivery"
]);
var COMPLETION_RULES = new Set([
  "visit",
  "opened",
  "event",
  "trait",
  "click"
]);
function misplacedFields(fields2, at, errors, warnings) {
  const known2 = at === null ? CHECKLIST_FIELDS : ITEM_FIELDS;
  const where2 = at ?? "The `checklist` block";
  const unknown = [];
  for (const name of Object.keys(fields2)) {
    if (known2.has(name)) continue;
    const shown = `\`${clean(name).slice(0, 40)}\``;
    if (WHO_SEES_IT.has(name))
      errors.push(
        name === "delivery" ? `${where2} has ${shown}, which isn't read there. It goes in \`ilumd.delivery\`, beside \`ilumd.checklist\`. The checklist isn't shown until it's moved.` : `${where2} has ${shown}, which isn't read there. Who sees a checklist goes in \`ilumd.show_to\`, beside \`ilumd.checklist\` (\`audience\` at the top in older docs), and applies to the whole checklist. It isn't shown until that's fixed, so it can't reach people it wasn't meant for.`
      );
    else if (at === null && name === "id")
      warnings.push(
        "`checklist.id` isn't read. The id goes in `ilumd.checklist.id` (`id` at the top in older docs)."
      );
    else if (at !== null && COMPLETION_RULES.has(name))
      warnings.push(
        `${at}: ${shown} isn't read there. It goes under \`complete_when\`, like \`complete_when: { ${clean(name).slice(0, 40)}: \u2026 }\`.`
      );
    else unknown.push(shown);
  }
  if (unknown.length)
    warnings.push(
      `${where2} has ${unknown.length === 1 ? "a field" : "fields"} ilumd doesn't read: ${unknown.slice(0, 5).join(", ")}${unknown.length > 5 ? ` and ${unknown.length - 5} more` : ""}.`
    );
}
function plainText2(node2) {
  if ("value" in node2 && typeof node2.value === "string") return node2.value;
  if ("children" in node2)
    return node2.children.map(plainText2).join("");
  return "";
}
function firstLink(node2, path2) {
  if (node2.type === "list") return null;
  if (node2.type === "link") {
    const link2 = classifyDocHref(path2, node2.url);
    if (link2.kind === "relative") return link2.path;
  }
  if ("children" in node2) {
    for (const child of node2.children) {
      const found = firstLink(child, path2);
      if (found) return found;
    }
  }
  return null;
}
function itemTitle(item) {
  const para = item.children.find(
    (c) => c.type === "paragraph"
  );
  if (!para) return "";
  const lead = para.children[0];
  const text6 = lead?.type === "strong" ? plainText2(lead) : plainText2(para);
  const flat = clean(text6).replace(/\s+/g, " ").trim();
  const title = lead?.type === "strong" ? flat.replace(/[.:]$/, "") : flat;
  return title.length > TITLE_MAX2 ? `${title.slice(0, TITLE_MAX2 - 1).trimEnd()}\u2026` : title;
}
function readBody(body, path2) {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(body);
  let heading2 = "";
  let list3 = null;
  let more = false;
  for (const node2 of tree.children) {
    if (!heading2 && node2.type === "heading" && node2.depth === 1)
      heading2 = clean(plainText2(node2)).trim();
    if (node2.type === "list" && node2.ordered) {
      if (list3) more = true;
      else list3 = node2;
    }
  }
  return {
    heading: heading2,
    more,
    items: list3 ? list3.children.map((item) => ({
      title: itemTitle(item),
      doc: firstLink(item, path2)
    })) : null
  };
}
var PROBLEM_SENTENCE = {
  toml: "Its front matter is TOML (+++). Checklists need YAML front matter (---).",
  "too-large": "Its front matter is over 16 KB.",
  alias: "Its front matter uses YAML aliases (& and *), which checklists don't allow.",
  tag: "Its front matter uses a YAML tag (!!), which checklists don't allow.",
  "duplicate-key": "Its front matter names the same field twice.",
  "not-mapping": "Its front matter isn't valid YAML.",
  invalid: "Its front matter isn't valid YAML."
};
function record(partial) {
  return {
    kind: "checklist",
    id: null,
    checklist: null,
    errors: [],
    withheld: [],
    warnings: [],
    ...partial
  };
}
var fileTitle = (path2) => markdownBaseName(path2);
function meansEveryone(v) {
  const list3 = Array.isArray(v) ? v : [v];
  return list3.length > 0 && list3.every(
    (x) => typeof x === "string" && x.trim().toLowerCase() === "everyone"
  );
}
function meansAll(v) {
  if (v === void 0 || v === null) return true;
  if (typeof v === "string") return v.trim().toLowerCase() === "all";
  return Array.isArray(v) && (v.length === 0 || v.some((x) => typeof x === "string" && x.trim().toLowerCase() === "all"));
}
var TARGET_VALUES_MAX = 20;
var TARGET_VALUE_MAX = 64;
function targetList(v, field) {
  if (meansAll(v)) return { list: null };
  const raw = Array.isArray(v) ? v : [v];
  if (raw.length > TARGET_VALUES_MAX || !raw.every(
    (x) => typeof x === "string" && x.trim() && x.trim().length <= TARGET_VALUE_MAX || typeof x === "number" && Number.isFinite(x)
  ))
    return {
      error: `\`${field}\` must be a list of up to ${TARGET_VALUES_MAX} names (each up to ${TARGET_VALUE_MAX} characters), or \`all\`.`
    };
  return { list: [...new Set(raw.map((x) => String(x).trim()))] };
}
var AUDIENCE_FOR_OLDER_READERS = "It has an audience rule (audience). Targeted checklists aren't available yet.";
var USER_TYPES_FOR_OLDER_READERS = "It's for some user types only (user_types). Checklists for one type of user aren't available yet.";
var ROLES_FOR_OLDER_READERS = "It's for some roles only (roles). Checklists for one role aren't available yet.";
function withheldReasons(fm) {
  const out = [];
  if (!meansAll(fm.user_types)) out.push(USER_TYPES_FOR_OLDER_READERS);
  if (!meansAll(fm.roles)) out.push(ROLES_FOR_OLDER_READERS);
  if (fm.delivery !== void 0) {
    const list3 = Array.isArray(fm.delivery) ? fm.delivery : [fm.delivery];
    if (!list3.some((d) => typeof d === "string" && d.trim() === "ilumd"))
      out.push(
        "Its delivery list doesn't include ilumd. Add `ilumd` to delivery to show it in the widget."
      );
  }
  return out;
}
function parseGuidance(raw, path2) {
  try {
    return parse2(raw, path2);
  } catch {
    return null;
  }
}
function parse2(raw, path2) {
  const read2 = readFrontmatter(raw);
  const { frontmatter, text: text6, problem, body } = read2;
  const fm = read2.data === null ? null : checklistFields(read2.data);
  if (frontmatter === null || text6 === null) return null;
  const fallback = fileTitle(path2);
  if (problem !== null || fm === null) {
    const says = problem === "toml" ? SAYS_CHECKLIST.test(frontmatter.replace(/^\uFEFF/, "")) : SAYS_CHECKLIST.test(text6);
    return says ? record({
      title: fallback,
      errors: [PROBLEM_SENTENCE[problem ?? "invalid"]]
    }) : null;
  }
  if (fm.doc_type !== "checklist") return null;
  const errors = [];
  const warnings = [];
  const id = typeof fm.id === "string" && ID2.test(fm.id) ? fm.id : null;
  if (fm.id === void 0)
    errors.push(
      "It has no id. Add an `id` to its front matter (for example `id: GS-01`): progress is kept against it."
    );
  else if (typeof fm.id !== "string")
    errors.push(
      'Its id must be text, for example `id: GS-01`. Put a number in quotes (`id: "7"`).'
    );
  else if (!id)
    errors.push(
      "Its id must be up to 64 letters, numbers, dots, dashes or underscores."
    );
  const { items: bodyItems, heading: heading2, more } = readBody(body, path2);
  const title = typeof fm.title === "string" && clean(fm.title).trim() ? clean(fm.title).trim().slice(0, TITLE_MAX2) : heading2.slice(0, TITLE_MAX2) || fallback;
  if (more)
    warnings.push(
      "It has more than one numbered list. Only the first is its steps."
    );
  const block = fm.checklist;
  if (block !== void 0 && !isObject2(block))
    errors.push("Its `checklist` field must be a set of fields, not a list.");
  const settings = isObject2(block) ? block : {};
  misplacedFields(settings, null, errors, warnings);
  const version = settings.version ?? 1;
  if (typeof version !== "number" || !Number.isInteger(version) || version < 1 || version > VERSION_MAX)
    errors.push("`checklist.version` must be a whole number, 1 or more.");
  const order2 = settings.order ?? "suggested";
  if (order2 !== "suggested" && order2 !== "strict")
    errors.push("`checklist.order` must be `suggested` or `strict`.");
  const dismissible = settings.dismissible ?? true;
  if (typeof dismissible !== "boolean")
    errors.push("`checklist.dismissible` must be true or false.");
  const hideAfterDays = settings.hide_after_days ?? DEFAULT_HIDE_AFTER_DAYS;
  if (typeof hideAfterDays !== "number" || !Number.isInteger(hideAfterDays) || hideAfterDays < 0 || hideAfterDays > HIDE_AFTER_DAYS_MAX)
    errors.push(
      `\`checklist.hide_after_days\` must be a whole number from 0 to ${HIDE_AFTER_DAYS_MAX}.`
    );
  const badge = settings.badge === void 0 ? true : settings.badge;
  if (typeof badge !== "boolean")
    errors.push("`checklist.badge` must be true or false.");
  const whenStale = settings.when_stale ?? "show";
  if (whenStale !== "show" && whenStale !== "pause")
    errors.push(
      "`checklist.when_stale` must be `show` (stale steps still show) or `pause` (they're hidden while stale)."
    );
  const display = settings.display;
  if (display !== void 0 && !isChecklistDisplay(display))
    errors.push(
      "`checklist.display` must be `launcher` (its own button on the page), `help` (the Help tab) or `both`."
    );
  let items = [];
  if (!bodyItems || bodyItems.length === 0) {
    errors.push(
      "It has no numbered list. Its steps are the first numbered list in the doc."
    );
  } else if (bodyItems.length > CHECKLIST_ITEMS_MAX) {
    errors.push(
      `It has ${bodyItems.length} steps. A checklist can have at most ${CHECKLIST_ITEMS_MAX}.`
    );
  } else {
    bodyItems.forEach((it, i) => {
      if (!it.title) errors.push(`Step ${i + 1} has no text.`);
      if (it.doc && it.doc.length > DOC_PATH_MAX)
        errors.push(`Step ${i + 1} links to a path that is too long.`);
    });
    const defs = settings.items;
    if (defs === void 0) {
      items = bodyItems.map((it, i) => ({
        key: `item-${i + 1}`,
        title: it.title,
        doc: it.doc
      }));
      warnings.push(
        "It has no `checklist.items`, so its steps are keyed by position. Reordering them resets everyone's progress."
      );
    } else if (!Array.isArray(defs)) {
      errors.push("`checklist.items` must be a list.");
    } else if (defs.length !== bodyItems.length) {
      errors.push(
        `The doc has ${bodyItems.length} items in its numbered list but \`checklist.items\` has ${defs.length}. They're matched in order, so they must be the same.`
      );
    } else {
      const seen = new Set();
      defs.forEach((def, i) => {
        const n = i + 1;
        if (!isObject2(def) || typeof def.key !== "string" || !KEY2.test(def.key)) {
          errors.push(
            `Item ${n} in \`checklist.items\` needs a \`key\`: up to 64 letters, numbers, dashes or underscores.`
          );
          return;
        }
        if (seen.has(def.key))
          errors.push(
            `The key \`${def.key}\` is used twice in \`checklist.items\`.`
          );
        seen.add(def.key);
        const item = bodyItems[i];
        if (!item) throw new Error(`No numbered item ${n} for its definition`);
        const linked = item.doc;
        if (def.doc !== void 0) {
          const named = typeof def.doc === "string" ? classifyDocHref(path2, def.doc) : { kind: "invalid" };
          const namedPath = named.kind === "relative" ? named.path : null;
          if (!namedPath || namedPath !== linked)
            errors.push(
              `Item ${n} (\`${def.key}\`): its doc doesn't match the first link in step ${n} of the list. Did the list change order?`
            );
        }
        misplacedFields(def, `Item ${n} (\`${def.key}\`)`, errors, warnings);
        const found = itemRules(def, n, linked, errors, warnings);
        items.push({
          key: def.key,
          title: item.title,
          doc: linked,
          ...found
        });
      });
      const selectors = new Set(items.flatMap((it) => it.click ?? []));
      if (selectors.size > CLICK_WATCH_MAX)
        errors.push(
          `Its steps list ${selectors.size} click selectors. A checklist can't have more than ${CLICK_WATCH_MAX} selectors.`
        );
      const company = items.filter((it) => it.scope === "company");
      if (company.length)
        warnings.push(
          `${company.length === 1 ? "1 company step" : `${company.length} company steps`} (${company.map((it) => `\`${it.key}\``).join(", ")}): done once for everyone your identity token signs with the same company.id. Company steps act per person until your identity token includes company.id (with the environment's address as origin).`
        );
    }
  }
  let audience = null;
  const everyone = meansEveryone(fm.audience);
  if (fm.audience !== void 0 && !everyone) {
    const parsed = parseAudience(fm.audience);
    if (parsed.ok) {
      audience = parsed.rule;
      warnings.push(...parsed.warnings ?? []);
    } else errors.push(...parsed.errors);
  }
  const userTypes = targetList(fm.user_types, "user_types");
  const roles = targetList(fm.roles, "roles");
  for (const t of [userTypes, roles]) if ("error" in t) errors.push(t.error);
  const out = record({
    id,
    title,
    errors,
    warnings,
    withheld: [
      ...withheldReasons(fm),
      ...audience ? [AUDIENCE_FOR_OLDER_READERS] : []
    ],
    checklist: errors.length === 0 && id ? {
      id,
      title,
      version,
      order: order2,
      dismissible,
      hideAfterDays,
      ...badge === false ? { badge: false } : {},
      ...whenStale === "pause" ? { whenStale: "pause" } : {},
      ...isChecklistDisplay(display) ? { display } : {},
      items,
      ...audience ? { audience } : {},
      ...everyone ? { everyone: true } : {},
      ..."list" in userTypes && userTypes.list ? { userTypes: userTypes.list } : {},
      ..."list" in roles && roles.list ? { roles: roles.list } : {}
    } : null
  });
  return JSON.stringify(out).length > RECORD_MAX_CHARS ? record({ title, errors: ["It is too large to show as a checklist."] }) : out;
}

var HELP_RECENT_DAYS = 30;
var WINDOW_MS = HELP_RECENT_DAYS * 864e5;

var ROUTES_MAX = 20;
var ROLES_MAX = 20;
var ROLE_MAX_CHARS = 64;
var SAYS_ROUTES = /(^|\n)[ \t]*["']?routes["']?[ \t]*:/;
function normaliseRoute(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/")) return null;
  const read2 = bracketParams(trimmed);
  if (!read2) return null;
  const pattern = read2.pattern;
  return isPathPattern(pattern) ? pattern : null;
}
function asList(v) {
  if (v === void 0 || v === null) return [];
  return Array.isArray(v) ? v : [v];
}
var isRecord2 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function parseHelpMeta(raw) {
  const read2 = readFrontmatter(raw);
  const { text: text6, problem } = read2;
  const fm = read2.data === null ? null : helpFields(read2.data);
  if (text6 === null || problem === "toml" || problem === "too-large")
    return null;
  const unread = SAYS_ROUTES.test(text6) ? { routes: [], roles: [], invalidRoutes: 1 } : null;
  if (problem !== null || !isRecord2(fm)) return unread;
  const routes = [];
  let invalidRoutes = 0;
  const over = new Set();
  for (const r of asList(fm.routes)) {
    const pattern = normaliseRoute(r);
    if (!pattern) invalidRoutes++;
    else if (routes.includes(pattern)) continue;
    else if (routes.length < ROUTES_MAX) routes.push(pattern);
    else over.add(pattern);
  }
  invalidRoutes += over.size;
  const roles = [];
  const roleValues = fm.roles === "all" ? [] : asList(fm.roles);
  for (const r of roleValues) {
    if (typeof r !== "string" && !(typeof r === "number" && Number.isFinite(r)))
      continue;
    const name = String(r).trim();
    if (!name || name.length > ROLE_MAX_CHARS || roles.includes(name)) continue;
    if (roles.length < ROLES_MAX) roles.push(name);
  }
  if (routes.length === 0 && roles.length === 0 && invalidRoutes === 0)
    return null;
  return { routes, roles, invalidRoutes };
}

var RELEASE_TYPES = [
  "Added",
  "Fixed",
  "Improved",
  "Changed",
  "Deprecated",
  "Removed",
  "Security"
];
var SHOW_TO_GROUPS_MAX = 20;
var SHOW_TO_NAME_MAX = 40;
var NAME_CONTROL = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g;
var NAME_LONE_SURROGATE = /[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g;
function readShowTo(v) {
  if (v === void 0) return null;
  if (v === null) return [];
  const names = [];
  for (const x of Array.isArray(v) ? v : [v]) {
    if (typeof x !== "string") return [];
    const name = x.replace(NAME_CONTROL, " ").replace(NAME_LONE_SURROGATE, " ").replace(/\s+/g, " ").trim();
    if (!name || Array.from(name).length > SHOW_TO_NAME_MAX) return [];
    if (!names.some((n) => n.toLowerCase() === name.toLowerCase()))
      names.push(name);
  }
  if (names.some((n) => n.toLowerCase() === "everyone"))
    return names.length === 1 ? null : [];
  return names.length === 0 || names.length > SHOW_TO_GROUPS_MAX ? [] : names;
}
function flatLines(text6) {
  const data = {};
  for (const line of text6.split(/\r?\n/)) {
    const [, key, value] = /^([A-Za-z][\w-]*)\s*:\s*(.*?)\s*$/.exec(line) ?? [];
    if (key === void 0 || value === void 0) continue;
    data[key.toLowerCase()] = value.replace(/^(["'])(.*)\1$/, "$2");
  }
  return data;
}
function frontMatter(raw) {
  const { text: text6, data, problem, body } = readFrontmatter(raw);
  if (text6 === null || problem === "toml" || problem === "too-large")
    return { data: {}, body };
  const lines = flatLines(text6);
  if (data === null) return { data: lines, body };
  const out = {};
  for (const [key, value] of Object.entries(data)) {
    const k = key.toLowerCase();
    if (typeof value === "string") out[k] = value.trim();
    else if (typeof value === "number" || typeof value === "boolean")
      out[k] = lines[k] ?? String(value);
  }
  Object.assign(out, releaseFields(data));
  return { data: out, body };
}

var ilumd = {
  fixable: false,
  dimension: "guidance",
  context: "repo",
  scope: "doc"
};
var checklistOf = (doc) => doc.fm.frontmatter === null ? null : parseGuidance(doc.raw, doc.path);
var checklistError = {
  ...ilumd,
  id: "ilumd/checklist-error",
  defaultSeverity: "warn",
  docs: "A checklist ilumd can't use is held back: each error says why.",
  check(doc) {
    const g = checklistOf(doc);
    return (g?.errors ?? []).map((message) => ({
      file: doc.path,
      line: 1,
      message: `Held back in ilumd: ${message}`
    }));
  }
};
var checklistWarning = {
  ...ilumd,
  id: "ilumd/checklist-warning",
  defaultSeverity: "info",
  docs: "A checklist that works, with something worth fixing.",
  check(doc) {
    const g = checklistOf(doc);
    return (g?.warnings ?? []).map((message) => ({
      file: doc.path,
      line: 1,
      message
    }));
  }
};
var routeInvalid = {
  ...ilumd,
  id: "ilumd/route-invalid",
  defaultSeverity: "warn",
  docs: "A help guide's routes are patterns ilumd can match to a page.",
  check(doc) {
    if (doc.fm.frontmatter === null) return [];
    const meta = parseHelpMeta(doc.raw);
    if (!meta || meta.invalidRoutes === 0) return [];
    const n = meta.invalidRoutes;
    return [
      {
        file: doc.path,
        line: fmKeyLine(doc, "routes"),
        message: `${n} of this guide's routes can't be matched to a page (or are past the 20 allowed), so it isn't offered "For this page". Write each as a path from \`/\`, with \`[param]\` for a changing segment; quote a list entry that holds brackets.`
      }
    ];
  }
};
var release = {
  fixable: true,
  dimension: "guidance",
  context: "repo",
  scope: "doc"
};
var NAME_DATE = /^\d{4}-(0[1-9]|1[0-2])(?!\d)/;
var noDate = {
  ...release,
  id: "release/no-date",
  defaultSeverity: "warn",
  docs: "A release note has a `date`, or a date in its file name.",
  check(doc) {
    if (!isReleaseNote(doc)) return [];
    const { data } = frontMatter(doc.raw);
    const date = data.date?.trim().slice(0, 10);
    if (date && isIsoDate(date)) return [];
    if (NAME_DATE.test(markdownBaseName(doc.path))) return [];
    const named = dateInName(markdownBaseName(doc.path));
    const fixable = named && doc.fm.problem === null;
    return [
      {
        file: doc.path,
        line: data.date ? fmKeyLine(doc, "date") : 1,
        message: data.date ? `The release date "${data.date}" isn't a date. Write it \`YYYY-MM-DD\`.` : "This release note has no date, so its last commit's date is used. Add `date: YYYY-MM-DD`, or start the file name with the date (`2026-10-01-bulk-approvals.md`).",
        ...fixable ? {
          fix: [
            { kind: "fm-set", path: ["date"], value: named.date }
          ],
          ...named.month || data.date ? {
            fixReview: data.date ? `the date ${named.date} comes from the file name and replaces "${data.date}": check it` : `the file name gives only a month, so the date is its first day (${named.date}): check it`
          } : {}
        } : {}
      }
    ];
  }
};
function dateInName(name) {
  for (const m of name.matchAll(/(?<!\d)(\d{4})-(\d{2})(?:-(\d{2}))?(?!\d)/g)) {
    const date = `${m[1]}-${m[2]}-${m[3] ?? "01"}`;
    if (isIsoDate(date)) return { date, month: m[3] === void 0 };
  }
  return null;
}
var CHANGES = RELEASE_TYPES.map((t) => t.toLowerCase());
var isMapping4 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var badChange = {
  ...release,
  fixable: false,
  id: "release/bad-change",
  defaultSeverity: "warn",
  docs: "A release note's change type is one ilumd knows, so it gets its chip.",
  check(doc) {
    if (!isReleaseNote(doc)) return [];
    const out = [];
    const known2 = CHANGES.join(", ");
    const type = frontMatter(doc.raw).data.type;
    if (type !== void 0 && !CHANGES.includes(type.trim().toLowerCase()))
      out.push({
        file: doc.path,
        line: fmKeyLine(doc, "type"),
        message: `"${type}" isn't a change type, so the note shows no chip. Use one of: ${known2}.`
      });
    const block = doc.fm.data?.ilumd;
    const rel = isMapping4(block) && isMapping4(block.release) ? block.release : null;
    if (rel?.changes !== void 0) {
      const list3 = Array.isArray(rel.changes) ? rel.changes : [rel.changes];
      for (const c of list3)
        if (typeof c !== "string" || !CHANGES.includes(c.trim().toLowerCase()))
          out.push({
            file: doc.path,
            line: fmKeyLine(doc, "changes", "ilumd"),
            message: `"${String(c)}" in \`ilumd.release.changes\` isn't a change type. Use: ${known2}.`
          });
    }
    return out;
  }
};
function releaseFolderOf(files) {
  for (const path2 of files) {
    if (!isSyncedMarkdown(path2) || !inReleaseFolder(path2)) continue;
    const segments = path2.split("/");
    for (let i = 0; i < segments.length - 1 && i < 3; i++)
      if (inReleaseFolder(`${segments.slice(0, i + 1).join("/")}/x.md`))
        return `${segments.slice(0, i + 1).join("/")}/`;
  }
  return "docs/releases/";
}
var isNewNote = (path2) => isSyncedMarkdown(path2) && inReleaseFolder(path2) && !/^(readme|index)$/i.test(markdownBaseName(path2));
var missingForDeploy = {
  id: "release/missing-for-deploy",
  defaultSeverity: "off",
  fixable: false,
  dimension: "guidance",
  context: "repo",
  scope: "repo",
  needs: "changes",
  docs: "A change that marks a deploy (`release.deploy_paths`) adds a release note.",
  check(input, ctx) {
    const changes = input.changes;
    const globs = ctx.releaseDeployPaths;
    if (!changes || globs.length === 0) return [];
    const marker = changes.changed.find(
      (p) => globs.some((g) => matchesCovers(g, p))
    );
    if (marker === void 0) return [];
    if (changes.added.some(isNewNote)) return [];
    const folder = releaseFolderOf(input.files);
    return [
      {
        file: marker,
        message: `This change touches \`${marker}\`, which marks a deploy (\`release.deploy_paths\`), and adds no release note. Add one in \`${folder}\`, named \`YYYY-MM-DD-<version>.md\`.`
      }
    ];
  }
};
function showToOf(doc) {
  const block = doc.fm.data?.ilumd;
  return isMapping4(block) ? block.show_to : void 0;
}
var SHOW_TO_EXAMPLE = "`show_to: [Suppliers]`";
var showToInvalid = {
  ...release,
  fixable: false,
  id: "release/show-to-invalid",
  defaultSeverity: "warn",
  docs: "A release note's `ilumd.show_to` names the groups it is for (or says Everyone).",
  check(doc) {
    if (!isReleaseNote(doc)) return [];
    const value = showToOf(doc);
    if (value === void 0) return [];
    const names = readShowTo(value);
    if (names === null || names.length > 0) return [];
    return [
      {
        file: doc.path,
        line: fmKeyLine(doc, "show_to", "ilumd"),
        message: `\`ilumd.show_to\` must name the groups this note is for, as App users \u203A Groups shows them (for example ${SHOW_TO_EXAMPLE}: 1 to ${SHOW_TO_GROUPS_MAX} names of up to ${SHOW_TO_NAME_MAX} characters), or say \`Everyone\`. As written it shows to no one: it isn't public, and no group sees it in What's new.`
      }
    ];
  }
};
var showToHidesDoc = {
  ...ilumd,
  id: "ilumd/show-to-hides-doc",
  defaultSeverity: "warn",
  docs: "`ilumd.show_to` is for checklists and release notes; on any other doc it only hides the doc from the public.",
  check(doc) {
    if (doc.docType === "checklist" || isReleaseNote(doc)) return [];
    const value = showToOf(doc);
    if (value === void 0 || readShowTo(value) === null) return [];
    return [
      {
        file: doc.path,
        line: fmKeyLine(doc, "show_to", "ilumd"),
        message: "`ilumd.show_to` keeps this doc off the help center and the widget's public Help, but only checklists and release notes are shown to groups. To show a guide to a group, share it to the group in ilumd and remove `show_to`. If this is a release note, add `doc_type: release-note`."
      }
    ];
  }
};
var GUIDANCE_RULES = [
  checklistError,
  checklistWarning,
  routeInvalid,
  showToHidesDoc
];
var RELEASE_RULES = [
  noDate,
  badChange,
  missingForDeploy,
  showToInvalid
];

var base5 = {
  dimension: "links",
  context: "repo",
  scope: "doc"
};
function resolve(doc, href, ctx, image2) {
  const link2 = classifyDocHref(doc.path, href.trim());
  if (link2.kind === "external" || link2.kind === "anchor")
    return { kind: "skip" };
  if (link2.kind === "invalid") return { kind: "invalid" };
  const candidates = image2 ? [link2.path] : docLinkCandidates(link2.path);
  for (const c of candidates)
    if (ctx.fileSet.has(c))
      return { kind: "found", path: c, fragment: link2.fragment, folder: false };
  if (!image2 && ctx.folderSet.has(link2.path))
    return {
      kind: "found",
      path: link2.path,
      fragment: link2.fragment,
      folder: true
    };
  return { kind: "missing", path: link2.path, fragment: link2.fragment };
}
function caseMatch(path2, ctx, image2) {
  const wanted = (image2 ? [path2] : docLinkCandidates(path2)).map(
    (c) => c.toLowerCase()
  );
  const hits = filesByLowercase(ctx, wanted);
  const [only] = hits;
  return hits.length === 1 && only !== void 0 ? only : null;
}
function recased(href, resolved, actual) {
  const cut = href.search(/[?#]/);
  const pathPart = cut === -1 ? href : href.slice(0, cut);
  const suffix = cut === -1 ? "" : href.slice(cut);
  const want = actual.slice(0, resolved.length).split("/");
  const segs = pathPart.split("/");
  let w = want.length - 1;
  for (let i = segs.length - 1; i >= 0 && w >= 0; i--) {
    const s2 = segs[i];
    const wanted = want[w];
    if (s2 === void 0 || wanted === void 0) break;
    if (s2 === "" || s2 === "." || s2 === "..") break;
    if (s2.toLowerCase() !== wanted.toLowerCase()) return null;
    segs[i] = wanted;
    w--;
  }
  const out = segs.join("/") + suffix;
  return out === href ? null : out;
}
var links = (doc, image2) => scanDoc(doc).links.filter((l) => l.image === image2 && l.href.trim() !== "");
var internalBroken = {
  ...base5,
  id: "links/internal-broken",
  defaultSeverity: "warn",
  fixable: true,
  docs: "A relative link leads to a file in the repository.",
  check(doc, ctx) {
    const out = [];
    for (const l of links(doc, false)) {
      const r = resolve(doc, l.href, ctx, false);
      if (r.kind === "invalid")
        out.push({
          file: doc.path,
          line: l.line,
          message: `The link \`${l.href}\` can't name a file in this repository (it climbs above the root, or isn't a valid path). Fix the path.`
        });
      else if (r.kind === "missing") {
        const guess = caseMatch(r.path, ctx, false);
        const to = guess ? recased(l.href, r.path, guess) : null;
        const lineText = scanDoc(doc).lines.find((x) => x.line === l.line)?.text ?? "";
        const lead = ["](", "](<", "]: ", "]:"].find(
          (p) => lineText.includes(p + l.href)
        );
        const from = (lead ?? "") + l.href;
        out.push({
          file: doc.path,
          line: l.line,
          message: guess ? `The link \`${l.href}\` leads to no file, but a file differs from it only in letter case. Match the case exactly (GitHub and ilumd are case-sensitive), or run \`ilumd-docs fix\`.` : `The link \`${l.href}\` leads to no file in the repository. Fix the path, or remove the link.`,
          ...to ? {
            fix: [
              {
                kind: "replace-line",
                line: l.line,
                from,
                to: (lead ?? "") + to
              }
            ]
          } : {}
        });
      }
    }
    return out;
  }
};
var LINE_ANCHOR = /^L\d+(?:C\d+)?(?:-L\d+(?:C\d+)?)?$/;
function decodeFragment(fragment) {
  const f = fragment.replace(/^#/, "");
  try {
    return decodeURIComponent(f).toLowerCase();
  } catch {
    return f.toLowerCase();
  }
}
var anchorBroken = {
  ...base5,
  id: "links/anchor-broken",
  defaultSeverity: "warn",
  fixable: false,
  docs: "A `#anchor` matches a heading in the doc it points to.",
  check(doc, ctx) {
    const out = [];
    for (const l of links(doc, false)) {
      let target;
      let fragment;
      if (l.href.startsWith("#")) {
        target = doc;
        fragment = l.href;
      } else {
        const r = resolve(doc, l.href, ctx, false);
        if (r.kind !== "found" || r.folder || !r.fragment) continue;
        target = ctx.docByPath.get(r.path);
        fragment = r.fragment;
      }
      const wanted = decodeFragment(fragment).replace(/^user-content-/, "");
      if (!target || !wanted || LINE_ANCHOR.test(wanted.toUpperCase()))
        continue;
      if (docAnchors(target).has(wanted)) continue;
      out.push({
        file: doc.path,
        line: l.line,
        message: target === doc ? `The link \`${l.href}\` points at no heading in this doc. Fix the anchor to match a heading (lower case, spaces as hyphens).` : `The link \`${l.href}\` points at no heading in the doc it links to. Fix the anchor to match one of that doc's headings.`
      });
    }
    return out;
  }
};
var imageMissing = {
  ...base5,
  id: "links/image-missing",
  defaultSeverity: "warn",
  fixable: false,
  docs: "An image's path leads to a file in the repository.",
  check(doc, ctx) {
    const out = [];
    for (const l of links(doc, true)) {
      const r = resolve(doc, l.href, ctx, true);
      if (r.kind !== "missing" && r.kind !== "invalid") continue;
      const guess = r.kind === "missing" ? caseMatch(r.path, ctx, true) : null;
      const kind = isVideo(l.href) ? "video" : "image";
      out.push({
        file: doc.path,
        line: l.line,
        message: guess ? `The ${kind} \`${l.href}\` isn't in the repository, but a file differs from it only in letter case. Use the exact name.` : kind === "video" ? `The video \`${l.href}\` isn't in the repository, so it can't play. Add the file or fix the path.` : `The image \`${l.href}\` isn't in the repository, so it shows as broken. Add the file or fix the path.`
      });
    }
    return out;
  }
};
var VIDEO_FILE = /\.(?:mp4|m4v|webm|mov)(?:[?#]|$)/i;
var isVideo = (href) => VIDEO_FILE.test(href.trim());
var imageAltMissing = {
  ...base5,
  id: "links/image-alt-missing",
  defaultSeverity: "warn",
  fixable: false,
  docs: "Every image has alt text, and every video a caption, for screen readers and agents.",
  check(doc) {
    return links(doc, true).filter((l) => l.text === null || l.text.trim() === "").map((l) => ({
      file: doc.path,
      line: l.line,
      message: isVideo(l.href) ? `The video \`${l.href}\` has no caption. Say what it shows: \`![A tour of the Sources page](\u2026)\`. The caption is shown under the player and read out for it.` : `The image \`${l.href}\` has no alt text. Describe what it shows: \`![The Sources page with one repository](\u2026)\`.`
    }));
  }
};
var targetNotSynced = {
  ...base5,
  id: "links/target-not-synced",
  defaultSeverity: "info",
  fixable: false,
  docs: "Links to `.mdx` files show as plain text: ilumd doesn't read MDX yet.",
  check(doc, ctx) {
    const out = [];
    for (const l of links(doc, false)) {
      const r = resolve(doc, l.href, ctx, false);
      if (r.kind === "found" && !r.folder && isUnsyncedDocument(r.path))
        out.push({
          file: doc.path,
          line: l.line,
          message: `\`${r.path}\` is an MDX file, which ilumd doesn't read yet, so this link shows as plain text in ilumd. Link to a Markdown (\`.md\`) doc if there is one.`
        });
    }
    return out;
  }
};
var LINK_RULES = [
  internalBroken,
  anchorBroken,
  imageMissing,
  imageAltMissing,
  targetNotSynced
];

var LOCALE_NAMES = {
  "en-US": "US English",
  "en-GB": "UK English",
  "en-AU": "Australian English"
};
var OTHERS = {
  "en-US": "UK and Australian",
  "en-GB": "US",
  "en-AU": "US"
};
var pair = (us, gb, more = {}) => ({
  us,
  gb,
  ...more
});
function ize(us, opts = {}) {
  const stem = us.slice(0, -3);
  const ends = ["ize", "izes", "ized", "izing"];
  if (opts.ation) ends.push("ization", "izations");
  if (opts.er) ends.push("izer", "izers");
  return ends.map((e) => pair(stem + e, stem + e.replace("z", "s")));
}
function yze(us) {
  const stem = us.slice(0, -3);
  return [
    pair(`${stem}yze`, `${stem}yse`),
    pair(`${stem}yzes`, `${stem}yses`, { flagGb: false }),
    pair(`${stem}yzed`, `${stem}ysed`),
    pair(`${stem}yzing`, `${stem}ysing`),
    pair(`${stem}yzer`, `${stem}yser`),
    pair(`${stem}yzers`, `${stem}ysers`)
  ];
}
function our(us, ends) {
  const stem = us.slice(0, -2);
  return ends.map((e) => pair(`${stem}or${e}`, `${stem}our${e}`));
}
function ll(us, ends = ["ed", "ing"]) {
  return ends.map((e) => pair(us + e, `${us}l${e}`));
}
var PAIRS = [
  ...ize("organize", { ation: true, er: true }),
  ...ize("realize", { ation: true }),
  ...ize("recognize"),
  ...ize("customize", { ation: true }),
  ...ize("prioritize", { ation: true }),
  ...ize("authorize", { ation: true }),
  ...ize("optimize", { ation: true, er: true }),
  ...ize("minimize"),
  ...ize("maximize"),
  ...ize("normalize", { ation: true }),
  ...ize("standardize", { ation: true }),
  ...ize("summarize"),
  ...ize("synchronize", { ation: true }),
  ...ize("initialize", { ation: true }),
  ...ize("finalize"),
  ...ize("categorize", { ation: true }),
  ...ize("utilize", { ation: true }),
  ...ize("visualize", { ation: true }),
  ...ize("localize", { ation: true }),
  ...ize("personalize", { ation: true }),
  ...ize("centralize", { ation: true }),
  ...ize("specialize", { ation: true }),
  ...ize("apologize"),
  ...ize("emphasize"),
  ...ize("criticize"),
  ...ize("memorize"),
  ...ize("serialize", { ation: true }),
  ...ize("sanitize", { ation: true }),
  ...ize("capitalize", { ation: true }),
  ...yze("analyze"),
  ...yze("paralyze"),
  ...our("color", ["", "s", "ed", "ing", "ful"]),
  ...our("behavior", ["", "s", "al"]),
  ...our("favor", ["", "s", "ed", "able", "ite", "ites"]),
  ...our("honor", ["", "s", "ed"]),
  ...our("labor", ["", "s", "ed"]),
  ...our("neighbor", ["", "s", "hood", "hoods", "ing"]),
  ...our("rumor", ["", "s"]),
  ...our("flavor", ["", "s", "ed"]),
  ...our("humor", [""]),
  ...our("harbor", ["", "s"]),
  ...our("endeavor", ["", "s", "ed"]),
  ...our("armor", [""]),
  pair("center", "centre"),
  pair("centers", "centres"),
  pair("centered", "centred"),
  pair("fiber", "fibre"),
  pair("fibers", "fibres"),
  pair("liter", "litre"),
  pair("liters", "litres"),
  pair("theater", "theatre"),
  pair("theaters", "theatres"),
  pair("defense", "defence"),
  pair("defenses", "defences"),
  pair("offense", "offence"),
  pair("offenses", "offences"),
  pair("pretense", "pretence"),
  pair("license", "licence", { nounOnly: true }),
  pair("licenses", "licences", { nounOnly: true }),
  pair("practice", "practise", { flagUs: false }),
  pair("practiced", "practised", { flagUs: false }),
  pair("practicing", "practising", { flagUs: false }),
  ...ll("cancel"),
  ...ll("label"),
  ...ll("model"),
  ...ll("travel", ["ed", "ing", "er", "ers"]),
  ...ll("level"),
  ...ll("signal"),
  ...ll("fuel"),
  ...ll("total"),
  pair("enroll", "enrol"),
  pair("enrolls", "enrols"),
  pair("enrollment", "enrolment"),
  pair("enrollments", "enrolments"),
  pair("fulfill", "fulfil"),
  pair("fulfills", "fulfils"),
  pair("fulfillment", "fulfilment"),
  pair("installment", "instalment"),
  pair("installments", "instalments"),
  pair("skillful", "skilful"),
  pair("aging", "ageing"),
  pair("gray", "grey"),
  pair("grays", "greys"),
  pair("grayed", "greyed"),
  pair("catalog", "catalogue"),
  pair("catalogs", "catalogues"),
  pair("cataloged", "catalogued"),
  pair("maneuver", "manoeuvre"),
  pair("maneuvers", "manoeuvres"),
  pair("aluminum", "aluminium"),
  pair("jewelry", "jewellery")
];
function wrongFor(us) {
  const out = new Map();
  for (const p of PAIRS)
    if (us) {
      if (p.flagGb !== false) out.set(p.gb, { right: p.us, nounOnly: false });
    } else if (p.flagUs !== false)
      out.set(p.us, { right: p.gb, nounOnly: p.nounOnly === true });
  return out;
}
var WRONG_IN_US = wrongFor(true);
var WRONG_IN_GB = wrongFor(false);
function wrongSpellings(locale) {
  return locale === "en-US" ? WRONG_IN_US : WRONG_IN_GB;
}
var DETERMINERS = new Set([
  "a",
  "an",
  "the",
  "your",
  "our",
  "their",
  "its",
  "my",
  "his",
  "her",
  "this",
  "that",
  "these",
  "those",
  "each",
  "every",
  "no",
  "any"
]);
var NOUN_NEXT = new Set([
  "key",
  "keys",
  "file",
  "files",
  "fee",
  "fees",
  "agreement",
  "agreements",
  "terms",
  "holder",
  "holders",
  "number",
  "numbers",
  "text"
]);
var MASKS = [
  /(`+)[^`]*?\1/g,
  /<[^<>\n]*>/g,
  /\]\([^)\n]*\)/g,
  /\]\[[^\]\n]*\]/g,
  /\b(?:https?|ftp|mailto):\S+/gi,
  /\bwww\.\S+/gi,
  /"[^"\n]*"/g,
  /“[^”\n]*”/g,
  /‘[^’\n]*’/g,
  /\*\*[^*\n]+\*\*/g,
  /__[^_\n]+__/g,
  /(?<![\w*])\*[^*\s][^*\n]*\*(?![\w*])/g,
  /(?<![\w])_[^_\s][^_\n]*_(?![\w])/g,
  /&[a-z]+;|&#\d+;/gi
];
var REF_DEF2 = /^ {0,3}\[[^\]\n]+\]:/;
var WORD2 = /[A-Za-z]+/g;
var JOINED = /[A-Za-z0-9_\-/\\@#$%&=+~^|]/;
var LINE_START = /^[\s>#*+\-\d.)|[(_]*$/;
var SENTENCE_END = /[.!?:|[(]\s*[*_]*\s*$/;
function mask(text6) {
  let out = text6;
  for (const re of MASKS)
    out = out.replace(
      re,
      (s2) => (s2.startsWith("]") ? "]" : " ") + " ".repeat(s2.length - 1)
    );
  return out;
}
function inCase(word, right) {
  return word === word.toLowerCase() ? right : right.charAt(0).toUpperCase() + right.slice(1);
}
var occurrences = (line, word) => line.split(word).length - 1;
function joined(masked, at, length) {
  const before = masked.charAt(at - 1);
  const after = masked.charAt(at + length);
  if (before === "." || before && JOINED.test(before)) return true;
  if (after && JOINED.test(after)) return true;
  return after === "." && /[A-Za-z0-9]/.test(masked.charAt(at + length + 1));
}
function caseAllows(word, prefix) {
  const lower = word.toLowerCase();
  if (word === lower) return true;
  if (word !== lower.charAt(0).toUpperCase() + lower.slice(1)) return false;
  return LINE_START.test(prefix) || SENTENCE_END.test(prefix);
}
function surelyNoun(prefix, rest) {
  const prev = /([A-Za-z]+)\s+$/.exec(prefix)?.[1]?.toLowerCase();
  const next = /^\s+([A-Za-z]+)/.exec(rest)?.[1]?.toLowerCase();
  return prev !== void 0 && DETERMINERS.has(prev) || next !== void 0 && NOUN_NEXT.has(next);
}
function spellingReports(text6, locale) {
  if (REF_DEF2.test(text6)) return [];
  const wrong = wrongSpellings(locale);
  const masked = mask(text6);
  const out = [];
  for (const m of masked.matchAll(WORD2)) {
    const word = m[0];
    const at = m.index;
    const w = wrong.get(word.toLowerCase());
    if (!w || joined(masked, at, word.length)) continue;
    const prefix = masked.slice(0, at);
    if (!caseAllows(word, prefix)) continue;
    if (w.nounOnly && !surelyNoun(prefix, masked.slice(at + word.length)))
      continue;
    out.push({ index: at, word, right: inCase(word, w.right) });
  }
  return out;
}
var spelling = {
  id: "style/spelling",
  defaultSeverity: "info",
  fixable: true,
  dimension: "structure",
  context: "repo",
  scope: "doc",
  docs: "Words are spelled the way the repository's `locale` spells them (US, UK or Australian English).",
  check(doc, ctx) {
    const locale = ctx.locale;
    const raw = doc.raw.split(/\r\n|\r|\n/);
    const reports = [];
    for (const line of scanDoc(doc).lines) {
      if (line.code) continue;
      for (const r of spellingReports(line.text, locale)) {
        const rawLine = raw[line.line - 1] ?? "";
        reports.push({
          file: doc.path,
          line: line.line,
          message: `"${r.word}" is ${OTHERS[locale]} spelling, and these docs are in ${LOCALE_NAMES[locale]} (${locale}): write "${r.right}". If they aren't, set \`locale\` in .ilumd-docs.yml.`,
          ...occurrences(rawLine, r.word) === 1 ? {
            fix: [
              {
                kind: "replace-line",
                line: line.line,
                from: r.word,
                to: r.right
              }
            ]
          } : {}
        });
      }
    }
    return reports;
  }
};
var SPELLING_RULES = [spelling];

var EMPTY_WORDS = 30;
var base6 = {
  fixable: false,
  dimension: "structure",
  context: "repo",
  scope: "doc"
};
var judged = (doc) => doc.implied === null;
var multipleH1 = {
  ...base6,
  id: "structure/multiple-h1",
  defaultSeverity: "warn",
  docs: "A doc has one H1: its title.",
  check(doc) {
    if (!judged(doc)) return [];
    const h1s = scanDoc(doc).headings.filter((h) => h.level === 1);
    return h1s.slice(1).map((h) => ({
      file: doc.path,
      line: h.line,
      message: `This is a second H1 ("${h.text}"). A doc has one H1, its title; make this a \`##\` heading.`
    }));
  }
};
var headingSkip = {
  ...base6,
  id: "structure/heading-skip",
  defaultSeverity: "warn",
  docs: "Heading levels go down one at a time, so the outline reads correctly.",
  check(doc) {
    if (!judged(doc)) return [];
    const out = [];
    let previous3 = null;
    for (const h of scanDoc(doc).headings) {
      if (previous3 !== null && h.level > previous3 + 1)
        out.push({
          file: doc.path,
          line: h.line,
          message: `This heading jumps from level ${previous3} to level ${h.level}. Use a level-${previous3 + 1} heading (\`${"#".repeat(previous3 + 1)}\`) here.`
        });
      previous3 = h.level;
    }
    return out;
  }
};
var howToNoSteps = {
  ...base6,
  id: "structure/how-to-no-steps",
  defaultSeverity: "warn",
  docs: "A how-to is numbered steps.",
  check(doc) {
    if (!judged(doc) || doc.docType !== "how-to" || scanDoc(doc).orderedList)
      return [];
    return [
      {
        file: doc.path,
        line: 1,
        message: "This how-to has no numbered steps. Write the task as a numbered list (`1.`, `2.` \u2026), one action per step."
      }
    ];
  }
};
var RESULT_HEADING = /\b(check|verify|result|results|what you (built|made|learned|have)|you('ve| have)|next steps|summary|wrap|done|finished|try it)\b/i;
var tutorialNoResult = {
  ...base6,
  id: "structure/tutorial-no-result",
  defaultSeverity: "info",
  docs: "A tutorial ends with a section where the reader checks what they made.",
  check(doc) {
    if (!judged(doc) || doc.docType !== "tutorial") return [];
    if (scanDoc(doc).headings.some(
      (h) => h.level >= 2 && RESULT_HEADING.test(h.text)
    ))
      return [];
    return [
      {
        file: doc.path,
        line: 1,
        message: "This tutorial has no closing section where the reader checks the result. End with one (for example `## Check it works`)."
      }
    ];
  }
};
var STATUS_LINE = /^\s*(?:[-*+]\s+)?\**status\**\s*:?\**\s*:?/i;
var PROSE = new RegExp("\\p{L}{2,}(?:[^\\p{L}\\p{N}]+[\\p{L}\\p{N}]+){3}", "u");
var adrSections = {
  ...base6,
  id: "structure/adr-sections",
  defaultSeverity: "info",
  docs: "An ADR states its decision and the reason; Context and Consequences are optional.",
  check(doc) {
    if (!judged(doc) || doc.docType !== "adr") return [];
    const scan = scanDoc(doc);
    if (scan.headings.some((h) => /decision|decided|outcome/i.test(h.text)))
      return [];
    const status = typeof doc.fm.data?.status === "string" || scan.headings.some((h) => /status/i.test(h.text)) || scan.lines.some((l) => !l.code && STATUS_LINE.test(l.text));
    const headingLines = new Set(scan.headings.map((h) => h.line));
    const paragraph2 = scan.lines.some(
      (l) => !l.code && !headingLines.has(l.line) && !STATUS_LINE.test(l.text) && PROSE.test(l.text)
    );
    if (status && paragraph2) return [];
    return [
      {
        file: doc.path,
        line: 1,
        message: "This ADR doesn't state its decision. Add a `## Decision` section saying what was decided and why (a status and one paragraph is enough for a short ADR)."
      }
    ];
  }
};
var empty2 = {
  ...base6,
  id: "structure/empty",
  defaultSeverity: "info",
  docs: "A doc has enough words to be worth opening.",
  check(doc) {
    if (!judged(doc)) return [];
    const words = scanDoc(doc).words;
    if (words >= EMPTY_WORDS) return [];
    return [
      {
        file: doc.path,
        line: 1,
        message: `This doc has ${words} word${words === 1 ? "" : "s"} of text. Finish it, merge it into another doc, or mark it \`draft: true\`.`
      }
    ];
  }
};
var codeNoLang = {
  ...base6,
  id: "structure/code-no-lang",
  defaultSeverity: "info",
  docs: "Code blocks name their language, for highlighting and for agents.",
  check(doc) {
    if (!judged(doc)) return [];
    return scanDoc(doc).fences.filter((f) => !f.info).map((f) => ({
      file: doc.path,
      line: f.line,
      message: "This code block has no language. Add one after the opening fence, such as `ts`, `bash` or `text`."
    }));
  }
};
var STRUCTURE_RULES = [
  multipleH1,
  headingSkip,
  howToNoSteps,
  tutorialNoResult,
  adrSections,
  empty2,
  codeNoLang
];

var workspaceStub = (id, docs, dimension) => ({
  id,
  defaultSeverity: "warn",
  fixable: false,
  dimension,
  context: "workspace",
  scope: "doc",
  docs,
  check: () => []
});
var WORKSPACE_RULES = [
  workspaceStub(
    "fm/retired-field",
    "`user_types` no longer does anything: share the doc to a group, or name the group in `ilumd.show_to`.",
    "metadata"
  ),
  workspaceStub(
    "fm/draft-shared",
    "A doc marked `draft: true` isn't shared outside the team.",
    "metadata"
  )
];
var RULES = [
  ...FM_RULES,
  ...WORKSPACE_RULES,
  ...STRUCTURE_RULES,
  ...LINK_RULES,
  ...COVERS_RULES,
  codeChangedWithoutDoc,
  ...AGENT_RULES,
  ...GUIDANCE_RULES,
  ...RELEASE_RULES,
  ...ACCURACY_RULES,
  ...CLAIM_RULES,
  ...CONTRACT_RULES,
  ...SPELLING_RULES
];
var ruleById = new Map(
  RULES.map((r) => [r.id, r])
);

var KEEPER_BRANCH_PREFIX = "ilumd/keeper/";
var KEEPER_PR_EXPIRY_MS = 30 * 24 * 60 * 6e4;

var KEEPER_SWEEP_KIND = "sweep";
var UTF8 = new TextEncoder();
var KEEPER_VERIFY_INTERVAL_MS = 7 * 24 * 60 * 6e4;
var SWEEP_BRANCH_PREFIX = `${KEEPER_BRANCH_PREFIX}${KEEPER_SWEEP_KIND}-`;

var KEEPER_CODE_PR_KIND = "code_pr";
var RUN_KIND_PREFIX = `${KEEPER_CODE_PR_KIND}_`;
function fenced(lang, text6) {
  let fence = "```";
  while (text6.includes(fence)) fence += "`";
  return `${fence}${lang}
${text6}
${fence}`;
}

var PR_CHECK_MARKER = "<!-- ilumd:docs-check -->";
var CHECK_RUN_NAME = "ilumd docs check";
var PR_FILES_MAX = 300;
var COMMENT_FINDINGS_MAX = 25;
var PR_MESSAGE_MAX = 300;
var WORKFLOW_MAX_BYTES = 64 * 1024;
var PR_CHECK_STALE_MS = 15 * 6e4;
var COMMENT_SEARCH_PAGES = 5;
function codeChangedApplies(event2) {
  return !event2.draft && !event2.fork && !event2.headRef?.startsWith("ilumd/");
}
function prVisibleFindings(fresh, changes, fork) {
  const problems = fresh.filter((f) => f.severity !== "info");
  if (!fork) return problems;
  const own4 = new Set(changes.changed);
  return problems.filter((f) => own4.has(f.file));
}
var UNCHECKED_LISTED_MAX = 10;
var plural = (n, one3, many = `${one3}s`) => `${n} ${n === 1 ? one3 : many}`;
function oneLine(text6, max = PR_MESSAGE_MAX) {
  const flat = text6.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}\u2026` : flat;
}
var unmention = (text6) => text6.replace(/@/g, "@\u200B");
function escapeText(text6) {
  return unmention(
    text6.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/([\\`*_[\]()!#|~{}+=-])/g, "\\$1").replace(/:\/\//g, "\\://").replace(/\bwww\./gi, (w) => `${w.slice(0, 3)}\\.`)
  );
}
function codeSpan(text6) {
  const flat = oneLine(text6, 1024);
  let fence = "`";
  while (flat.includes(fence)) fence += "`";
  const pad = flat.startsWith("`") || flat.endsWith("`") ? " " : "";
  return `${fence}${pad}${unmention(flat)}${pad}${fence}`;
}
function escapeMessage(message, max = PR_MESSAGE_MAX) {
  const flat = oneLine(message, max);
  const parts = flat.split("`");
  if (parts.length % 2 === 0) return escapeText(flat);
  return parts.map((p, i) => i % 2 === 1 ? p ? codeSpan(p) : "" : escapeText(p)).join("");
}
var where = (f) => `${f.file}${f.line ? `:${f.line}` : ""}`;
var LEVEL_WORD = {
  error: "Error",
  warn: "Warning",
  info: "Tip"
};
function uncheckedLines(r) {
  const u = r.unchecked ?? [];
  if (u.length === 0) return [];
  const named = u.slice(0, UNCHECKED_LISTED_MAX).map(codeSpan).join(", ");
  const rest = u.length - UNCHECKED_LISTED_MAX;
  return [
    `${u.length === 1 ? "One changed doc" : `${u.length} changed docs`} couldn't be read, so ${u.length === 1 ? "it wasn't" : "they weren't"} checked (too large, a symlink, or GitHub didn't return ${u.length === 1 ? "it" : "them"}): ${named}${rest > 0 ? ` and ${plural(rest, "more")}` : ""}.`,
    ""
  ];
}
var COMMENT_DOCS_MAX = 25;
var DOC_PATHS_MAX = 5;
function docsSection(docs, renameDiffs = {}) {
  if (docs.length === 0) return [];
  const lines = [
    "#### Docs for the reviewer",
    "",
    "This pull request changes code these docs describe (their `covers`):",
    ""
  ];
  for (const d of docs.slice(0, COMMENT_DOCS_MAX)) {
    const owner = d.owners.length ? ` (owner${d.owners.length === 1 ? "" : "s"} ${d.owners.join(", ")})` : "";
    const paths = [...d.paths, ...d.renames.map((r) => r.to)];
    const shown = paths.slice(0, DOC_PATHS_MAX).map((p) => codeSpan(p)).join(", ");
    const more2 = paths.length > DOC_PATHS_MAX ? ` and ${paths.length - DOC_PATHS_MAX} more` : "";
    lines.push(
      `- ${codeSpan(d.path)}${escapeText(owner)}: ${escapeMessage(SATISFIED_WORDS[d.satisfied ?? "open"])}. Covers ${shown}${more2}.`
    );
    if (!d.satisfied) {
      for (const r of d.renames)
        lines.push(`  - Suggested: ${escapeMessage(renameSentence(r), 1024)}`);
      const diff = renameDiffs[d.path];
      if (diff)
        lines.push(
          "",
          ...fenced("diff", diff).split("\n").map((l) => `  ${l}`),
          ""
        );
    }
  }
  const more = docs.length - COMMENT_DOCS_MAX;
  if (more > 0) lines.push("", `And ${plural(more, "more doc")}.`);
  if (docs.some((d) => !d.satisfied)) lines.push("", CODE_CHANGED_HINT);
  lines.push("");
  return lines;
}
function headline(fresh) {
  const files = new Set(fresh.map((f) => f.file));
  const allDocs = [...files].every(
    (f) => /\.(md|markdown|mdown|mkdn)$/i.test(f)
  );
  return `${plural(fresh.length, "new problem")} in ${plural(files.size, allDocs ? "doc" : "file")}`;
}
function footer(r) {
  return [
    ...uncheckedLines(r),
    ...r.filesCapped ? [
      `This pull request changes more than ${PR_FILES_MAX} files. The check judged the first ${PR_FILES_MAX}.`,
      ""
    ] : [],
    `Problems already recorded in ${codeSpan(".ilumd-docs/baseline.json")} aren't listed. Checked at ${codeSpan(r.headSha.slice(0, 7))} by ilumd, with no AI.`
  ];
}
var COMMENT_BODY_MAX = 6e4;
function commentBody(r) {
  const full = commentBodyOf(r);
  return full.length > COMMENT_BODY_MAX && r.renameDiffs ? commentBodyOf({ ...r, renameDiffs: void 0 }) : full;
}
function commentBodyOf(r) {
  const lines = [PR_CHECK_MARKER, "### Docs check", ""];
  const docs = r.docs ?? [];
  if (r.fresh.length === 0) {
    const unread = (r.unchecked ?? []).length > 0;
    if (docs.length > 0 || unread)
      lines.push(
        unread ? "No new problems in the docs this check could read." : "No new problems.",
        ""
      );
    else
      lines.push(
        "No new problems. Everything this check found earlier is fixed.",
        "",
        ...r.docs ? ["Docs checked: no covered docs affected.", ""] : []
      );
    return [...lines, ...docsSection(docs, r.renameDiffs), ...footer(r)].join(
      "\n"
    );
  }
  const errors = r.fresh.filter((f) => f.severity === "error").length;
  const failing = errors === 0 ? "" : ` ${errors === 1 ? "One is" : `${errors} are`} from a rule set to error in ${codeSpan(".ilumd-docs.yml")}, so this check fails until ${errors === 1 ? "it is" : "they are"} fixed.`;
  lines.push(`${headline(r.fresh)}.${failing}`, "");
  for (const f of r.fresh.slice(0, COMMENT_FINDINGS_MAX))
    lines.push(
      `- ${codeSpan(where(f))} ${LEVEL_WORD[f.severity]}: ${escapeMessage(f.message)}`
    );
  const more = r.fresh.length - COMMENT_FINDINGS_MAX;
  if (more > 0)
    lines.push("", `And ${plural(more, "more problem")} not listed here.`);
  lines.push("");
  if (r.docs && docs.length === 0)
    lines.push("Docs checked: no covered docs affected.", "");
  return [...lines, ...docsSection(docs, r.renameDiffs), ...footer(r)].join(
    "\n"
  );
}

var WEEKLY_MARKER = "<!-- ilumd:docs-weekly -->";
var WEEKLY_TITLE = "Docs check: problems found by the weekly check";
var WEEKLY_LABEL = "docs-check";
var WEEKLY_FINDINGS_MAX = 200;
var BODY_MAX = 6e4;
function findWeeklyIssue(issues) {
  const ours = issues.filter(
    (i) => !i.pull_request && (i.body ?? "").includes(WEEKLY_MARKER)
  );
  ours.sort((a, b) => (a.updated_at ?? "") < (b.updated_at ?? "") ? 1 : -1);
  return ours[0] ?? null;
}
function weeklyProblems(fresh) {
  return fresh.filter((f) => f.severity !== "info");
}
var WORD3 = {
  error: "Error",
  warn: "Warning",
  info: "Tip"
};
function weeklyIssueBody(input) {
  const { problems } = input;
  const files = new Set(problems.map((f) => f.file));
  const lines = [
    WEEKLY_MARKER,
    `The weekly docs check found ${problems.length} new problem${problems.length === 1 ? "" : "s"} in ${files.size} file${files.size === 1 ? "" : "s"} on ${input.date}.${input.baselined ? ` ${input.baselined} older ones are recorded in ${codeSpan(".ilumd-docs/baseline.json")} and aren't listed.` : ""}`,
    "",
    "This issue is kept up to date by the weekly check and closes itself when the problems are fixed. Fix a doc, or run `ilumd-docs fix` for the mechanical fixes.",
    ""
  ];
  let shown = 0;
  let file = "";
  for (const f of problems.slice(0, WEEKLY_FINDINGS_MAX)) {
    if (f.file !== file) {
      file = f.file;
      lines.push("", `#### ${codeSpan(f.file)}`, "");
    }
    const line = `- ${f.line ? `Line ${f.line}, ` : ""}${WORD3[f.severity]} (${codeSpan(f.ruleId)}): ${escapeMessage(f.message)}`;
    if (lines.join("\n").length + line.length > BODY_MAX) break;
    lines.push(line);
    shown++;
  }
  const more = problems.length - shown;
  if (more > 0)
    lines.push(
      "",
      `And ${more} more not listed here: the run's job summary has every one.`
    );
  if (input.runUrl) lines.push("", `Found by [this run](${input.runUrl}).`);
  lines.push("", "Checked by `ilumd-docs`, with no AI.");
  return lines.join("\n");
}
function weeklyClosedBody(date, runUrl) {
  return [
    WEEKLY_MARKER,
    `The weekly docs check found no new problems on ${date}, so this issue is closed. It reopens when the check finds some.`,
    ...runUrl ? ["", `Checked by [this run](${runUrl}).`] : []
  ].join("\n");
}
function weeklyAction(input) {
  if (input.problems.length > 0)
    return { kind: "open", body: weeklyIssueBody(input) };
  if (input.existing && input.existing.state === "open")
    return { kind: "close", body: weeklyClosedBody(input.date, input.runUrl) };
  return { kind: "none" };
}

var GitHubError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
var TIMEOUT_MS = 15e3;
function githubClient(opts) {
  const base7 = `${opts.apiUrl.replace(/\/+$/, "")}/repos/${opts.repository}`;
  async function call(method, path2, body) {
    const res = await opts.fetch(`${base7}${path2}`, {
      method,
      headers: {
        Authorization: `Bearer ${opts.token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "ilumd-docs-check",
        ...body === void 0 ? {} : { "Content-Type": "application/json" }
      },
      ...body === void 0 ? {} : { body: JSON.stringify(body) },
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
    if (!res.ok)
      throw new GitHubError(
        res.status,
        `${method} ${path2}: ${res.status} ${res.statusText}`
      );
    return res.status === 204 ? null : await res.json();
  }
  return {
    async findComment(number, marker, pages) {
      for (let page = 1; page <= pages; page++) {
        const list3 = await call(
          "GET",
          `/issues/${number}/comments?per_page=100&page=${page}`
        );
        const hit = list3.find((c) => (c.body ?? "").includes(marker));
        if (hit) return hit;
        if (list3.length < 100) return null;
      }
      return null;
    },
    createComment: (number, body) => call("POST", `/issues/${number}/comments`, { body }),
    updateComment: (id, body) => call("PATCH", `/issues/comments/${id}`, { body }),
    async listIssues(label, pages) {
      const out = [];
      for (let page = 1; page <= pages; page++) {
        const list3 = await call(
          "GET",
          `/issues?labels=${encodeURIComponent(label)}&state=all&sort=updated&direction=desc&per_page=100&page=${page}`
        );
        out.push(...list3);
        if (list3.length < 100) break;
      }
      return out;
    },
    createIssue: (title, body, labels) => call("POST", "/issues", { title, body, labels }),
    updateIssue: (number, patch) => call("PATCH", `/issues/${number}`, patch),
    async appCheckRan(sha, name) {
      try {
        const r = await call(
          "GET",
          `/commits/${sha}/check-runs?check_name=${encodeURIComponent(name)}&per_page=10`
        );
        return (r.check_runs ?? []).some(
          (c) => c.name === name && c.app?.slug !== "github-actions"
        );
      } catch {
        return null;
      }
    }
  };
}

var CODE_CHANGED_RULE_ID = "docs/code-changed-without-doc";
var ISSUE_PAGES = 3;
function inputOf(env2, name) {
  return (env2[`INPUT_${name.replace(/ /g, "_").toUpperCase()}`] ?? "").trim();
}
var truthy = (v) => /^(true|yes|1|on)$/i.test(v);
async function runAction(deps) {
  const mode = inputOf(deps.env, "mode") || "pr";
  if (mode !== "pr" && mode !== "weekly") {
    deps.log(`::error::mode must be pr or weekly, not ${mode}.`);
    return 1;
  }
  const token = inputOf(deps.env, "github-token");
  const repository = deps.env.GITHUB_REPOSITORY ?? "";
  const gh = token && repository ? githubClient({
    token,
    repository,
    apiUrl: deps.env.GITHUB_API_URL || "https://api.github.com",
    fetch: deps.fetch
  }) : null;
  try {
    return mode === "pr" ? await pullRequest(deps, gh) : await weekly(deps, gh);
  } catch (e) {
    deps.log(
      `::error::The docs check failed: ${e instanceof Error ? e.message : String(e)}`
    );
    return 1;
  }
}
function withoutWorkflowCommands(line) {
  return line.replace(/:(?=:)/g, ": ").replace(/##\[/g, "# #[");
}
function check(deps, args) {
  const r = deps.runCli(["check", ...args, "--format", "json"]);
  for (const line of r.stderr.split(/\r?\n/))
    if (line.trim()) deps.log(withoutWorkflowCommands(line));
  if (r.status !== 0)
    throw new Error(`ilumd-docs check exited with ${r.status}.`);
  return JSON.parse(r.stdout);
}
function strictFails(deps, shown) {
  if (!truthy(inputOf(deps.env, "strict"))) return 0;
  const errors = shown.filter((f) => f.severity === "error").length;
  if (errors === 0) return 0;
  deps.log(
    `::error::${errors} new docs problem${errors === 1 ? " is" : "s are"} at error in .ilumd-docs.yml (strict).`
  );
  return 1;
}
async function pullRequest(deps, gh) {
  const pr = deps.event?.pull_request;
  const baseSha = pr?.base?.sha;
  const headSha = pr?.head?.sha;
  if (!pr || typeof pr.number !== "number" || !baseSha || !headSha) {
    deps.log(
      "::error::mode: pr runs on pull_request events. For a scheduled run of the whole repository, use mode: weekly."
    );
    return 1;
  }
  if (deps.git(["cat-file", "-e", `${baseSha}^{commit}`]).status !== 0) {
    deps.log(
      "::error::The pull request's base commit isn't in the checkout. Check out with `fetch-depth: 0` (actions/checkout)."
    );
    return 1;
  }
  const fork = !pr.head?.repo?.full_name || pr.head.repo.full_name !== deps.env.GITHUB_REPOSITORY;
  const labels = (pr.labels ?? []).map((l) => l?.name?.trim()).filter((n) => !!n).slice(0, 100);
  const judged2 = codeChangedApplies({
    draft: pr.draft,
    headRef: pr.head?.ref,
    fork
  });
  const report = check(deps, [
    "--changed",
    baseSha,
    ...labels.flatMap((l) => ["--label", l]),
    ...judged2 ? [] : ["--off", CODE_CHANGED_RULE_ID]
  ]);
  const shown = prVisibleFindings(
    report.findings,
    { added: [], changed: report.changed ?? [] },
    fork
  );
  const docs = judged2 ? report.docsForReviewer ?? null : null;
  for (const line of githubAnnotations(shown)) deps.log(line);
  deps.summary(
    githubSummary({
      fresh: shown,
      baselined: report.baselined.length,
      changeDocs: docs
    })
  );
  deps.output("findings", String(shown.length));
  deps.output(
    "errors",
    String(shown.filter((f) => f.severity === "error").length)
  );
  if (!truthy(inputOf(deps.env, "comment") || "true"))
    deps.log("comment: false, so no pull request comment.");
  else if (fork)
    deps.log(
      "A pull request from a fork: the job summary only (its token can't comment)."
    );
  else if (!gh) deps.log("No token: the job summary only.");
  else await comment(deps, gh, pr.number, headSha, shown, docs);
  return strictFails(deps, shown);
}
async function comment(deps, gh, number, headSha, shown, docs) {
  if (await gh.appCheckRan(headSha, CHECK_RUN_NAME) === true) {
    deps.log(
      "ilumd's GitHub App already checked this commit, so the Action adds no comment (one comment per pull request)."
    );
    return;
  }
  const body = commentBody({
    fresh: shown,
    headSha,
    filesCapped: false,
    docs
  });
  try {
    const existing = await gh.findComment(
      number,
      PR_CHECK_MARKER,
      COMMENT_SEARCH_PAGES
    );
    const worthSaying = shown.length > 0 || (docs?.length ?? 0) > 0;
    if (existing) {
      await gh.updateComment(existing.id, body);
      deps.log(`Updated the docs check comment on #${number}.`);
    } else if (worthSaying) {
      await gh.createComment(number, body);
      deps.log(`Commented on #${number}.`);
    } else deps.log("Nothing to say, so no comment.");
  } catch (e) {
    if (e instanceof GitHubError && (e.status === 403 || e.status === 404)) {
      deps.log(
        `::warning::The docs check couldn't write its comment (${e.status}): the job summary has the findings. Give the workflow \`pull-requests: write\`.`
      );
      return;
    }
    throw e;
  }
}
async function weekly(deps, gh) {
  const report = check(deps, []);
  const problems = weeklyProblems(report.findings);
  deps.summary(
    githubSummary({
      fresh: report.findings,
      baselined: report.baselined.length,
      changeDocs: null,
      title: "Weekly docs check"
    })
  );
  deps.output("findings", String(problems.length));
  deps.output(
    "errors",
    String(problems.filter((f) => f.severity === "error").length)
  );
  if (!gh) {
    deps.log("No token: the job summary only.");
    return strictFails(deps, problems);
  }
  const { GITHUB_SERVER_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID } = deps.env;
  const runUrl = GITHUB_SERVER_URL && GITHUB_REPOSITORY && GITHUB_RUN_ID ? `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}` : void 0;
  try {
    const existing = findWeeklyIssue(
      await gh.listIssues(WEEKLY_LABEL, ISSUE_PAGES)
    );
    const next = weeklyAction({
      existing,
      problems,
      baselined: report.baselined.length,
      date: deps.today(),
      runUrl
    });
    if (next.kind === "open") {
      if (existing) {
        await gh.updateIssue(existing.number, {
          body: next.body,
          state: "open"
        });
        deps.log(`Updated issue #${existing.number}.`);
      } else {
        const created = await gh.createIssue(WEEKLY_TITLE, next.body, [
          WEEKLY_LABEL
        ]);
        deps.log(`Opened issue #${created.number}.`);
      }
    } else if (next.kind === "close" && existing) {
      await gh.updateIssue(existing.number, {
        body: next.body,
        state: "closed",
        state_reason: "completed"
      });
      deps.log(`No new problems: closed issue #${existing.number}.`);
    } else deps.log("No new problems.");
  } catch (e) {
    if (e instanceof GitHubError && (e.status === 403 || e.status === 404)) {
      deps.log(
        `::warning::The docs check couldn't keep its weekly issue (${e.status}): the job summary has the findings. Give the workflow \`issues: write\`.`
      );
    } else throw e;
  }
  return strictFails(deps, problems);
}

var env = process.env;
var cwd = resolve2(
  env.GITHUB_WORKSPACE ?? ".",
  inputOf(env, "working-directory") || "."
);
var cli = fileURLToPath2(new URL("./ilumd-docs.mjs", import.meta.url));
var proc = (file, args) => {
  const r = spawnSync(file, args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 256 << 20,
    env: { ...env, NO_COLOR: "1", FORCE_COLOR: "0" }
  });
  return {
    status: r.error ? null : r.status,
    stdout: r.stdout ?? "",
    stderr: r.error ? String(r.error) : r.stderr ?? ""
  };
};
var event = null;
try {
  event = env.GITHUB_EVENT_PATH ? JSON.parse(readFileSync(env.GITHUB_EVENT_PATH, "utf8")) : null;
} catch {
  event = null;
}
process.exitCode = await runAction({
  env,
  event,
  runCli: (args) => proc(process.execPath, [cli, ...args]),
  git: (args) => proc("git", args),
  fetch: globalThis.fetch,
  summary: (md) => {
    if (env.GITHUB_STEP_SUMMARY)
      appendFileSync(env.GITHUB_STEP_SUMMARY, `${md}
`);
    else process.stdout.write(`${md}
`);
  },
  output: (name, value) => {
    if (env.GITHUB_OUTPUT)
      appendFileSync(env.GITHUB_OUTPUT, `${name}=${value}
`);
  },
  log: (line) => process.stdout.write(`${line}
`),
  today: () => ( new Date()).toISOString().slice(0, 10)
});
