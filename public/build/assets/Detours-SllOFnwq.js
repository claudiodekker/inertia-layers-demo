import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    M as createBlock,
    N as createCommentVNode,
    Nt as router,
    P as createElementBlock,
    Q as renderList,
    X as openBlock,
    a as head_default,
    b as vModelCheckbox,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    lt as withDirectives,
    q as onMounted,
    s as link_default,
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
//#region resources/js/pages/Features/Layers/Detours.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_3 = { class: 'space-y-4' };
var _hoisted_4 = { class: 'flex items-center gap-2 text-sm' };
var _hoisted_5 = { class: 'space-y-3' };
var _hoisted_6 = { class: 'flex items-center gap-2' };
var _hoisted_7 = { class: 'space-y-3' };
var _hoisted_8 = { class: 'flex items-center gap-2' };
var _hoisted_9 = { class: 'flex flex-wrap gap-2' };
var _hoisted_10 = {
    key: 0,
    class: 'space-y-1',
};
//#endregion
//#region resources/js/pages/Features/Layers/Detours.vue
var Detours_default = /* @__PURE__ */ defineComponent({
    __name: 'Detours',
    props: {
        name: {},
        auth: {},
        sidebarOpen: { type: Boolean },
        confirmed: { type: Boolean },
        renderedAt: {},
    },
    setup(__props) {
        const breadcrumbs = [{ title: 'Layers' }, { title: 'Detours' }];
        const log = ref([]);
        const catchIt = ref(true);
        const failures = [
            {
                label: '403',
                href: layers.detour.denied(),
            },
            {
                label: '404',
                href: layers.detour.missing(),
            },
            {
                label: '500',
                href: layers.detour.broken(),
            },
        ];
        onMounted(() => router.reload({ only: ['confirmed'] }));
        function tryFailing(label, href) {
            router
                .layer(href.url, {
                    onHttpException: () => (catchIt.value ? false : void 0),
                })
                .onClose(() =>
                    log.value.unshift(`${label}: the open never landed`),
                );
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), { title: 'Detours' }),
                        createVNode(
                            AppLayout_default,
                            { breadcrumbs },
                            {
                                default: withCtx(() => [
                                    createBaseVNode('div', _hoisted_1, [
                                        createVNode(
                                            FeatureHeader_default,
                                            {
                                                title: 'Detours',
                                                docs: 'the-basics/redirects#detours',
                                                controller:
                                                    'app/Http/Controllers/Feature/LayerController.php#L317',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[2] ||
                                                        (_cache[2] = [
                                                            createTextVNode(
                                                                ' Sometimes the answer to a layer request is not the layer: a session expired, a password needs confirming. A redirect marked with ',
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                'Inertia::interstitial()',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                ' keeps the pending capture alive, so finishing the detour opens the layer over the page you asked for it from — not over the prompt. ',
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
                                                    title: 'Walk the detour',
                                                    badge: 'v3.7',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[3] ||
                                                            (_cache[3] = [
                                                                createTextVNode(
                                                                    ' Ask for a layer you are not allowed to see yet. ',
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
                                                                        _cache[4] ||
                                                                            (_cache[4] =
                                                                                createTextVNode(
                                                                                    ' The gate is ',
                                                                                    -1,
                                                                                )),
                                                                        createVNode(
                                                                            unref(
                                                                                Badge_default,
                                                                            ),
                                                                            {
                                                                                variant:
                                                                                    __props.confirmed
                                                                                        ? 'default'
                                                                                        : 'secondary',
                                                                            },
                                                                            {
                                                                                default:
                                                                                    withCtx(
                                                                                        () => [
                                                                                            createTextVNode(
                                                                                                toDisplayString(
                                                                                                    __props.confirmed
                                                                                                        ? 'unlocked'
                                                                                                        : 'locked',
                                                                                                ),
                                                                                                1,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                            8,
                                                                            [
                                                                                'variant',
                                                                            ],
                                                                        ),
                                                                    ],
                                                                ),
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
                                                                                            ).detour(),
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                withCtx(
                                                                                                    () => [
                                                                                                        ...(_cache[5] ||
                                                                                                            (_cache[5] =
                                                                                                                [
                                                                                                                    createTextVNode(
                                                                                                                        'Open the guarded layer',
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
                                                                _cache[7] ||
                                                                    (_cache[7] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            ' While the gate is locked, that link lands on a full page instead. Complete it and the layer opens back here, over this page. ',
                                                                            -1,
                                                                        )),
                                                                __props.confirmed
                                                                    ? (openBlock(),
                                                                      createBlock(
                                                                          unref(
                                                                              Button_default,
                                                                          ),
                                                                          {
                                                                              key: 0,
                                                                              variant:
                                                                                  'outline',
                                                                              size: 'sm',
                                                                              onClick:
                                                                                  _cache[0] ||
                                                                                  (_cache[0] =
                                                                                      (
                                                                                          $event,
                                                                                      ) =>
                                                                                          unref(
                                                                                              router,
                                                                                          ).post(
                                                                                              unref(
                                                                                                  layers,
                                                                                              ).detour.forget()
                                                                                                  .url,
                                                                                              {},
                                                                                              {
                                                                                                  preserveScroll: true,
                                                                                              },
                                                                                          )),
                                                                          },
                                                                          {
                                                                              default:
                                                                                  withCtx(
                                                                                      () => [
                                                                                          ...(_cache[6] ||
                                                                                              (_cache[6] =
                                                                                                  [
                                                                                                      createTextVNode(
                                                                                                          ' Lock it again ',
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
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    title: 'How the capture survives',
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_5,
                                                            [
                                                                createVNode(
                                                                    CodeBlock_default,
                                                                    {
                                                                        code: "\n                                if (! $request->session()->get('layers.confirmed')) {\n                                    return redirect()\n                                        ->route('features.layers.detour.confirm')\n                                        ->interstitial();\n                                }\n                            ",
                                                                    },
                                                                ),
                                                                _cache[8] ||
                                                                    (_cache[8] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            ' Without the mark the client would take the prompt as an ordinary landing, drop what it had captured, and the layer would later open over the prompt page. The mark says "this is a detour, hold on to it". ',
                                                                            -1,
                                                                        )),
                                                                _cache[9] ||
                                                                    (_cache[9] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            ' The capture is consumed by the return and never resurrected: pressing back from the returned layer does not land on the dead prompt. ',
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
                                                    title: 'Was this page fetched again?',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[10] ||
                                                            (_cache[10] = [
                                                                createTextVNode(
                                                                    ' A reload kills the pending capture, and the client has to walk to this page itself. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_6,
                                                            [
                                                                _cache[11] ||
                                                                    (_cache[11] =
                                                                        createBaseVNode(
                                                                            'span',
                                                                            {
                                                                                class: 'text-sm text-muted-foreground',
                                                                            },
                                                                            'Rendered at',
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
                                                                                            __props.renderedAt,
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
                                                        _cache[12] ||
                                                            (_cache[12] =
                                                                createBaseVNode(
                                                                    'p',
                                                                    {
                                                                        class: 'mt-3 text-xs text-muted-foreground',
                                                                    },
                                                                    ' Walk the detour and this stamp holds: the layer opened over the page the client was already holding. Reload the prompt before confirming and the capture is gone, so the layer arrives cold and this page is fetched again — which is what moves the stamp. ',
                                                                    -1,
                                                                )),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    title: 'When the answer is an error',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[13] ||
                                                            (_cache[13] = [
                                                                createTextVNode(
                                                                    ' A 403, a 404 or a 500 is not a layer either — but unlike a detour, nothing is being held for later. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_7,
                                                            [
                                                                createBaseVNode(
                                                                    'div',
                                                                    _hoisted_8,
                                                                    [
                                                                        withDirectives(
                                                                            createBaseVNode(
                                                                                'input',
                                                                                {
                                                                                    id: 'catch-it',
                                                                                    'onUpdate:modelValue':
                                                                                        _cache[1] ||
                                                                                        (_cache[1] =
                                                                                            (
                                                                                                $event,
                                                                                            ) =>
                                                                                                (catchIt.value =
                                                                                                    $event)),
                                                                                    type: 'checkbox',
                                                                                    class: 'size-4 rounded border',
                                                                                },
                                                                                null,
                                                                                512,
                                                                            ),
                                                                            [
                                                                                [
                                                                                    vModelCheckbox,
                                                                                    catchIt.value,
                                                                                ],
                                                                            ],
                                                                        ),
                                                                        _cache[14] ||
                                                                            (_cache[14] =
                                                                                createBaseVNode(
                                                                                    'label',
                                                                                    {
                                                                                        for: 'catch-it',
                                                                                        class: 'text-sm',
                                                                                    },
                                                                                    [
                                                                                        createTextVNode(
                                                                                            'Catch it with ',
                                                                                        ),
                                                                                        createBaseVNode(
                                                                                            'code',
                                                                                            {
                                                                                                class: 'text-xs',
                                                                                            },
                                                                                            'onHttpException',
                                                                                        ),
                                                                                    ],
                                                                                    -1,
                                                                                )),
                                                                    ],
                                                                ),
                                                                createBaseVNode(
                                                                    'div',
                                                                    _hoisted_9,
                                                                    [
                                                                        (openBlock(),
                                                                        createElementBlock(
                                                                            Fragment,
                                                                            null,
                                                                            renderList(
                                                                                failures,
                                                                                (
                                                                                    failure,
                                                                                ) => {
                                                                                    return createVNode(
                                                                                        unref(
                                                                                            Button_default,
                                                                                        ),
                                                                                        {
                                                                                            key: failure.label,
                                                                                            variant:
                                                                                                'outline',
                                                                                            size: 'sm',
                                                                                            onClick:
                                                                                                (
                                                                                                    $event,
                                                                                                ) =>
                                                                                                    tryFailing(
                                                                                                        failure.label,
                                                                                                        failure.href,
                                                                                                    ),
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                withCtx(
                                                                                                    () => [
                                                                                                        createTextVNode(
                                                                                                            ' Open a layer that ' +
                                                                                                                toDisplayString(
                                                                                                                    failure.label,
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
                                                                                            'onClick',
                                                                                        ],
                                                                                    );
                                                                                },
                                                                            ),
                                                                            64,
                                                                        )),
                                                                    ],
                                                                ),
                                                                _cache[15] ||
                                                                    (_cache[15] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            [
                                                                                createTextVNode(
                                                                                    " Left unhandled, the server's error page is an ordinary page response, and an ordinary page response replaces the whole stack — the layer never opens, and this page goes with it. Returning ",
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-xs',
                                                                                    },
                                                                                    'false',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' from ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-xs',
                                                                                    },
                                                                                    'onHttpException',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' abandons the attempt instead, leaving this page exactly where it was. ',
                                                                                ),
                                                                            ],
                                                                            -1,
                                                                        )),
                                                                _cache[16] ||
                                                                    (_cache[16] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            [
                                                                                createTextVNode(
                                                                                    " Either way the handle's ",
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-xs',
                                                                                    },
                                                                                    'onClose()',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' fires, so a caller waiting on the layer is never left holding a handle to nothing. ',
                                                                                ),
                                                                            ],
                                                                            -1,
                                                                        )),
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
export { Detours_default as default };
