import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    P as createElementBlock,
    Q as renderList,
    X as openBlock,
    a as head_default,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    yt as ref,
} from './dist-Dp9eE07h.js';
import { t as AppLayout_default } from './AppLayout-DIxPmul2.js';
import { t as CodeBlock_default } from './CodeBlock-DSuSNe7t.js';
import { c as Button_default, n as Badge_default } from './app-8XxPC1Rj.js';
import {
    n as FeatureCard_default,
    t as FeatureHeader_default,
} from './FeatureHeader-Cuo4d4Sk.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/Cold.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_3 = { class: 'space-y-4' };
var _hoisted_4 = { class: 'flex flex-wrap items-center gap-2' };
var _hoisted_5 = { class: 'divide-y' };
var _hoisted_6 = { class: 'min-w-0' };
var _hoisted_7 = { class: 'truncate text-sm font-medium' };
var _hoisted_8 = { class: 'truncate text-xs text-muted-foreground' };
var _hoisted_9 = ['href'];
var _hoisted_10 = { class: 'space-y-3' };
var _hoisted_11 = { class: 'flex flex-wrap items-center gap-2' };
//#endregion
//#region resources/js/pages/Features/Layers/Cold.vue
var Cold_default = /* @__PURE__ */ defineComponent({
    __name: 'Cold',
    props: { baseLoadedAt: {} },
    setup(__props) {
        const breadcrumbs = [{ title: 'Layers' }, { title: 'Cold Opens' }];
        const delays = [1e3, 3e3, 6e3];
        const delay = ref(3e3);
        const treatments = [
            {
                loading: 'shell',
                label: 'A skeleton of the app',
                blurb: 'What the page underneath is about to look like.',
            },
            {
                loading: 'plain',
                label: 'A plain spinner',
                blurb: 'Enough to say the page is coming, without guessing at it.',
            },
            {
                loading: 'none',
                label: 'Nothing at all',
                blurb: 'What a shell that paints nothing leaves you with.',
            },
        ];
        function href(loading) {
            return layers.cold.panel({
                query: {
                    delay: delay.value,
                    loading,
                },
            }).url;
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), {
                            title: 'Cold Opens',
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
                                                title: 'Cold Opens',
                                                docs: 'the-basics/manual-visits#layers',
                                                controller:
                                                    'app/Http/Controllers/Feature/LayerController.php#L244',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[0] ||
                                                        (_cache[0] = [
                                                            createTextVNode(
                                                                " Land on a layer's url directly and the layer is all the server sends. The client renders it straight away and then walks to the page it declared as its ",
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                'base:',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                ', which means there is a window — as long as that page takes to arrive — where a dialog is on screen with nothing behind it. ',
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
                                                    title: 'Open one cold',
                                                    badge: 'v3.7',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[1] ||
                                                            (_cache[1] = [
                                                                createTextVNode(
                                                                    ' Pick how slow the page underneath should be, then choose what the shell paints while it waits. ',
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
                                                                        _cache[2] ||
                                                                            (_cache[2] =
                                                                                createBaseVNode(
                                                                                    'span',
                                                                                    {
                                                                                        class: 'text-sm text-muted-foreground',
                                                                                    },
                                                                                    'Base takes',
                                                                                    -1,
                                                                                )),
                                                                        (openBlock(),
                                                                        createElementBlock(
                                                                            Fragment,
                                                                            null,
                                                                            renderList(
                                                                                delays,
                                                                                (
                                                                                    option,
                                                                                ) => {
                                                                                    return createVNode(
                                                                                        unref(
                                                                                            Button_default,
                                                                                        ),
                                                                                        {
                                                                                            key: option,
                                                                                            variant:
                                                                                                option ===
                                                                                                delay.value
                                                                                                    ? 'default'
                                                                                                    : 'outline',
                                                                                            size: 'sm',
                                                                                            onClick:
                                                                                                (
                                                                                                    $event,
                                                                                                ) =>
                                                                                                    (delay.value =
                                                                                                        option),
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                withCtx(
                                                                                                    () => [
                                                                                                        createTextVNode(
                                                                                                            toDisplayString(
                                                                                                                option /
                                                                                                                    1e3,
                                                                                                            ) +
                                                                                                                's ',
                                                                                                            1,
                                                                                                        ),
                                                                                                    ],
                                                                                                ),
                                                                                            _: 2,
                                                                                        },
                                                                                        1032,
                                                                                        [
                                                                                            'variant',
                                                                                            'onClick',
                                                                                        ],
                                                                                    );
                                                                                },
                                                                            ),
                                                                            64,
                                                                        )),
                                                                    ],
                                                                ),
                                                                createBaseVNode(
                                                                    'ul',
                                                                    _hoisted_5,
                                                                    [
                                                                        (openBlock(),
                                                                        createElementBlock(
                                                                            Fragment,
                                                                            null,
                                                                            renderList(
                                                                                treatments,
                                                                                (
                                                                                    treatment,
                                                                                ) => {
                                                                                    return createBaseVNode(
                                                                                        'li',
                                                                                        {
                                                                                            key: treatment.loading,
                                                                                            class: 'flex items-center justify-between gap-3 py-2',
                                                                                        },
                                                                                        [
                                                                                            createBaseVNode(
                                                                                                'div',
                                                                                                _hoisted_6,
                                                                                                [
                                                                                                    createBaseVNode(
                                                                                                        'p',
                                                                                                        _hoisted_7,
                                                                                                        toDisplayString(
                                                                                                            treatment.label,
                                                                                                        ),
                                                                                                        1,
                                                                                                    ),
                                                                                                    createBaseVNode(
                                                                                                        'p',
                                                                                                        _hoisted_8,
                                                                                                        toDisplayString(
                                                                                                            treatment.blurb,
                                                                                                        ),
                                                                                                        1,
                                                                                                    ),
                                                                                                ],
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
                                                                                                                createBaseVNode(
                                                                                                                    'a',
                                                                                                                    {
                                                                                                                        href: href(
                                                                                                                            treatment.loading,
                                                                                                                        ),
                                                                                                                    },
                                                                                                                    'Open',
                                                                                                                    8,
                                                                                                                    _hoisted_9,
                                                                                                                ),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 2,
                                                                                                },
                                                                                                1024,
                                                                                            ),
                                                                                        ],
                                                                                    );
                                                                                },
                                                                            ),
                                                                            64,
                                                                        )),
                                                                    ],
                                                                ),
                                                                _cache[3] ||
                                                                    (_cache[3] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            [
                                                                                createTextVNode(
                                                                                    ' These are plain ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-xs',
                                                                                    },
                                                                                    '<a>',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' links on purpose. A ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-xs',
                                                                                    },
                                                                                    '<Link>',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' from here would open the layer over this page, which is already on screen — there would be no window to look at. A cold open is what happens when someone pastes a layer url into a fresh tab. ',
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
                                                    title: 'What you are watching',
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        ...(_cache[4] ||
                                                            (_cache[4] = [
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
                                                                                    'The layer',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' is server-rendered and on screen before anything else, because it is the whole of what you asked for. ',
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
                                                                                    'The base',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' is a second request the client makes on its own, to the url the layer named. Until it answers, the composite page has no component of its own, and the app renders no page — only the dialog. ',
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
                                                                                    'Closing early',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' leaves the placeholder standing. Dismiss the layer while the base is still in flight and the page underneath is still the one being fetched, so what was already drawn for it stays until the real one arrives and takes its place. ',
                                                                                ),
                                                                            ],
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            ' Nothing here is specific to a slow server: the same window opens on a slow connection, and it is exactly as long as the page underneath takes. ',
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
                                                    title: 'How the placeholder is chosen',
                                                    class: 'lg:col-span-2',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[5] ||
                                                            (_cache[5] = [
                                                                createBaseVNode(
                                                                    'code',
                                                                    {
                                                                        class: 'text-xs',
                                                                    },
                                                                    'createInertiaApp',
                                                                    -1,
                                                                ),
                                                                createTextVNode(
                                                                    ' names one page to draw for the window, and it renders at the url the client is walking to. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_10,
                                                            [
                                                                createVNode(
                                                                    CodeBlock_default,
                                                                    {
                                                                        code: "\n                                createInertiaApp({\n                                  loading: LayerLoading,\n                                })\n\n                                // LayerLoading.vue — it renders at the base's url, so that is\n                                // where it reads what to paint.\n                                const variant = new URLSearchParams(page.url.split('?')[1] ?? '')\n                                  .get('loading') ?? 'shell'\n                            ",
                                                                    },
                                                                ),
                                                                _cache[6] ||
                                                                    (_cache[6] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            " It renders as the base, at the base's own url, so it is a page like any other — it can bring a layout, and the real page swaps it out when the walk lands. A page may also paint nothing, which is what the third link above does. ",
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
                                                    title: 'This page',
                                                    class: 'lg:col-span-2',
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_11,
                                                            [
                                                                _cache[7] ||
                                                                    (_cache[7] =
                                                                        createBaseVNode(
                                                                            'span',
                                                                            {
                                                                                class: 'text-sm text-muted-foreground',
                                                                            },
                                                                            'Landed at',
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
                                                                _cache[8] ||
                                                                    (_cache[8] =
                                                                        createBaseVNode(
                                                                            'span',
                                                                            {
                                                                                class: 'text-sm text-muted-foreground',
                                                                            },
                                                                            ' — instantly, because only the walk asks for a delay. ',
                                                                            -1,
                                                                        )),
                                                            ],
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
export { Cold_default as default };
