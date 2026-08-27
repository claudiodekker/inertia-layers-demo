import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    J as onUnmounted,
    L as defineComponent,
    Nt as router,
    P as createElementBlock,
    Q as renderList,
    X as openBlock,
    a as head_default,
    ct as withCtx,
    g as useRemember,
    j as createBaseVNode,
    jt as toDisplayString,
    m as usePage,
    p as useLayer,
    yt as ref,
} from './dist-Dp9eE07h.js';
import { t as AppLayout_default } from './AppLayout-DIxPmul2.js';
import { t as CodeBlock_default } from './CodeBlock-DSuSNe7t.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
import { t as Input_default } from './Input-HRcqQcYW.js';
import {
    n as FeatureCard_default,
    t as FeatureHeader_default,
} from './FeatureHeader-Cuo4d4Sk.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/Inside.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_3 = { class: 'space-y-4' };
var _hoisted_4 = { class: 'space-y-3' };
var _hoisted_5 = {
    key: 0,
    class: 'space-y-1',
};
var _hoisted_6 = {
    key: 1,
    class: 'text-xs text-muted-foreground',
};
var _hoisted_7 = { class: 'mt-3 text-xs text-muted-foreground' };
//#endregion
//#region resources/js/pages/Features/Layers/Inside.vue
var Inside_default = /* @__PURE__ */ defineComponent({
    __name: 'Inside',
    setup(__props) {
        const breadcrumbs = [{ title: 'Layers' }, { title: 'Inside a Layer' }];
        const page = usePage();
        const self = useLayer();
        const log = ref([]);
        const draft = useRemember({ text: '' }, 'draft');
        function record(entry) {
            log.value.unshift(entry);
            log.value = log.value.slice(0, 10);
        }
        function openPanel() {
            router
                .layer(layers.inside.panel().url)
                .onClose(() => record('the panel closed'));
        }
        onUnmounted(
            self.on('ping', (payload, childId) =>
                record(`${childId} said ${JSON.stringify(payload)}`),
            ),
        );
        onUnmounted(
            router.on('flash', (event) => {
                const message = event.detail.flash.message;
                if (message) record(message);
            }),
        );
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), {
                            title: 'Inside a Layer',
                        }),
                        createVNode(
                            AppLayout_default,
                            { breadcrumbs },
                            {
                                default: withCtx(() => [
                                    createBaseVNode('div', _hoisted_1, [
                                        createVNode(
                                            FeatureHeader_default,
                                            {
                                                title: 'Inside a Layer',
                                                docs: 'the-basics/manual-visits#the-layer-from-the-inside',
                                                controller:
                                                    'app/Http/Controllers/Feature/LayerController.php#L167',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[2] ||
                                                        (_cache[2] = [
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                'useLayer()',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                " hands a layer's own code the layer it is rendered in — the router bound to it, plus the handle for closing it, listening to the layers it opens and emitting to whatever opened it. A layer is a tier of its own, so what Inertia keeps per page it keeps per layer too: its own title, its own layout, its own remembered input and scroll positions. ",
                                                                -1,
                                                            ),
                                                        ])),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        createBaseVNode('div', _hoisted_2, [
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    title: 'Open the panel',
                                                    badge: 'v3.7',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[3] ||
                                                            (_cache[3] = [
                                                                createTextVNode(
                                                                    ' Everything interesting happens inside the layer. Open it and work through its buttons. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_3,
                                                            [
                                                                createVNode(
                                                                    unref(
                                                                        Button_default,
                                                                    ),
                                                                    {
                                                                        size: 'sm',
                                                                        onClick:
                                                                            openPanel,
                                                                    },
                                                                    {
                                                                        default:
                                                                            withCtx(
                                                                                () => [
                                                                                    ...(_cache[4] ||
                                                                                        (_cache[4] =
                                                                                            [
                                                                                                createTextVNode(
                                                                                                    'Open the panel',
                                                                                                    -1,
                                                                                                ),
                                                                                            ])),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                                createVNode(
                                                                    CodeBlock_default,
                                                                    {
                                                                        code: "\n                                const handle = router.layer('/features/layers/inside/panel')\n\n                                handle.onClose(() => …)\n\n                                // useLayer() works on a page too: it hears what\n                                // the layers this page opened emit to it.\n                                useLayer().on('ping', (payload, childId) => …)\n                            ",
                                                                    },
                                                                ),
                                                            ],
                                                        ),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    title: 'What the layer can do to itself',
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        ...(_cache[5] ||
                                                            (_cache[5] = [
                                                                createBaseVNode(
                                                                    'div',
                                                                    {
                                                                        class: 'space-y-3 text-sm text-muted-foreground',
                                                                    },
                                                                    [
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            [
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-foreground',
                                                                                    },
                                                                                    'layer.get(…, { only })',
                                                                                ),
                                                                                createTextVNode(
                                                                                    " asks for the layer's own props again, leaving this page untouched. ",
                                                                                ),
                                                                            ],
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            [
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-foreground',
                                                                                    },
                                                                                    'layer.replaceProp()',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' changes a prop on the layer without a request. ',
                                                                                ),
                                                                            ],
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            [
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-foreground',
                                                                                    },
                                                                                    'layer.layer()',
                                                                                ),
                                                                                createTextVNode(
                                                                                    " opens a child the panel owns, so the child's events arrive at the panel rather than here. ",
                                                                                ),
                                                                            ],
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            [
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-foreground',
                                                                                    },
                                                                                    'layer.close()',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' dismisses it from the inside; ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-foreground',
                                                                                    },
                                                                                    'Inertia::close()',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' does the same from the server. ',
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    ],
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    title: 'What the layer owns',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[6] ||
                                                            (_cache[6] = [
                                                                createTextVNode(
                                                                    " Everything Inertia keeps for a page, it keeps per tier — so the panel's copy of each is not this page's. ",
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_4,
                                                            [
                                                                createVNode(
                                                                    unref(
                                                                        Input_default,
                                                                    ),
                                                                    {
                                                                        id: 'page-draft',
                                                                        modelValue:
                                                                            unref(
                                                                                draft,
                                                                            )
                                                                                .text,
                                                                        'onUpdate:modelValue':
                                                                            _cache[0] ||
                                                                            (_cache[0] =
                                                                                (
                                                                                    $event,
                                                                                ) =>
                                                                                    (unref(
                                                                                        draft,
                                                                                    ).text =
                                                                                        $event)),
                                                                        placeholder:
                                                                            'Type something on the page…',
                                                                    },
                                                                    null,
                                                                    8,
                                                                    [
                                                                        'modelValue',
                                                                    ],
                                                                ),
                                                                _cache[7] ||
                                                                    (_cache[7] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            [
                                                                                createTextVNode(
                                                                                    ' This page remembers that under ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    null,
                                                                                    "'draft'",
                                                                                ),
                                                                                createTextVNode(
                                                                                    '. The panel uses the same key, and gets a bag of its own filed under the layer — type in both and neither ever sees the other. ',
                                                                                ),
                                                                            ],
                                                                            -1,
                                                                        )),
                                                                _cache[8] ||
                                                                    (_cache[8] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            [
                                                                                createTextVNode(
                                                                                    ' Nothing about ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    null,
                                                                                    'useRemember',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' or a ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    null,
                                                                                    'scroll-region',
                                                                                ),
                                                                                createTextVNode(
                                                                                    " shows until you leave and return, so the gesture is: close the panel with Escape, then press the browser's forward button. The layer comes back exactly as you left it. Reload instead and both are gone — this rides on the history entry, not on storage. ",
                                                                                ),
                                                                            ],
                                                                            -1,
                                                                        )),
                                                            ],
                                                        ),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    'info-card': '',
                                                    title: 'What reached this page',
                                                    class: 'lg:col-span-2',
                                                },
                                                {
                                                    'header-action': withCtx(
                                                        () => [
                                                            createVNode(
                                                                unref(
                                                                    Button_default,
                                                                ),
                                                                {
                                                                    variant:
                                                                        'ghost',
                                                                    size: 'sm',
                                                                    onClick:
                                                                        _cache[1] ||
                                                                        (_cache[1] =
                                                                            (
                                                                                $event,
                                                                            ) =>
                                                                                (log.value =
                                                                                    [])),
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                ...(_cache[9] ||
                                                                                    (_cache[9] =
                                                                                        [
                                                                                            createTextVNode(
                                                                                                'Clear',
                                                                                                -1,
                                                                                            ),
                                                                                        ])),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ],
                                                    ),
                                                    default: withCtx(() => [
                                                        log.value.length
                                                            ? (openBlock(),
                                                              createElementBlock(
                                                                  'div',
                                                                  _hoisted_5,
                                                                  [
                                                                      (openBlock(
                                                                          true,
                                                                      ),
                                                                      createElementBlock(
                                                                          Fragment,
                                                                          null,
                                                                          renderList(
                                                                              log.value,
                                                                              (
                                                                                  entry,
                                                                                  i,
                                                                              ) => {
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
                                                                  ],
                                                              ))
                                                            : (openBlock(),
                                                              createElementBlock(
                                                                  'p',
                                                                  _hoisted_6,
                                                                  ' Open the panel and emit something. ',
                                                              )),
                                                        createBaseVNode(
                                                            'p',
                                                            _hoisted_7,
                                                            " An event reaches its emitter's immediate owner and goes no further — the child's pings land on the panel, and only what the panel emits lands here. Open layers: " +
                                                                toDisplayString(
                                                                    unref(page)
                                                                        .layers
                                                                        ?.length ??
                                                                        0,
                                                                ) +
                                                                '. ',
                                                            1,
                                                        ),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                        ]),
                                    ]),
                                ]),
                                _: 1,
                            },
                        ),
                    ],
                    64,
                )
            );
        };
    },
});
//#endregion
export { Inside_default as default };
