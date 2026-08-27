import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    P as createElementBlock,
    X as openBlock,
    a as head_default,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    m as usePage,
    s as link_default,
} from './dist-Dp9eE07h.js';
import { t as AppLayout_default } from './AppLayout-DIxPmul2.js';
import { t as CodeBlock_default } from './CodeBlock-DSuSNe7t.js';
import { c as Button_default, n as Badge_default } from './app-8XxPC1Rj.js';
import {
    n as FeatureCard_default,
    t as FeatureHeader_default,
} from './FeatureHeader-Cuo4d4Sk.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/Features.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_3 = { class: 'space-y-4' };
var _hoisted_4 = { class: 'flex flex-wrap gap-2' };
var _hoisted_5 = { class: 'flex items-center gap-2' };
//#endregion
//#region resources/js/pages/Features/Layers/Features.vue
var Features_default = /* @__PURE__ */ defineComponent({
    __name: 'Features',
    props: { baseLoadedAt: {} },
    setup(__props) {
        const breadcrumbs = [{ title: 'Layers' }, { title: 'Data in a Layer' }];
        const page = usePage();
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), {
                            title: 'Data in a Layer',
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
                                                title: 'Data in a Layer',
                                                docs: 'the-basics/manual-visits#requests-made-inside-a-layer-belong-to-it',
                                                controller:
                                                    'app/Http/Controllers/Feature/LayerController.php#L203',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[0] ||
                                                        (_cache[0] = [
                                                            createTextVNode(
                                                                ' Polling, when-visible, infinite scroll, merged props, once props and optional props all work inside a layer, and every one of them targets the layer rather than the page underneath. This page exists to prove it: nothing the panel does should touch anything below. ',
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
                                                        ...(_cache[1] ||
                                                            (_cache[1] = [
                                                                createTextVNode(
                                                                    ' Then poll, scroll and load props inside it while watching this page for movement. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_3,
                                                            [
                                                                createBaseVNode(
                                                                    'div',
                                                                    _hoisted_4,
                                                                    [
                                                                        createVNode(
                                                                            unref(
                                                                                Button_default,
                                                                            ),
                                                                            {
                                                                                size: 'sm',
                                                                                'as-child':
                                                                                    '',
                                                                            },
                                                                            {
                                                                                default:
                                                                                    withCtx(
                                                                                        () => [
                                                                                            createVNode(
                                                                                                unref(
                                                                                                    link_default,
                                                                                                ),
                                                                                                {
                                                                                                    href: unref(
                                                                                                        layers,
                                                                                                    ).features.panel(),
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        withCtx(
                                                                                                            () => [
                                                                                                                ...(_cache[2] ||
                                                                                                                    (_cache[2] =
                                                                                                                        [
                                                                                                                            createTextVNode(
                                                                                                                                'Open',
                                                                                                                                -1,
                                                                                                                            ),
                                                                                                                        ])),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 1,
                                                                                                },
                                                                                                8,
                                                                                                [
                                                                                                    'href',
                                                                                                ],
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                        ),
                                                                        createVNode(
                                                                            unref(
                                                                                Button_default,
                                                                            ),
                                                                            {
                                                                                variant:
                                                                                    'outline',
                                                                                size: 'sm',
                                                                                'as-child':
                                                                                    '',
                                                                            },
                                                                            {
                                                                                default:
                                                                                    withCtx(
                                                                                        () => [
                                                                                            createVNode(
                                                                                                unref(
                                                                                                    link_default,
                                                                                                ),
                                                                                                {
                                                                                                    href: unref(
                                                                                                        layers,
                                                                                                    ).features.panel(),
                                                                                                    'data-test':
                                                                                                        'prefetched-open',
                                                                                                    prefetch:
                                                                                                        '',
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        withCtx(
                                                                                                            () => [
                                                                                                                ...(_cache[3] ||
                                                                                                                    (_cache[3] =
                                                                                                                        [
                                                                                                                            createTextVNode(
                                                                                                                                ' Open (prefetched on hover) ',
                                                                                                                                -1,
                                                                                                                            ),
                                                                                                                        ])),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 1,
                                                                                                },
                                                                                                8,
                                                                                                [
                                                                                                    'href',
                                                                                                ],
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                        ),
                                                                    ],
                                                                ),
                                                                _cache[4] ||
                                                                    (_cache[4] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            [
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-xs',
                                                                                    },
                                                                                    'prefetch',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' on a link that opens a layer caches the layer response on hover, so the second one opens without a round trip. ',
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
                                                    title: 'This page must not move',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[5] ||
                                                            (_cache[5] = [
                                                                createTextVNode(
                                                                    ' Rendered once, when you landed here. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_5,
                                                            [
                                                                _cache[6] ||
                                                                    (_cache[6] =
                                                                        createBaseVNode(
                                                                            'span',
                                                                            {
                                                                                class: 'text-sm text-muted-foreground',
                                                                            },
                                                                            'Base rendered at',
                                                                            -1,
                                                                        )),
                                                                createVNode(
                                                                    unref(
                                                                        Badge_default,
                                                                    ),
                                                                    {
                                                                        as: 'span',
                                                                        variant:
                                                                            'secondary',
                                                                        class: 'font-mono',
                                                                    },
                                                                    {
                                                                        default:
                                                                            withCtx(
                                                                                () => [
                                                                                    createTextVNode(
                                                                                        toDisplayString(
                                                                                            __props.baseLoadedAt,
                                                                                        ),
                                                                                        1,
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                            ],
                                                        ),
                                                        _cache[7] ||
                                                            (_cache[7] =
                                                                createBaseVNode(
                                                                    'p',
                                                                    {
                                                                        class: 'mt-3 text-xs text-muted-foreground',
                                                                    },
                                                                    " A poll running in the layer refreshes the layer's props. If this timestamp changes while the panel is polling, the poll is hitting the wrong tier. ",
                                                                    -1,
                                                                )),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    title: 'What the panel is doing',
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        ...(_cache[8] ||
                                                            (_cache[8] = [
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
                                                                                    'strong',
                                                                                    {
                                                                                        class: 'text-foreground',
                                                                                    },
                                                                                    'usePoll',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' and ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'strong',
                                                                                    {
                                                                                        class: 'text-foreground',
                                                                                    },
                                                                                    '<WhenVisible>',
                                                                                ),
                                                                                createTextVNode(
                                                                                    " read the layer they are rendered in, so their requests carry the layer's url and their props land on it. ",
                                                                                ),
                                                                            ],
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            [
                                                                                createBaseVNode(
                                                                                    'strong',
                                                                                    {
                                                                                        class: 'text-foreground',
                                                                                    },
                                                                                    '<InfiniteScroll>',
                                                                                ),
                                                                                createTextVNode(
                                                                                    " watches the scroll container it sits in — a box inside the dialog, not the window — and each page merges into the layer's scroll prop. ",
                                                                                ),
                                                                            ],
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            [
                                                                                createBaseVNode(
                                                                                    'strong',
                                                                                    {
                                                                                        class: 'text-foreground',
                                                                                    },
                                                                                    'Merged, once and optional props',
                                                                                ),
                                                                                createTextVNode(
                                                                                    " all merge into the layer's props, because the partial reload naming them was made from inside it. ",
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
                                                    'info-card': '',
                                                    title: 'Live page state',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[9] ||
                                                            (_cache[9] = [
                                                                createTextVNode(
                                                                    " The base's own props, which the panel never writes to. ",
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createVNode(
                                                            CodeBlock_default,
                                                            {
                                                                code: JSON.stringify(
                                                                    {
                                                                        url: unref(
                                                                            page,
                                                                        ).url,
                                                                        open:
                                                                            unref(
                                                                                page,
                                                                            )
                                                                                .layers
                                                                                ?.length ??
                                                                            0,
                                                                        baseLoadedAt:
                                                                            unref(
                                                                                page,
                                                                            )
                                                                                .props
                                                                                .baseLoadedAt,
                                                                    },
                                                                    null,
                                                                    2,
                                                                ),
                                                            },
                                                            null,
                                                            8,
                                                            ['code'],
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
export { Features_default as default };
