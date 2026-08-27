import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    N as createCommentVNode,
    Nt as router,
    P as createElementBlock,
    Q as renderList,
    X as openBlock,
    a as head_default,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    m as usePage,
    s as link_default,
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
//#region resources/js/pages/Features/Layers/Dialogs.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_3 = { class: 'divide-y' };
var _hoisted_4 = { class: 'min-w-0' };
var _hoisted_5 = { class: 'truncate text-sm font-medium' };
var _hoisted_6 = { class: 'truncate text-xs text-muted-foreground' };
var _hoisted_7 = { class: 'flex shrink-0 gap-2' };
var _hoisted_8 = { class: 'space-y-4' };
var _hoisted_9 = { class: 'flex flex-wrap gap-2' };
var _hoisted_10 = {
    key: 0,
    class: 'space-y-1',
};
var _hoisted_11 = { class: 'space-y-3' };
var _hoisted_12 = { class: 'space-y-3' };
var _hoisted_13 = ['href'];
//#endregion
//#region resources/js/pages/Features/Layers/Dialogs.vue
var Dialogs_default = /* @__PURE__ */ defineComponent({
    __name: 'Dialogs',
    props: {
        name: {},
        auth: {},
        sidebarOpen: { type: Boolean },
        contacts: {},
    },
    setup(__props) {
        const props = __props;
        const breadcrumbs = [
            { title: 'Layers' },
            { title: 'Modals & Slideovers' },
        ];
        const page = usePage();
        const scratch = ref('');
        const clicks = ref(0);
        const log = ref([]);
        function openFromCode(variant) {
            const contact = props.contacts[0];
            const url =
                variant === 'modal'
                    ? layers.dialogs.contact(contact.id).url
                    : layers.dialogs.edit(contact.id).url;
            router
                .layer(url)
                .onClose(() => log.value.unshift(`${variant} closed`));
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), {
                            title: 'Modals & Slideovers',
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
                                                title: 'Modals & Slideovers',
                                                docs: 'the-basics/manual-visits#layers',
                                                controller:
                                                    'app/Http/Controllers/Feature/LayerController.php#L32',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[4] ||
                                                        (_cache[4] = [
                                                            createTextVNode(
                                                                ' A response that chains ',
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                '->layer()',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                " renders over the page it was opened from instead of replacing it. This app's shell reads a ",
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                'dialog',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                ' prop to pick between ',
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                'Modal.vue',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                ' and ',
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                'Slideover.vue',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                ', two components built on ',
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                '<Layer>',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                ' that are yours to copy. ',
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
                                                    title: 'Routed layers',
                                                    badge: 'v3.7',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[5] ||
                                                            (_cache[5] = [
                                                                createTextVNode(
                                                                    ' An ordinary ',
                                                                    -1,
                                                                ),
                                                                createBaseVNode(
                                                                    'code',
                                                                    {
                                                                        class: 'text-xs',
                                                                    },
                                                                    '<Link>',
                                                                    -1,
                                                                ),
                                                                createTextVNode(
                                                                    '. The address moves to the layer, and the page underneath stays exactly where it was. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'ul',
                                                            _hoisted_3,
                                                            [
                                                                (openBlock(
                                                                    true,
                                                                ),
                                                                createElementBlock(
                                                                    Fragment,
                                                                    null,
                                                                    renderList(
                                                                        __props.contacts,
                                                                        (
                                                                            contact,
                                                                        ) => {
                                                                            return (
                                                                                openBlock(),
                                                                                createElementBlock(
                                                                                    'li',
                                                                                    {
                                                                                        key: contact.id,
                                                                                        class: 'flex items-center justify-between gap-3 py-2',
                                                                                    },
                                                                                    [
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_4,
                                                                                            [
                                                                                                createBaseVNode(
                                                                                                    'p',
                                                                                                    _hoisted_5,
                                                                                                    toDisplayString(
                                                                                                        contact.first_name,
                                                                                                    ) +
                                                                                                        ' ' +
                                                                                                        toDisplayString(
                                                                                                            contact.last_name,
                                                                                                        ),
                                                                                                    1,
                                                                                                ),
                                                                                                createBaseVNode(
                                                                                                    'p',
                                                                                                    _hoisted_6,
                                                                                                    toDisplayString(
                                                                                                        contact.email ??
                                                                                                            'No email',
                                                                                                    ),
                                                                                                    1,
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_7,
                                                                                            [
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
                                                                                                                            ).dialogs.contact(
                                                                                                                                contact.id,
                                                                                                                            ),
                                                                                                                        },
                                                                                                                        {
                                                                                                                            default:
                                                                                                                                withCtx(
                                                                                                                                    () => [
                                                                                                                                        ...(_cache[6] ||
                                                                                                                                            (_cache[6] =
                                                                                                                                                [
                                                                                                                                                    createTextVNode(
                                                                                                                                                        'Modal',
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
                                                                                                        _: 2,
                                                                                                    },
                                                                                                    1024,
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
                                                                                                                            ).dialogs.edit(
                                                                                                                                contact.id,
                                                                                                                            ),
                                                                                                                        },
                                                                                                                        {
                                                                                                                            default:
                                                                                                                                withCtx(
                                                                                                                                    () => [
                                                                                                                                        ...(_cache[7] ||
                                                                                                                                            (_cache[7] =
                                                                                                                                                [
                                                                                                                                                    createTextVNode(
                                                                                                                                                        'Slideover',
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
                                                                                                        _: 2,
                                                                                                    },
                                                                                                    1024,
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                    ],
                                                                                )
                                                                            );
                                                                        },
                                                                    ),
                                                                    128,
                                                                )),
                                                            ],
                                                        ),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                { title: 'Opened from code' },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[8] ||
                                                            (_cache[8] = [
                                                                createBaseVNode(
                                                                    'code',
                                                                    {
                                                                        class: 'text-xs',
                                                                    },
                                                                    'router.layer(url)',
                                                                    -1,
                                                                ),
                                                                createTextVNode(
                                                                    ' opens the same layer and hands back a handle you can listen to. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_8,
                                                            [
                                                                createBaseVNode(
                                                                    'div',
                                                                    _hoisted_9,
                                                                    [
                                                                        createVNode(
                                                                            unref(
                                                                                Button_default,
                                                                            ),
                                                                            {
                                                                                size: 'sm',
                                                                                onClick:
                                                                                    _cache[0] ||
                                                                                    (_cache[0] =
                                                                                        (
                                                                                            $event,
                                                                                        ) =>
                                                                                            openFromCode(
                                                                                                'modal',
                                                                                            )),
                                                                            },
                                                                            {
                                                                                default:
                                                                                    withCtx(
                                                                                        () => [
                                                                                            ...(_cache[9] ||
                                                                                                (_cache[9] =
                                                                                                    [
                                                                                                        createTextVNode(
                                                                                                            'Open modal',
                                                                                                            -1,
                                                                                                        ),
                                                                                                    ])),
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
                                                                                size: 'sm',
                                                                                variant:
                                                                                    'outline',
                                                                                onClick:
                                                                                    _cache[1] ||
                                                                                    (_cache[1] =
                                                                                        (
                                                                                            $event,
                                                                                        ) =>
                                                                                            openFromCode(
                                                                                                'slideover',
                                                                                            )),
                                                                            },
                                                                            {
                                                                                default:
                                                                                    withCtx(
                                                                                        () => [
                                                                                            ...(_cache[10] ||
                                                                                                (_cache[10] =
                                                                                                    [
                                                                                                        createTextVNode(
                                                                                                            'Open slideover',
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
                                                                createVNode(
                                                                    CodeBlock_default,
                                                                    {
                                                                        code: "\n                                const handle = router.layer('/features/layers/dialogs/1')\n\n                                handle.onClose(() => console.log('closed'))\n                            ",
                                                                    },
                                                                ),
                                                                log.value.length
                                                                    ? (openBlock(),
                                                                      createElementBlock(
                                                                          'div',
                                                                          _hoisted_10,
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
                                                                    : createCommentVNode(
                                                                          '',
                                                                          true,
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
                                                    title: 'The page beneath is still here',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[11] ||
                                                            (_cache[11] = [
                                                                createTextVNode(
                                                                    ' A layer is not a navigation. Type something, click a few times, then open a layer and close it again. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_11,
                                                            [
                                                                createVNode(
                                                                    unref(
                                                                        Input_default,
                                                                    ),
                                                                    {
                                                                        id: 'scratch',
                                                                        modelValue:
                                                                            scratch.value,
                                                                        'onUpdate:modelValue':
                                                                            _cache[2] ||
                                                                            (_cache[2] =
                                                                                (
                                                                                    $event,
                                                                                ) =>
                                                                                    (scratch.value =
                                                                                        $event)),
                                                                        placeholder:
                                                                            'Type something…',
                                                                    },
                                                                    null,
                                                                    8,
                                                                    [
                                                                        'modelValue',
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
                                                                        onClick:
                                                                            _cache[3] ||
                                                                            (_cache[3] =
                                                                                (
                                                                                    $event,
                                                                                ) =>
                                                                                    clicks.value++),
                                                                    },
                                                                    {
                                                                        default:
                                                                            withCtx(
                                                                                () => [
                                                                                    createTextVNode(
                                                                                        ' Clicked ' +
                                                                                            toDisplayString(
                                                                                                clicks.value,
                                                                                            ) +
                                                                                            ' times ',
                                                                                        1,
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                                _cache[12] ||
                                                                    (_cache[12] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            ' Scroll position, component state and playing media all survive, because the page underneath is never unmounted. ',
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
                                                    title: 'Layer URLs are real URLs',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[13] ||
                                                            (_cache[13] = [
                                                                createTextVNode(
                                                                    ' Open one in a new tab. The layer declares ',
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
                                                                    ', so the client fetches this page and renders it underneath. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_12,
                                                            [
                                                                createBaseVNode(
                                                                    'a',
                                                                    {
                                                                        href: unref(
                                                                            layers,
                                                                        ).dialogs.contact(
                                                                            __props
                                                                                .contacts[0]
                                                                                .id,
                                                                        ).url,
                                                                        target: '_blank',
                                                                        class: 'text-sm underline underline-offset-4',
                                                                    },
                                                                    toDisplayString(
                                                                        unref(
                                                                            layers,
                                                                        ).dialogs.contact(
                                                                            __props
                                                                                .contacts[0]
                                                                                .id,
                                                                        ).url,
                                                                    ),
                                                                    9,
                                                                    _hoisted_13,
                                                                ),
                                                                createVNode(
                                                                    CodeBlock_default,
                                                                    {
                                                                        code: "\n                                return Inertia::render('Features/Layers/ContactCard', [...])\n                                    ->layer(base: '/features/layers/dialogs');\n                            ",
                                                                    },
                                                                ),
                                                                _cache[14] ||
                                                                    (_cache[14] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            ' Back closes the layer and lands on the base. Forward opens it again. ',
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
                                                    title: 'Live page state',
                                                    class: 'lg:col-span-2',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[15] ||
                                                            (_cache[15] = [
                                                                createBaseVNode(
                                                                    'code',
                                                                    {
                                                                        class: 'text-xs',
                                                                    },
                                                                    'usePage()',
                                                                    -1,
                                                                ),
                                                                createTextVNode(
                                                                    ' on the base resolves the composite page, including the open stack. ',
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
                                                                        stack: (
                                                                            unref(
                                                                                page,
                                                                            )
                                                                                .layers ??
                                                                            []
                                                                        ).map(
                                                                            (
                                                                                layer,
                                                                            ) => ({
                                                                                component:
                                                                                    layer.component,
                                                                                url: layer.url,
                                                                                key: layer.key,
                                                                            }),
                                                                        ),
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
export { Dialogs_default as default };
