import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    J as onUnmounted,
    L as defineComponent,
    P as createElementBlock,
    Q as renderList,
    X as openBlock,
    _ as whenVisible_default,
    ct as withCtx,
    h as usePoll,
    j as createBaseVNode,
    jt as toDisplayString,
    m as usePage,
    o as infiniteScroll_default,
    p as useLayer,
    yt as ref,
} from './dist-Dp9eE07h.js';
import {
    c as Button_default,
    g as Skeleton_default,
    n as Badge_default,
} from './app-8XxPC1Rj.js';
//#region resources/js/pages/Features/Layers/FeaturesPanel.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-6' };
var _hoisted_2 = { class: 'grid grid-cols-3 gap-y-2 text-sm' };
var _hoisted_3 = { class: 'col-span-2 font-mono text-xs break-all' };
var _hoisted_4 = { class: 'col-span-2 font-mono text-xs break-all' };
var _hoisted_5 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_6 = { class: 'flex flex-wrap items-center justify-between gap-2' };
var _hoisted_7 = { class: 'flex items-center gap-2 text-sm' };
var _hoisted_8 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_9 = { class: 'flex flex-wrap items-center justify-between gap-2' };
var _hoisted_10 = {
    tabindex: '0',
    class: 'max-h-24 space-y-1 overflow-y-auto',
};
var _hoisted_11 = { class: 'grid grid-cols-3 gap-y-1 text-xs' };
var _hoisted_12 = { class: 'col-span-2 font-mono break-all' };
var _hoisted_13 = { class: 'col-span-2 font-mono break-all' };
var _hoisted_14 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_15 = { class: 'flex items-center gap-2 text-sm' };
var _hoisted_16 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_17 = {
    key: 0,
    class: 'space-y-1',
};
var _hoisted_18 = { class: 'text-xs text-muted-foreground' };
var _hoisted_19 = { class: 'space-y-1' };
var _hoisted_20 = {
    key: 1,
    class: 'text-xs text-muted-foreground',
};
var _hoisted_21 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_22 = {
    tabindex: '0',
    class: 'max-h-40 overflow-y-auto rounded border',
};
var _hoisted_23 = { class: 'text-xs text-muted-foreground' };
var _hoisted_24 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_25 = { class: 'text-sm' };
var _hoisted_26 = { class: 'font-mono' };
//#endregion
//#region resources/js/pages/Features/Layers/FeaturesPanel.vue
var FeaturesPanel_default = /* @__PURE__ */ defineComponent({
    __name: 'FeaturesPanel',
    props: {
        tick: {},
        openedAt: {},
        feed: {},
        groups: {},
        contacts: {},
        onDemand: {},
        farBelow: {},
    },
    setup(__props) {
        const page = usePage();
        const layer = useLayer();
        const polling = ref(false);
        const poll = usePoll(
            2e3,
            { only: ['tick', 'feed', 'groups'] },
            { autoStart: false },
        );
        onUnmounted(() => poll.stop());
        function togglePolling() {
            if (polling.value) poll.stop();
            else poll.start();
            polling.value = !polling.value;
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    createBaseVNode('dl', _hoisted_2, [
                        _cache[2] ||
                            (_cache[2] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'This layer',
                                -1,
                            )),
                        createBaseVNode(
                            'dd',
                            _hoisted_3,
                            toDisplayString(unref(layer).id),
                            1,
                        ),
                        _cache[3] ||
                            (_cache[3] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'Layer url',
                                -1,
                            )),
                        createBaseVNode(
                            'dd',
                            _hoisted_4,
                            toDisplayString(unref(page).url),
                            1,
                        ),
                    ]),
                    createBaseVNode('section', _hoisted_5, [
                        createBaseVNode('div', _hoisted_6, [
                            _cache[4] ||
                                (_cache[4] = createBaseVNode(
                                    'h3',
                                    { class: 'text-sm font-medium' },
                                    'usePoll',
                                    -1,
                                )),
                            createVNode(
                                unref(Button_default),
                                {
                                    variant: polling.value
                                        ? 'outline'
                                        : 'default',
                                    size: 'sm',
                                    onClick: togglePolling,
                                },
                                {
                                    default: withCtx(() => [
                                        createTextVNode(
                                            toDisplayString(
                                                polling.value
                                                    ? 'Stop polling'
                                                    : 'Start polling',
                                            ),
                                            1,
                                        ),
                                    ]),
                                    _: 1,
                                },
                                8,
                                ['variant'],
                            ),
                        ]),
                        createBaseVNode('div', _hoisted_7, [
                            _cache[5] ||
                                (_cache[5] = createBaseVNode(
                                    'span',
                                    { class: 'text-muted-foreground' },
                                    'Layer refreshed at',
                                    -1,
                                )),
                            createVNode(
                                unref(Badge_default),
                                {
                                    as: 'span',
                                    variant: 'secondary',
                                    class: 'font-mono',
                                },
                                {
                                    default: withCtx(() => [
                                        createTextVNode(
                                            toDisplayString(__props.tick),
                                            1,
                                        ),
                                    ]),
                                    _: 1,
                                },
                            ),
                        ]),
                        _cache[6] ||
                            (_cache[6] = createBaseVNode(
                                'p',
                                { class: 'text-xs text-muted-foreground' },
                                [
                                    createBaseVNode('code', null, 'usePoll()'),
                                    createTextVNode(
                                        " called in here polls this layer's own url. The timestamp on the page underneath never moves. ",
                                    ),
                                ],
                                -1,
                            )),
                    ]),
                    createBaseVNode('section', _hoisted_8, [
                        createBaseVNode('div', _hoisted_9, [
                            _cache[8] ||
                                (_cache[8] = createBaseVNode(
                                    'h3',
                                    { class: 'text-sm font-medium' },
                                    'Merged props',
                                    -1,
                                )),
                            createVNode(
                                unref(Button_default),
                                {
                                    variant: 'outline',
                                    size: 'sm',
                                    onClick:
                                        _cache[0] ||
                                        (_cache[0] = ($event) =>
                                            unref(layer).reload({
                                                only: ['feed', 'groups'],
                                            })),
                                },
                                {
                                    default: withCtx(() => [
                                        ...(_cache[7] ||
                                            (_cache[7] = [
                                                createTextVNode(
                                                    ' Ask again ',
                                                    -1,
                                                ),
                                            ])),
                                    ]),
                                    _: 1,
                                },
                            ),
                        ]),
                        _cache[11] ||
                            (_cache[11] = createBaseVNode(
                                'p',
                                { class: 'text-xs text-muted-foreground' },
                                [
                                    createBaseVNode(
                                        'code',
                                        null,
                                        'Inertia::merge()',
                                    ),
                                    createTextVNode(' appends to the list; '),
                                    createBaseVNode(
                                        'code',
                                        null,
                                        'Inertia::deepMerge()',
                                    ),
                                    createTextVNode(
                                        " appends inside each key of a nested one. Both merge into this layer's props. ",
                                    ),
                                ],
                                -1,
                            )),
                        createBaseVNode('ul', _hoisted_10, [
                            (openBlock(true),
                            createElementBlock(
                                Fragment,
                                null,
                                renderList(__props.feed, (entry) => {
                                    return (
                                        openBlock(),
                                        createElementBlock(
                                            'li',
                                            {
                                                key: entry.id,
                                                class: 'rounded bg-muted px-2 py-1 font-mono text-xs',
                                            },
                                            toDisplayString(entry.id) +
                                                ' at ' +
                                                toDisplayString(entry.at),
                                            1,
                                        )
                                    );
                                }),
                                128,
                            )),
                        ]),
                        createBaseVNode('dl', _hoisted_11, [
                            _cache[9] ||
                                (_cache[9] = createBaseVNode(
                                    'dt',
                                    { class: 'text-muted-foreground' },
                                    'groups.recent',
                                    -1,
                                )),
                            createBaseVNode(
                                'dd',
                                _hoisted_12,
                                toDisplayString(
                                    __props.groups.recent.join(', '),
                                ),
                                1,
                            ),
                            _cache[10] ||
                                (_cache[10] = createBaseVNode(
                                    'dt',
                                    { class: 'text-muted-foreground' },
                                    'groups.starred',
                                    -1,
                                )),
                            createBaseVNode(
                                'dd',
                                _hoisted_13,
                                toDisplayString(
                                    __props.groups.starred.join(', '),
                                ),
                                1,
                            ),
                        ]),
                    ]),
                    createBaseVNode('section', _hoisted_14, [
                        _cache[13] ||
                            (_cache[13] = createBaseVNode(
                                'h3',
                                { class: 'text-sm font-medium' },
                                'A once prop',
                                -1,
                            )),
                        createBaseVNode('div', _hoisted_15, [
                            _cache[12] ||
                                (_cache[12] = createBaseVNode(
                                    'span',
                                    { class: 'text-muted-foreground' },
                                    'Opened at',
                                    -1,
                                )),
                            createVNode(
                                unref(Badge_default),
                                {
                                    as: 'span',
                                    variant: 'outline',
                                    class: 'font-mono',
                                },
                                {
                                    default: withCtx(() => [
                                        createTextVNode(
                                            toDisplayString(__props.openedAt),
                                            1,
                                        ),
                                    ]),
                                    _: 1,
                                },
                            ),
                        ]),
                        _cache[14] ||
                            (_cache[14] = createBaseVNode(
                                'p',
                                { class: 'text-xs text-muted-foreground' },
                                [
                                    createBaseVNode(
                                        'code',
                                        null,
                                        'Inertia::once()',
                                    ),
                                    createTextVNode(
                                        ' is asked for once and kept. Reload this layer as often as you like — the timestamp above stays where it was while the one under ',
                                    ),
                                    createBaseVNode('code', null, 'usePoll'),
                                    createTextVNode(' moves. '),
                                ],
                                -1,
                            )),
                    ]),
                    createBaseVNode('section', _hoisted_16, [
                        _cache[17] ||
                            (_cache[17] = createBaseVNode(
                                'h3',
                                { class: 'text-sm font-medium' },
                                'An optional prop, on demand',
                                -1,
                            )),
                        createVNode(
                            unref(Button_default),
                            {
                                variant: 'outline',
                                size: 'sm',
                                onClick:
                                    _cache[1] ||
                                    (_cache[1] = ($event) =>
                                        unref(layer).reload({
                                            only: ['onDemand'],
                                        })),
                            },
                            {
                                default: withCtx(() => [
                                    ...(_cache[15] ||
                                        (_cache[15] = [
                                            createTextVNode(' Load it ', -1),
                                        ])),
                                ]),
                                _: 1,
                            },
                        ),
                        __props.onDemand
                            ? (openBlock(),
                              createElementBlock('div', _hoisted_17, [
                                  createBaseVNode(
                                      'p',
                                      _hoisted_18,
                                      ' Generated at ' +
                                          toDisplayString(
                                              __props.onDemand.generatedAt,
                                          ),
                                      1,
                                  ),
                                  createBaseVNode('ul', _hoisted_19, [
                                      (openBlock(true),
                                      createElementBlock(
                                          Fragment,
                                          null,
                                          renderList(
                                              __props.onDemand.contacts,
                                              (contact) => {
                                                  return (
                                                      openBlock(),
                                                      createElementBlock(
                                                          'li',
                                                          {
                                                              key: contact.id,
                                                              class: 'rounded bg-muted px-2 py-1 text-xs',
                                                          },
                                                          toDisplayString(
                                                              contact.name,
                                                          ),
                                                          1,
                                                      )
                                                  );
                                              },
                                          ),
                                          128,
                                      )),
                                  ]),
                              ]))
                            : (openBlock(),
                              createElementBlock('p', _hoisted_20, [
                                  ...(_cache[16] ||
                                      (_cache[16] = [
                                          createBaseVNode(
                                              'code',
                                              null,
                                              'Inertia::optional()',
                                              -1,
                                          ),
                                          createTextVNode(
                                              ' means it is absent until asked for. The reload goes through ',
                                              -1,
                                          ),
                                          createBaseVNode(
                                              'code',
                                              null,
                                              'useLayer()',
                                              -1,
                                          ),
                                          createTextVNode(
                                              ', so it lands here. ',
                                              -1,
                                          ),
                                      ])),
                              ])),
                    ]),
                    createBaseVNode('section', _hoisted_21, [
                        _cache[19] ||
                            (_cache[19] = createBaseVNode(
                                'h3',
                                { class: 'text-sm font-medium' },
                                'Infinite scroll',
                                -1,
                            )),
                        _cache[20] ||
                            (_cache[20] = createBaseVNode(
                                'p',
                                { class: 'text-xs text-muted-foreground' },
                                [
                                    createBaseVNode(
                                        'code',
                                        null,
                                        'Inertia::scroll()',
                                    ),
                                    createTextVNode(
                                        " paginated into a box of its own. The observer watches the box it is in, and each page merges into this layer's props rather than the page's. ",
                                    ),
                                ],
                                -1,
                            )),
                        createBaseVNode('div', _hoisted_22, [
                            createVNode(
                                unref(infiniteScroll_default),
                                {
                                    data: 'contacts',
                                    buffer: 80,
                                    'preserve-url': '',
                                },
                                {
                                    loading: withCtx(() => [
                                        ...(_cache[18] ||
                                            (_cache[18] = [
                                                createBaseVNode(
                                                    'div',
                                                    {
                                                        class: 'px-3 py-2 text-xs text-muted-foreground',
                                                    },
                                                    ' Loading… ',
                                                    -1,
                                                ),
                                            ])),
                                    ]),
                                    default: withCtx(() => [
                                        (openBlock(true),
                                        createElementBlock(
                                            Fragment,
                                            null,
                                            renderList(
                                                __props.contacts.data,
                                                (contact) => {
                                                    return (
                                                        openBlock(),
                                                        createElementBlock(
                                                            'div',
                                                            {
                                                                key: contact.id,
                                                                class: 'border-b px-3 py-2 text-xs last:border-b-0',
                                                            },
                                                            toDisplayString(
                                                                contact.first_name,
                                                            ) +
                                                                ' ' +
                                                                toDisplayString(
                                                                    contact.last_name,
                                                                ),
                                                            1,
                                                        )
                                                    );
                                                },
                                            ),
                                            128,
                                        )),
                                    ]),
                                    _: 1,
                                },
                            ),
                        ]),
                        createBaseVNode(
                            'p',
                            _hoisted_23,
                            ' Loaded ' +
                                toDisplayString(__props.contacts.data.length) +
                                ' so far. ',
                            1,
                        ),
                    ]),
                    createBaseVNode('section', _hoisted_24, [
                        _cache[22] ||
                            (_cache[22] = createBaseVNode(
                                'h3',
                                { class: 'text-sm font-medium' },
                                'WhenVisible',
                                -1,
                            )),
                        _cache[23] ||
                            (_cache[23] = createBaseVNode(
                                'p',
                                { class: 'text-xs text-muted-foreground' },
                                ' Keep scrolling this panel. The observer watches an element inside the dialog, and the request it fires belongs to the layer. ',
                                -1,
                            )),
                        _cache[24] ||
                            (_cache[24] = createBaseVNode(
                                'div',
                                { class: 'h-72 rounded border border-dashed' },
                                null,
                                -1,
                            )),
                        createVNode(
                            unref(whenVisible_default),
                            { data: 'farBelow' },
                            {
                                fallback: withCtx(() => [
                                    createVNode(unref(Skeleton_default), {
                                        class: 'h-4 w-40',
                                    }),
                                ]),
                                default: withCtx(() => [
                                    createBaseVNode('p', _hoisted_25, [
                                        _cache[21] ||
                                            (_cache[21] = createTextVNode(
                                                ' Loaded when it came into view, at ',
                                                -1,
                                            )),
                                        createBaseVNode(
                                            'span',
                                            _hoisted_26,
                                            toDisplayString(
                                                __props.farBelow?.generatedAt,
                                            ),
                                            1,
                                        ),
                                    ]),
                                ]),
                                _: 1,
                            },
                        ),
                    ]),
                ])
            );
        };
    },
});
//#endregion
export { FeaturesPanel_default as default };
