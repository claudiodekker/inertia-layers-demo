import {
    $ as renderSlot,
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    J as onUnmounted,
    L as defineComponent,
    N as createCommentVNode,
    P as createElementBlock,
    Q as renderList,
    X as openBlock,
    a as head_default,
    ct as withCtx,
    g as useRemember,
    j as createBaseVNode,
    jt as toDisplayString,
    l as setLayoutProps,
    m as usePage,
    p as useLayer,
    yt as ref,
} from './dist-Dp9eE07h.js';
import { c as Button_default, n as Badge_default } from './app-8XxPC1Rj.js';
import { t as Input_default } from './Input-HRcqQcYW.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/layouts/LayerDemoLayout.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = { class: 'space-y-4' };
var _hoisted_2$1 = {
    key: 0,
    'data-test': 'layer-notice',
    class: 'rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-xs text-primary',
};
//#endregion
//#region resources/js/layouts/LayerDemoLayout.vue
var LayerDemoLayout_default = /* @__PURE__ */ defineComponent({
    __name: 'LayerDemoLayout',
    props: { notice: { default: '' } },
    setup(__props) {
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1$1, [
                    __props.notice
                        ? (openBlock(),
                          createElementBlock(
                              'p',
                              _hoisted_2$1,
                              toDisplayString(__props.notice),
                              1,
                          ))
                        : createCommentVNode('', true),
                    renderSlot(_ctx.$slots, 'default'),
                ])
            );
        };
    },
});
//#endregion
//#region resources/js/pages/Features/Layers/Panel.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-5' };
var _hoisted_2 = { class: 'grid grid-cols-3 gap-y-2 text-sm' };
var _hoisted_3 = { class: 'col-span-2 font-mono' };
var _hoisted_4 = { class: 'col-span-2 font-mono' };
var _hoisted_5 = { class: 'col-span-2 font-mono text-xs break-all' };
var _hoisted_6 = { class: 'text-xs text-muted-foreground' };
var _hoisted_7 = { class: 'grid gap-2 sm:grid-cols-2' };
var _hoisted_8 = { key: 0 };
var _hoisted_9 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_10 = { class: 'text-xs text-muted-foreground' };
var _hoisted_11 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_12 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_13 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_14 = {
    'scroll-region': '',
    tabindex: '0',
    class: 'h-32 overflow-y-auto rounded border',
};
var _hoisted_15 = {
    class: 'flex flex-wrap justify-between gap-2 border-t pt-4',
};
//#endregion
//#region resources/js/pages/Features/Layers/Panel.vue
var Panel_default = /* @__PURE__ */ defineComponent({
    layout: LayerDemoLayout_default,
    __name: 'Panel',
    props: {
        reloads: {},
        token: {},
    },
    setup(__props) {
        const props = __props;
        const page = usePage();
        const layer = useLayer();
        const heard = ref([]);
        const draft = useRemember({ text: '' }, 'draft');
        const rows = Array.from({ length: 30 }, (_, i) => i + 1);
        onUnmounted(
            layer.on('ping', (payload, childId) =>
                heard.value.unshift(
                    `${childId} said ${JSON.stringify(payload)}`,
                ),
            ),
        );
        function reload() {
            layer.get(
                layers.inside.panel({ query: { reloads: props.reloads + 1 } })
                    .url,
                {},
                { only: ['reloads', 'token'] },
            );
        }
        function bump() {
            layer.replaceProp('reloads', (current) => Number(current) + 10);
        }
        function openChild() {
            layer.layer(layers.inside.child().url);
        }
        function setNotice() {
            setLayoutProps({ notice: `Set by layer ${layer.id}.` }, layer.id);
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(
                            unref(head_default),
                            { title: `Panel ${__props.token}` },
                            null,
                            8,
                            ['title'],
                        ),
                        createBaseVNode('div', _hoisted_1, [
                            createBaseVNode('dl', _hoisted_2, [
                                _cache[4] ||
                                    (_cache[4] = createBaseVNode(
                                        'dt',
                                        { class: 'text-muted-foreground' },
                                        'Reloads',
                                        -1,
                                    )),
                                createBaseVNode(
                                    'dd',
                                    _hoisted_3,
                                    toDisplayString(__props.reloads),
                                    1,
                                ),
                                _cache[5] ||
                                    (_cache[5] = createBaseVNode(
                                        'dt',
                                        { class: 'text-muted-foreground' },
                                        'Token',
                                        -1,
                                    )),
                                createBaseVNode(
                                    'dd',
                                    _hoisted_4,
                                    toDisplayString(__props.token),
                                    1,
                                ),
                                _cache[6] ||
                                    (_cache[6] = createBaseVNode(
                                        'dt',
                                        { class: 'text-muted-foreground' },
                                        'This layer',
                                        -1,
                                    )),
                                createBaseVNode(
                                    'dd',
                                    _hoisted_5,
                                    toDisplayString(unref(layer).id),
                                    1,
                                ),
                            ]),
                            createBaseVNode('p', _hoisted_6, [
                                _cache[7] ||
                                    (_cache[7] = createBaseVNode(
                                        'code',
                                        null,
                                        'usePage()',
                                        -1,
                                    )),
                                _cache[8] ||
                                    (_cache[8] = createTextVNode(
                                        ' in here is this layer: ',
                                        -1,
                                    )),
                                createVNode(
                                    unref(Badge_default),
                                    {
                                        as: 'span',
                                        variant: 'outline',
                                        class: 'font-mono text-[10px]',
                                    },
                                    {
                                        default: withCtx(() => [
                                            createTextVNode(
                                                toDisplayString(
                                                    unref(page).url,
                                                ),
                                                1,
                                            ),
                                        ]),
                                        _: 1,
                                    },
                                ),
                            ]),
                            createBaseVNode('div', _hoisted_7, [
                                createVNode(
                                    unref(Button_default),
                                    {
                                        variant: 'outline',
                                        size: 'sm',
                                        'data-test': 'layer-get',
                                        onClick: reload,
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[9] ||
                                                (_cache[9] = [
                                                    createTextVNode(
                                                        ' layer.get(…, { only }) ',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                                createVNode(
                                    unref(Button_default),
                                    {
                                        variant: 'outline',
                                        size: 'sm',
                                        'data-test': 'layer-replace-prop',
                                        onClick: bump,
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[10] ||
                                                (_cache[10] = [
                                                    createTextVNode(
                                                        ' layer.replaceProp() ',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                                createVNode(
                                    unref(Button_default),
                                    {
                                        variant: 'outline',
                                        size: 'sm',
                                        'data-test': 'layer-child',
                                        onClick: openChild,
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[11] ||
                                                (_cache[11] = [
                                                    createTextVNode(
                                                        ' layer.layer() a child ',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                                createVNode(
                                    unref(Button_default),
                                    {
                                        variant: 'outline',
                                        size: 'sm',
                                        'data-test': 'layer-emit',
                                        onClick:
                                            _cache[0] ||
                                            (_cache[0] = ($event) =>
                                                unref(layer).emit('ping', {
                                                    from: 'panel',
                                                })),
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[12] ||
                                                (_cache[12] = [
                                                    createTextVNode(
                                                        ' layer.emit() to the page ',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                            ]),
                            heard.value.length
                                ? (openBlock(),
                                  createElementBlock('div', _hoisted_8, [
                                      _cache[13] ||
                                          (_cache[13] = createBaseVNode(
                                              'p',
                                              {
                                                  class: 'mb-2 text-xs font-medium text-muted-foreground',
                                              },
                                              ' Heard from the child ',
                                              -1,
                                          )),
                                      (openBlock(true),
                                      createElementBlock(
                                          Fragment,
                                          null,
                                          renderList(
                                              heard.value,
                                              (entry, i) => {
                                                  return (
                                                      openBlock(),
                                                      createElementBlock(
                                                          'div',
                                                          {
                                                              key: i,
                                                              class: 'rounded bg-muted px-2 py-1 font-mono text-xs',
                                                          },
                                                          toDisplayString(
                                                              entry,
                                                          ),
                                                          1,
                                                      )
                                                  );
                                              },
                                          ),
                                          128,
                                      )),
                                  ]))
                                : createCommentVNode('', true),
                            createBaseVNode('section', _hoisted_9, [
                                _cache[18] ||
                                    (_cache[18] = createBaseVNode(
                                        'h3',
                                        { class: 'text-sm font-medium' },
                                        'Its own title',
                                        -1,
                                    )),
                                createBaseVNode('p', _hoisted_10, [
                                    _cache[14] ||
                                        (_cache[14] = createTextVNode(
                                            ' This layer declares a ',
                                            -1,
                                        )),
                                    _cache[15] ||
                                        (_cache[15] = createBaseVNode(
                                            'code',
                                            null,
                                            '<Head>',
                                            -1,
                                        )),
                                    _cache[16] ||
                                        (_cache[16] = createTextVNode(
                                            ', so the browser tab reads ',
                                            -1,
                                        )),
                                    createBaseVNode(
                                        'em',
                                        null,
                                        'Panel ' +
                                            toDisplayString(__props.token),
                                        1,
                                    ),
                                    _cache[17] ||
                                        (_cache[17] = createTextVNode(
                                            " while it is open. Reload it above and the title follows the token. Close it and the page's title comes back. ",
                                            -1,
                                        )),
                                ]),
                            ]),
                            createBaseVNode('section', _hoisted_11, [
                                _cache[20] ||
                                    (_cache[20] = createBaseVNode(
                                        'h3',
                                        { class: 'text-sm font-medium' },
                                        'Its own layout',
                                        -1,
                                    )),
                                createVNode(
                                    unref(Button_default),
                                    {
                                        variant: 'outline',
                                        size: 'sm',
                                        'data-test': 'layer-layout-prop',
                                        onClick: setNotice,
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[19] ||
                                                (_cache[19] = [
                                                    createTextVNode(
                                                        ' setLayoutProps(…, layer.id) ',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                                _cache[21] ||
                                    (_cache[21] = createBaseVNode(
                                        'p',
                                        {
                                            class: 'text-xs text-muted-foreground',
                                        },
                                        [
                                            createTextVNode(
                                                ' This component declares a ',
                                            ),
                                            createBaseVNode(
                                                'code',
                                                null,
                                                'layout',
                                            ),
                                            createTextVNode(
                                                " of its own, which wraps it inside the dialog. Naming the layer writes to the layer's slot, so the banner lands at the top of this dialog and the page's own layout is left alone. ",
                                            ),
                                        ],
                                        -1,
                                    )),
                            ]),
                            createBaseVNode('section', _hoisted_12, [
                                _cache[22] ||
                                    (_cache[22] = createBaseVNode(
                                        'h3',
                                        { class: 'text-sm font-medium' },
                                        'Its own remembered draft',
                                        -1,
                                    )),
                                createVNode(
                                    unref(Input_default),
                                    {
                                        id: 'layer-draft',
                                        modelValue: unref(draft).text,
                                        'onUpdate:modelValue':
                                            _cache[1] ||
                                            (_cache[1] = ($event) =>
                                                (unref(draft).text = $event)),
                                        placeholder:
                                            'Type something in the layer…',
                                    },
                                    null,
                                    8,
                                    ['modelValue'],
                                ),
                                _cache[23] ||
                                    (_cache[23] = createBaseVNode(
                                        'p',
                                        {
                                            class: 'text-xs text-muted-foreground',
                                        },
                                        [
                                            createBaseVNode(
                                                'code',
                                                null,
                                                "useRemember(…, 'draft')",
                                            ),
                                            createTextVNode(
                                                " — the same key the page underneath uses, filed under this layer. Close this layer and press the browser's forward button: it comes back with what you typed, and the page's draft never moved. Open the panel again from the page instead and you get a new layer with an empty one. ",
                                            ),
                                        ],
                                        -1,
                                    )),
                            ]),
                            createBaseVNode('section', _hoisted_13, [
                                _cache[24] ||
                                    (_cache[24] = createBaseVNode(
                                        'h3',
                                        { class: 'text-sm font-medium' },
                                        'Its own scroll position',
                                        -1,
                                    )),
                                createBaseVNode('div', _hoisted_14, [
                                    (openBlock(true),
                                    createElementBlock(
                                        Fragment,
                                        null,
                                        renderList(unref(rows), (row) => {
                                            return (
                                                openBlock(),
                                                createElementBlock(
                                                    'div',
                                                    {
                                                        key: row,
                                                        class: 'border-b px-3 py-2 font-mono text-xs last:border-b-0',
                                                    },
                                                    ' row ' +
                                                        toDisplayString(row),
                                                    1,
                                                )
                                            );
                                        }),
                                        128,
                                    )),
                                ]),
                                _cache[25] ||
                                    (_cache[25] = createBaseVNode(
                                        'p',
                                        {
                                            class: 'text-xs text-muted-foreground',
                                        },
                                        [
                                            createTextVNode(' A '),
                                            createBaseVNode(
                                                'code',
                                                null,
                                                'scroll-region',
                                            ),
                                            createTextVNode(
                                                ' in a layer is restored under the layer too. Scroll it, close, press forward — it comes back where you left it, and the page underneath keeps its own position. ',
                                            ),
                                        ],
                                        -1,
                                    )),
                            ]),
                            createBaseVNode('div', _hoisted_15, [
                                createVNode(
                                    unref(Button_default),
                                    {
                                        variant: 'outline',
                                        size: 'sm',
                                        onClick:
                                            _cache[2] ||
                                            (_cache[2] = ($event) =>
                                                unref(layer).post(
                                                    unref(layers).inside.close()
                                                        .url,
                                                )),
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[26] ||
                                                (_cache[26] = [
                                                    createTextVNode(
                                                        ' Close from the server ',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                                createVNode(
                                    unref(Button_default),
                                    {
                                        variant: 'ghost',
                                        size: 'sm',
                                        'data-test': 'layer-close',
                                        onClick:
                                            _cache[3] ||
                                            (_cache[3] = ($event) =>
                                                unref(layer).close()),
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[27] ||
                                                (_cache[27] = [
                                                    createTextVNode(
                                                        ' layer.close() ',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                            ]),
                        ]),
                    ],
                    64,
                )
            );
        };
    },
});
//#endregion
export { Panel_default as default };
