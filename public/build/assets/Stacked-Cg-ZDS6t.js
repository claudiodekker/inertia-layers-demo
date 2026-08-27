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
//#region resources/js/pages/Features/Layers/Stacked.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_3 = { class: 'divide-y' };
var _hoisted_4 = { class: 'min-w-0' };
var _hoisted_5 = { class: 'truncate text-sm font-medium' };
var _hoisted_6 = { class: 'text-xs text-muted-foreground' };
var _hoisted_7 = { class: 'mb-3 flex items-center gap-2' };
var _hoisted_8 = { class: 'font-mono text-xs text-muted-foreground' };
//#endregion
//#region resources/js/pages/Features/Layers/Stacked.vue
var Stacked_default = /* @__PURE__ */ defineComponent({
    __name: 'Stacked',
    props: {
        name: {},
        auth: {},
        sidebarOpen: { type: Boolean },
        organizations: {},
    },
    setup(__props) {
        const breadcrumbs = [{ title: 'Layers' }, { title: 'Stacked Layers' }];
        const page = usePage();
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), {
                            title: 'Stacked Layers',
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
                                                title: 'Stacked Layers',
                                                docs: 'the-basics/manual-visits#layers',
                                                controller:
                                                    'app/Http/Controllers/Feature/LayerController.php#L99',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[0] ||
                                                        (_cache[0] = [
                                                            createTextVNode(
                                                                ' A layer opened from inside another stacks on top of it. Open an organization, pick one of its contacts, then add a note — three tiers deep, each with its own props, its own errors and its own place in history. ',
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
                                                    title: 'Start the stack',
                                                    badge: 'v3.7',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[1] ||
                                                            (_cache[1] = [
                                                                createTextVNode(
                                                                    ' Level 1 is a slideover. Level 2 is a modal opened from inside it. Level 3 is a local layer opened from inside that. ',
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
                                                                        __props.organizations,
                                                                        (
                                                                            organization,
                                                                        ) => {
                                                                            return (
                                                                                openBlock(),
                                                                                createElementBlock(
                                                                                    'li',
                                                                                    {
                                                                                        key: organization.id,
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
                                                                                                        organization.name,
                                                                                                    ),
                                                                                                    1,
                                                                                                ),
                                                                                                createBaseVNode(
                                                                                                    'p',
                                                                                                    _hoisted_6,
                                                                                                    toDisplayString(
                                                                                                        organization.contacts_count,
                                                                                                    ) +
                                                                                                        ' contacts ',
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
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    link_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    href: unref(
                                                                                                                        layers,
                                                                                                                    ).organization(
                                                                                                                        organization.id,
                                                                                                                    ),
                                                                                                                    'data-test':
                                                                                                                        'open-organization',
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
                                                                                                _: 2,
                                                                                            },
                                                                                            1024,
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
                                                    title: 'What the stack does',
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        ...(_cache[3] ||
                                                            (_cache[3] = [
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
                                                                                    'Escape',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' closes the top layer only. The one beneath stays open, and stays modal. ',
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
                                                                                    'Back',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' steps down the stack one layer at a time, because each routed layer pushed a history entry of its own. ',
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
                                                                                    'The address',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' belongs to the topmost layer that has one. The local layer at level 3 has no url, so it leaves the address on the modal beneath it. ',
                                                                                ),
                                                                            ],
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            ' Closing a layer in the middle of the stack takes everything above it with it. ',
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
                                                    title: 'The open stack',
                                                    class: 'lg:col-span-2',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[4] ||
                                                            (_cache[4] = [
                                                                createBaseVNode(
                                                                    'code',
                                                                    {
                                                                        class: 'text-xs',
                                                                    },
                                                                    'usePage().layers',
                                                                    -1,
                                                                ),
                                                                createTextVNode(
                                                                    ' on the base page, updating live as you go deeper. ',
                                                                    -1,
                                                                ),
                                                            ])),
                                                    ]),
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_7,
                                                            [
                                                                createVNode(
                                                                    unref(
                                                                        Badge_default,
                                                                    ),
                                                                    {
                                                                        variant:
                                                                            'secondary',
                                                                    },
                                                                    {
                                                                        default:
                                                                            withCtx(
                                                                                () => [
                                                                                    createTextVNode(
                                                                                        toDisplayString(
                                                                                            unref(
                                                                                                page,
                                                                                            )
                                                                                                .layers
                                                                                                ?.length ??
                                                                                                0,
                                                                                        ) +
                                                                                            ' open',
                                                                                        1,
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                                createBaseVNode(
                                                                    'span',
                                                                    _hoisted_8,
                                                                    toDisplayString(
                                                                        unref(
                                                                            page,
                                                                        ).url,
                                                                    ),
                                                                    1,
                                                                ),
                                                            ],
                                                        ),
                                                        createVNode(
                                                            CodeBlock_default,
                                                            {
                                                                code: JSON.stringify(
                                                                    (
                                                                        unref(
                                                                            page,
                                                                        )
                                                                            .layers ??
                                                                        []
                                                                    ).map(
                                                                        (
                                                                            layer,
                                                                            index,
                                                                        ) => ({
                                                                            level:
                                                                                index +
                                                                                1,
                                                                            component:
                                                                                layer.component,
                                                                            key: layer.key,
                                                                            url: layer.url,
                                                                            local:
                                                                                layer.local ??
                                                                                false,
                                                                        }),
                                                                    ),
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
export { Stacked_default as default };
