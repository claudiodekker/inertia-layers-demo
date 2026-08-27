import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    J as onUnmounted,
    L as defineComponent,
    M as createBlock,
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
    p as useLayer,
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
//#region resources/js/pages/Features/Layers/Local.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_3 = { class: 'divide-y' };
var _hoisted_4 = { class: 'flex min-w-0 items-center gap-2' };
var _hoisted_5 = { class: 'truncate text-sm font-medium' };
var _hoisted_6 = { class: 'space-y-4' };
var _hoisted_7 = { class: 'text-sm' };
var _hoisted_8 = { class: 'font-medium' };
var _hoisted_9 = {
    key: 0,
    class: 'space-y-1',
};
var _hoisted_10 = {
    key: 1,
    class: 'text-xs text-muted-foreground',
};
var _hoisted_11 = { class: 'mt-3 text-xs text-muted-foreground' };
//#endregion
//#region resources/js/pages/Features/Layers/Local.vue
var Local_default = /* @__PURE__ */ defineComponent({
    __name: 'Local',
    props: {
        name: {},
        auth: {},
        sidebarOpen: { type: Boolean },
        contacts: {},
    },
    setup(__props) {
        const props = __props;
        const breadcrumbs = [{ title: 'Layers' }, { title: 'Local Layers' }];
        const page = usePage();
        const self = useLayer();
        const picked = ref(null);
        const log = ref([]);
        onUnmounted(
            self.on('confirmed', (id) => {
                record(`confirmed for contact ${id}`);
                router.post(
                    layers.local.favorite(id).url,
                    {},
                    { preserveScroll: true },
                );
            }),
        );
        onUnmounted(
            self.on('picked', (name) => {
                picked.value = name;
                record(`picked ${name}`);
            }),
        );
        function record(entry) {
            log.value.unshift(entry);
            log.value = log.value.slice(0, 8);
        }
        function confirmFavorite(contact) {
            router
                .layer({
                    component: 'Features/Layers/Confirm',
                    props: {
                        dialog: {
                            title: contact.is_favorite
                                ? 'Remove favorite'
                                : 'Add favorite',
                            description:
                                'A local layer. Nothing was fetched to open it.',
                            size: 'sm',
                        },
                        contact: contact.id,
                        message: `${contact.first_name} ${contact.last_name} will be ${contact.is_favorite ? 'removed from' : 'added to'} your favorites.`,
                    },
                })
                .onClose(() => record('the confirm layer closed'));
        }
        function openPicker() {
            router.layer({
                component: 'Features/Layers/Picker',
                props: {
                    dialog: {
                        title: 'Pick a contact',
                        description: 'A local layer rendered as a slideover.',
                        variant: 'slideover',
                        size: 'sm',
                    },
                    contacts: props.contacts,
                },
            });
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), {
                            title: 'Local Layers',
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
                                                title: 'Local Layers',
                                                docs: 'the-basics/manual-visits#local-layers',
                                                controller:
                                                    'app/Http/Controllers/Feature/LayerController.php#L151',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[1] ||
                                                        (_cache[1] = [
                                                            createTextVNode(
                                                                ' Name a component instead of a url and the client composes the layer itself, without asking the server for anything. It has no address, but it is still a history step: back closes it and forward brings it back. ',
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
                                                    title: 'A confirmation prompt',
                                                    badge: 'v3.7',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[2] ||
                                                            (_cache[2] = [
                                                                createTextVNode(
                                                                    ' Nothing about "are you sure?" deserves a url. The handle hears what the prompt decided. ',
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
                                                                                                contact.is_favorite
                                                                                                    ? (openBlock(),
                                                                                                      createBlock(
                                                                                                          unref(
                                                                                                              Badge_default,
                                                                                                          ),
                                                                                                          {
                                                                                                              key: 0,
                                                                                                              variant:
                                                                                                                  'secondary',
                                                                                                              class: 'text-[10px]',
                                                                                                          },
                                                                                                          {
                                                                                                              default:
                                                                                                                  withCtx(
                                                                                                                      () => [
                                                                                                                          ...(_cache[3] ||
                                                                                                                              (_cache[3] =
                                                                                                                                  [
                                                                                                                                      createTextVNode(
                                                                                                                                          'favorite',
                                                                                                                                          -1,
                                                                                                                                      ),
                                                                                                                                  ])),
                                                                                                                      ],
                                                                                                                  ),
                                                                                                              _: 1,
                                                                                                          },
                                                                                                      ))
                                                                                                    : createCommentVNode(
                                                                                                          '',
                                                                                                          true,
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
                                                                                                onClick:
                                                                                                    (
                                                                                                        $event,
                                                                                                    ) =>
                                                                                                        confirmFavorite(
                                                                                                            contact,
                                                                                                        ),
                                                                                            },
                                                                                            {
                                                                                                default:
                                                                                                    withCtx(
                                                                                                        () => [
                                                                                                            createTextVNode(
                                                                                                                toDisplayString(
                                                                                                                    contact.is_favorite
                                                                                                                        ? 'Remove'
                                                                                                                        : 'Add',
                                                                                                                ),
                                                                                                                1,
                                                                                                            ),
                                                                                                        ],
                                                                                                    ),
                                                                                                _: 2,
                                                                                            },
                                                                                            1032,
                                                                                            [
                                                                                                'onClick',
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
                                                {
                                                    title: 'A picker that answers back',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[4] ||
                                                            (_cache[4] = [
                                                                createTextVNode(
                                                                    ' The same mechanism as a slideover, without a route. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_6,
                                                            [
                                                                createVNode(
                                                                    unref(
                                                                        Button_default,
                                                                    ),
                                                                    {
                                                                        size: 'sm',
                                                                        onClick:
                                                                            openPicker,
                                                                    },
                                                                    {
                                                                        default:
                                                                            withCtx(
                                                                                () => [
                                                                                    ...(_cache[5] ||
                                                                                        (_cache[5] =
                                                                                            [
                                                                                                createTextVNode(
                                                                                                    'Open the picker',
                                                                                                    -1,
                                                                                                ),
                                                                                            ])),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                                createBaseVNode(
                                                                    'p',
                                                                    _hoisted_7,
                                                                    [
                                                                        _cache[6] ||
                                                                            (_cache[6] =
                                                                                createTextVNode(
                                                                                    ' Picked: ',
                                                                                    -1,
                                                                                )),
                                                                        createBaseVNode(
                                                                            'span',
                                                                            _hoisted_8,
                                                                            toDisplayString(
                                                                                picked.value ??
                                                                                    'nothing yet',
                                                                            ),
                                                                            1,
                                                                        ),
                                                                    ],
                                                                ),
                                                                createVNode(
                                                                    CodeBlock_default,
                                                                    {
                                                                        code: "\n                                router.layer({\n                                  component: 'Features/Layers/Picker',\n                                  props: { contacts },\n                                })\n\n                                // The picker emits to its owner, which is this page.\n                                useLayer().on('picked', (name) => …)\n                            ",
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
                                                    title: 'What a local layer gives up',
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        ...(_cache[7] ||
                                                            (_cache[7] = [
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
                                                                                    'No url.',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' The address stays on whatever is underneath, so a local layer is never something you can link someone to. ',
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
                                                                                    'Dropped on a reload.',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' The server knows nothing about it, so refreshing the page leaves it behind. ',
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
                                                                                    'Still a history step.',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' Open one and press back — it closes. Press forward and it comes back. ',
                                                                                ),
                                                                            ],
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            [
                                                                                createTextVNode(
                                                                                    ' The shell is told ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    null,
                                                                                    'type: "local"',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ', which is how the little badge in the header of these dialogs gets there. ',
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
                                                    title: 'Handle events',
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
                                                                        _cache[0] ||
                                                                        (_cache[0] =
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
                                                                                ...(_cache[8] ||
                                                                                    (_cache[8] =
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
                                                                  _hoisted_9,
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
                                                                  _hoisted_10,
                                                                  ' Open a local layer to see its handle report back. ',
                                                              )),
                                                        createBaseVNode(
                                                            'p',
                                                            _hoisted_11,
                                                            [
                                                                createTextVNode(
                                                                    ' Open layers: ' +
                                                                        toDisplayString(
                                                                            unref(
                                                                                page,
                                                                            )
                                                                                .layers
                                                                                ?.length ??
                                                                                0,
                                                                        ) +
                                                                        ' · address: ',
                                                                    1,
                                                                ),
                                                                createBaseVNode(
                                                                    'code',
                                                                    null,
                                                                    toDisplayString(
                                                                        unref(
                                                                            page,
                                                                        ).url,
                                                                    ),
                                                                    1,
                                                                ),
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
export { Local_default as default };
