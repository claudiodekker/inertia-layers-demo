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
//#region resources/js/pages/Features/Layers/Wizard.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_3 = { class: 'space-y-4' };
var _hoisted_4 = { class: 'mb-3 flex items-center gap-2' };
//#endregion
//#region resources/js/pages/Features/Layers/Wizard.vue
var Wizard_default = /* @__PURE__ */ defineComponent({
    __name: 'Wizard',
    setup(__props) {
        const breadcrumbs = [{ title: 'Layers' }, { title: 'Swapping Layers' }];
        const page = usePage();
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), {
                            title: 'Swapping Layers',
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
                                                title: 'Swapping Layers',
                                                docs: 'the-basics/responses#layer-responses',
                                                controller:
                                                    'app/Http/Controllers/Feature/LayerController.php#L271',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[0] ||
                                                        (_cache[0] = [
                                                            createTextVNode(
                                                                " A layer's ",
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                'key',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                ' is its identity. A response whose key names a layer already open supersedes that layer where it stands — rewriting it rather than stacking another one, and closing anything sitting above it on the way. ',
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
                                                    title: 'A wizard in one modal',
                                                    badge: 'v3.7',
                                                },
                                                {
                                                    description: withCtx(() => [
                                                        ...(_cache[1] ||
                                                            (_cache[1] = [
                                                                createTextVNode(
                                                                    ' Three urls, one key, one layer. Walk the steps and watch the stack stay at one. ',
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
                                                                                            ).wizard.step(
                                                                                                'details',
                                                                                            ),
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                withCtx(
                                                                                                    () => [
                                                                                                        ...(_cache[2] ||
                                                                                                            (_cache[2] =
                                                                                                                [
                                                                                                                    createTextVNode(
                                                                                                                        'Start the wizard',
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
                                                                    CodeBlock_default,
                                                                    {
                                                                        code: "\n                                return Inertia::render('Features/Layers/WizardStep', [...])\n                                    ->layer(base: '/features/layers/wizard', key: 'wizard');\n                            ",
                                                                    },
                                                                ),
                                                                _cache[3] ||
                                                                    (_cache[3] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            ' Every step declares the same key, so stepping forward rewrites the modal in place. The address still moves, so back walks the steps in reverse. ',
                                                                            -1,
                                                                        )),
                                                                _cache[4] ||
                                                                    (_cache[4] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            [
                                                                                createTextVNode(
                                                                                    ' The step links carry ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    {
                                                                                        class: 'text-xs',
                                                                                    },
                                                                                    'view-transition',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ". A layer's content is captured as a boundary of its own, so the browser transitions the modal rather than folding the whole document into one snapshot — the page underneath never flickers. ",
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
                                                    title: 'Superseding a layer beneath',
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
                                                                            ' From inside the wizard you can open the help slideover. It carries a different key, so it stacks on top instead of replacing the wizard. ',
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            " Jumping to a step from inside that help slideover answers with the wizard's key. The wizard two levels down is rewritten and the help layer above it is closed on the way — a link four modals deep can name an earlier level and bring the stack back down to it. ",
                                                                        ),
                                                                        createBaseVNode(
                                                                            'p',
                                                                            null,
                                                                            ' An ordinary page response replaces the whole stack. That is how the "leave the wizard" link inside the modal navigates away from it. ',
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
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_4,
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
                                                                        ) => ({
                                                                            key: layer.key,
                                                                            component:
                                                                                layer.component,
                                                                            url: layer.url,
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
export { Wizard_default as default };
