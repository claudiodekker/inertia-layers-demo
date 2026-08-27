import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    M as createBlock,
    N as createCommentVNode,
    Nt as router,
    Ot as normalizeClass,
    P as createElementBlock,
    T as withModifiers,
    W as mergeProps,
    X as openBlock,
    a as head_default,
    ct as withCtx,
    i as form_default,
    j as createBaseVNode,
    jt as toDisplayString,
    s as link_default,
    u as useForm,
} from './dist-Dp9eE07h.js';
import { t as AppLayout_default } from './AppLayout-DIxPmul2.js';
import { t as CodeBlock_default } from './CodeBlock-DSuSNe7t.js';
import { t as Label_default } from './Label-DPBkFSJg.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
import { t as InputError_default } from './InputError-Bwuhj0w4.js';
import { t as Input_default } from './Input-HRcqQcYW.js';
import { t as contacts } from './contacts-a2Nxlx5b.js';
import {
    n as FeatureCard_default,
    t as FeatureHeader_default,
} from './FeatureHeader-Cuo4d4Sk.js';
import {
    a as submitUseForm,
    c as toggleFavorite,
    i as submitFormComponent,
    l as wayfinder,
    t as storeAccount,
} from './FormController-Bik6j2ce.js';
//#region resources/js/pages/Features/Forms/Wayfinder.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'space-y-10' };
var _hoisted_3 = { class: 'space-y-4' };
var _hoisted_4 = { class: 'grid gap-6 lg:grid-cols-3' };
var _hoisted_5 = { class: 'space-y-1' };
var _hoisted_6 = { class: 'flex items-center gap-2' };
var _hoisted_7 = {
    key: 0,
    class: 'text-sm text-green-600',
};
var _hoisted_8 = { class: 'space-y-1' };
var _hoisted_9 = { class: 'flex items-center gap-2' };
var _hoisted_10 = {
    key: 0,
    class: 'text-sm text-green-600',
};
var _hoisted_11 = { class: 'mt-3 flex flex-wrap gap-2' };
var _hoisted_12 = { class: 'space-y-4' };
var _hoisted_13 = { class: 'grid gap-6 lg:grid-cols-3' };
var _hoisted_14 = { class: 'space-y-1' };
var _hoisted_15 = { class: 'flex items-center gap-2' };
var _hoisted_16 = {
    key: 0,
    class: 'text-sm text-green-600',
};
var _hoisted_17 = { class: 'space-y-1' };
var _hoisted_18 = { class: 'flex items-center gap-2' };
var _hoisted_19 = {
    key: 0,
    class: 'text-sm text-green-600',
};
var _hoisted_20 = { class: 'mt-3 flex flex-wrap gap-2' };
var _hoisted_21 = { class: 'space-y-4' };
var _hoisted_22 = { class: 'grid gap-6 lg:grid-cols-3' };
var _hoisted_23 = { class: 'space-y-1' };
var _hoisted_24 = { class: 'flex items-center gap-2' };
var _hoisted_25 = {
    key: 0,
    class: 'text-sm text-green-600',
};
var _hoisted_26 = { class: 'space-y-1' };
var _hoisted_27 = { class: 'flex items-center gap-2' };
var _hoisted_28 = {
    key: 0,
    class: 'text-sm text-green-600',
};
var _hoisted_29 = { class: 'mt-3 flex flex-wrap gap-2' };
var _hoisted_30 = { class: 'space-y-4' };
var _hoisted_31 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_32 = { class: 'space-y-1' };
var _hoisted_33 = { class: 'flex items-center gap-2' };
var _hoisted_34 = {
    key: 0,
    class: 'text-sm text-green-600',
};
var _hoisted_35 = { class: 'space-y-4' };
var _hoisted_36 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_37 = { class: 'mt-3 flex flex-wrap gap-2' };
var _hoisted_38 = { class: 'mt-3 flex flex-wrap gap-2' };
var _hoisted_39 = { class: 'space-y-4' };
var _hoisted_40 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_41 = { class: 'space-y-1' };
var _hoisted_42 = {
    key: 0,
    class: 'text-sm text-red-600',
};
var _hoisted_43 = {
    key: 1,
    class: 'text-sm text-green-600',
};
var _hoisted_44 = { class: 'space-y-1' };
var _hoisted_45 = {
    key: 0,
    class: 'text-sm text-red-600',
};
var _hoisted_46 = { class: 'space-y-1' };
var _hoisted_47 = {
    key: 0,
    class: 'text-sm text-red-600',
};
var _hoisted_48 = { class: 'space-y-1' };
var _hoisted_49 = {
    key: 0,
    class: 'text-sm text-red-600',
};
var _hoisted_50 = { class: 'flex items-center gap-2' };
var _hoisted_51 = { class: 'space-y-1' };
var _hoisted_52 = {
    key: 0,
    class: 'text-sm text-red-600',
};
var _hoisted_53 = {
    key: 1,
    class: 'text-sm text-green-600',
};
var _hoisted_54 = { class: 'space-y-1' };
var _hoisted_55 = {
    key: 0,
    class: 'text-sm text-red-600',
};
var _hoisted_56 = { class: 'space-y-1' };
var _hoisted_57 = {
    key: 0,
    class: 'text-sm text-red-600',
};
var _hoisted_58 = { class: 'space-y-1' };
var _hoisted_59 = {
    key: 0,
    class: 'text-sm text-red-600',
};
var _hoisted_60 = { class: 'flex items-center gap-2' };
//#endregion
//#region resources/js/pages/Features/Forms/Wayfinder.vue
var Wayfinder_default = /* @__PURE__ */ defineComponent({
    __name: 'Wayfinder',
    props: {
        name: {},
        auth: {},
        sidebarOpen: { type: Boolean },
        sampleContact: {},
    },
    setup(__props) {
        const breadcrumbs = [{ title: 'Forms' }, { title: 'Wayfinder' }];
        const hardcodedForm = useForm('wayfinder-hardcoded', {
            name: '',
            email: '',
        });
        const actionForm = useForm('wayfinder-action', {
            name: '',
            email: '',
        });
        const namedForm = useForm('wayfinder-named', {
            name: '',
            email: '',
        });
        const precogForm = useForm({
            username: '',
            email: '',
            password: '',
            password_confirmation: '',
        }).withPrecognition(storeAccount());
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), {
                            title: 'Wayfinder',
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
                                                title: 'Wayfinder',
                                                docs: 'the-basics/routing#generating-urls',
                                                controller:
                                                    'app/Http/Controllers/Feature/FormController.php#L109',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[19] ||
                                                        (_cache[19] = [
                                                            createTextVNode(
                                                                " Wayfinder generates type-safe TypeScript functions from your Laravel routes. Each section compares hardcoded URLs with Wayfinder equivalents across Inertia's APIs. ",
                                                                -1,
                                                            ),
                                                        ])),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        createBaseVNode('div', _hoisted_2, [
                                            createBaseVNode('div', _hoisted_3, [
                                                _cache[28] ||
                                                    (_cache[28] =
                                                        createBaseVNode(
                                                            'div',
                                                            null,
                                                            [
                                                                createBaseVNode(
                                                                    'h2',
                                                                    {
                                                                        class: 'text-lg font-semibold tracking-tight',
                                                                    },
                                                                    ' Hardcoded URLs ',
                                                                ),
                                                                createBaseVNode(
                                                                    'p',
                                                                    {
                                                                        class: 'text-sm text-muted-foreground',
                                                                    },
                                                                    ' The traditional approach. Works, but fragile when routes change. ',
                                                                ),
                                                            ],
                                                            -1,
                                                        )),
                                                createBaseVNode(
                                                    'div',
                                                    _hoisted_4,
                                                    [
                                                        createVNode(
                                                            FeatureCard_default,
                                                            {
                                                                title: 'useForm',
                                                            },
                                                            {
                                                                default:
                                                                    withCtx(
                                                                        () => [
                                                                            createVNode(
                                                                                CodeBlock_default,
                                                                                {
                                                                                    code: "form.submit('post', '/features/forms/use-form')",
                                                                                },
                                                                            ),
                                                                            createBaseVNode(
                                                                                'form',
                                                                                {
                                                                                    class: 'mt-3 space-y-3',
                                                                                    onSubmit:
                                                                                        _cache[1] ||
                                                                                        (_cache[1] =
                                                                                            withModifiers(
                                                                                                (
                                                                                                    $event,
                                                                                                ) =>
                                                                                                    unref(
                                                                                                        hardcodedForm,
                                                                                                    ).submit(
                                                                                                        'post',
                                                                                                        '/features/forms/use-form',
                                                                                                        {
                                                                                                            preserveScroll: true,
                                                                                                            onSuccess:
                                                                                                                () =>
                                                                                                                    unref(
                                                                                                                        hardcodedForm,
                                                                                                                    ).defaults(),
                                                                                                        },
                                                                                                    ),
                                                                                                [
                                                                                                    'prevent',
                                                                                                ],
                                                                                            )),
                                                                                },
                                                                                [
                                                                                    createBaseVNode(
                                                                                        'div',
                                                                                        _hoisted_5,
                                                                                        [
                                                                                            createVNode(
                                                                                                unref(
                                                                                                    Label_default,
                                                                                                ),
                                                                                                {
                                                                                                    for: 'hc-name',
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        withCtx(
                                                                                                            () => [
                                                                                                                ...(_cache[20] ||
                                                                                                                    (_cache[20] =
                                                                                                                        [
                                                                                                                            createTextVNode(
                                                                                                                                'Name',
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
                                                                                                    Input_default,
                                                                                                ),
                                                                                                {
                                                                                                    id: 'hc-name',
                                                                                                    modelValue:
                                                                                                        unref(
                                                                                                            hardcodedForm,
                                                                                                        )
                                                                                                            .name,
                                                                                                    'onUpdate:modelValue':
                                                                                                        _cache[0] ||
                                                                                                        (_cache[0] =
                                                                                                            (
                                                                                                                $event,
                                                                                                            ) =>
                                                                                                                (unref(
                                                                                                                    hardcodedForm,
                                                                                                                ).name =
                                                                                                                    $event)),
                                                                                                    placeholder:
                                                                                                        'Name...',
                                                                                                },
                                                                                                null,
                                                                                                8,
                                                                                                [
                                                                                                    'modelValue',
                                                                                                ],
                                                                                            ),
                                                                                            createVNode(
                                                                                                InputError_default,
                                                                                                {
                                                                                                    message:
                                                                                                        unref(
                                                                                                            hardcodedForm,
                                                                                                        )
                                                                                                            .errors
                                                                                                            .name,
                                                                                                },
                                                                                                null,
                                                                                                8,
                                                                                                [
                                                                                                    'message',
                                                                                                ],
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                    createBaseVNode(
                                                                                        'div',
                                                                                        _hoisted_6,
                                                                                        [
                                                                                            createVNode(
                                                                                                unref(
                                                                                                    Button_default,
                                                                                                ),
                                                                                                {
                                                                                                    type: 'submit',
                                                                                                    size: 'sm',
                                                                                                    disabled:
                                                                                                        unref(
                                                                                                            hardcodedForm,
                                                                                                        )
                                                                                                            .processing,
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        withCtx(
                                                                                                            () => [
                                                                                                                ...(_cache[21] ||
                                                                                                                    (_cache[21] =
                                                                                                                        [
                                                                                                                            createTextVNode(
                                                                                                                                'Submit',
                                                                                                                                -1,
                                                                                                                            ),
                                                                                                                        ])),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 1,
                                                                                                },
                                                                                                8,
                                                                                                [
                                                                                                    'disabled',
                                                                                                ],
                                                                                            ),
                                                                                            unref(
                                                                                                hardcodedForm,
                                                                                            )
                                                                                                .recentlySuccessful
                                                                                                ? (openBlock(),
                                                                                                  createElementBlock(
                                                                                                      'span',
                                                                                                      _hoisted_7,
                                                                                                      'Saved!',
                                                                                                  ))
                                                                                                : createCommentVNode(
                                                                                                      '',
                                                                                                      true,
                                                                                                  ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                                32,
                                                                            ),
                                                                        ],
                                                                    ),
                                                                _: 1,
                                                            },
                                                        ),
                                                        createVNode(
                                                            FeatureCard_default,
                                                            { title: '<Form>' },
                                                            {
                                                                default:
                                                                    withCtx(
                                                                        () => [
                                                                            createVNode(
                                                                                CodeBlock_default,
                                                                                null,
                                                                                {
                                                                                    default:
                                                                                        withCtx(
                                                                                            () => [
                                                                                                ...(_cache[22] ||
                                                                                                    (_cache[22] =
                                                                                                        [
                                                                                                            createBaseVNode(
                                                                                                                'textarea',
                                                                                                                null,
                                                                                                                '                                <Form action="/features/forms/form-component"\n                                      method="post">\n                                ',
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
                                                                                    form_default,
                                                                                ),
                                                                                {
                                                                                    action: '/features/forms/form-component',
                                                                                    method: 'post',
                                                                                    'preserve-scroll':
                                                                                        '',
                                                                                    'set-defaults-on-success':
                                                                                        '',
                                                                                    class: 'mt-3 space-y-3',
                                                                                },
                                                                                {
                                                                                    default:
                                                                                        withCtx(
                                                                                            ({
                                                                                                errors,
                                                                                                processing,
                                                                                                recentlySuccessful,
                                                                                            }) => [
                                                                                                createBaseVNode(
                                                                                                    'div',
                                                                                                    _hoisted_8,
                                                                                                    [
                                                                                                        createVNode(
                                                                                                            unref(
                                                                                                                Label_default,
                                                                                                            ),
                                                                                                            {
                                                                                                                for: 'hc-fc-name',
                                                                                                            },
                                                                                                            {
                                                                                                                default:
                                                                                                                    withCtx(
                                                                                                                        () => [
                                                                                                                            ...(_cache[23] ||
                                                                                                                                (_cache[23] =
                                                                                                                                    [
                                                                                                                                        createTextVNode(
                                                                                                                                            'Name',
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
                                                                                                                Input_default,
                                                                                                            ),
                                                                                                            {
                                                                                                                id: 'hc-fc-name',
                                                                                                                name: 'name',
                                                                                                                placeholder:
                                                                                                                    'Name...',
                                                                                                            },
                                                                                                        ),
                                                                                                        createVNode(
                                                                                                            InputError_default,
                                                                                                            {
                                                                                                                message:
                                                                                                                    errors.name,
                                                                                                            },
                                                                                                            null,
                                                                                                            8,
                                                                                                            [
                                                                                                                'message',
                                                                                                            ],
                                                                                                        ),
                                                                                                    ],
                                                                                                ),
                                                                                                createBaseVNode(
                                                                                                    'div',
                                                                                                    _hoisted_9,
                                                                                                    [
                                                                                                        createVNode(
                                                                                                            unref(
                                                                                                                Button_default,
                                                                                                            ),
                                                                                                            {
                                                                                                                type: 'submit',
                                                                                                                size: 'sm',
                                                                                                                disabled:
                                                                                                                    processing,
                                                                                                            },
                                                                                                            {
                                                                                                                default:
                                                                                                                    withCtx(
                                                                                                                        () => [
                                                                                                                            ...(_cache[24] ||
                                                                                                                                (_cache[24] =
                                                                                                                                    [
                                                                                                                                        createTextVNode(
                                                                                                                                            'Submit',
                                                                                                                                            -1,
                                                                                                                                        ),
                                                                                                                                    ])),
                                                                                                                        ],
                                                                                                                    ),
                                                                                                                _: 1,
                                                                                                            },
                                                                                                            8,
                                                                                                            [
                                                                                                                'disabled',
                                                                                                            ],
                                                                                                        ),
                                                                                                        recentlySuccessful
                                                                                                            ? (openBlock(),
                                                                                                              createElementBlock(
                                                                                                                  'span',
                                                                                                                  _hoisted_10,
                                                                                                                  'Saved!',
                                                                                                              ))
                                                                                                            : createCommentVNode(
                                                                                                                  '',
                                                                                                                  true,
                                                                                                              ),
                                                                                                    ],
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                    _: 1,
                                                                                },
                                                                            ),
                                                                        ],
                                                                    ),
                                                                _: 1,
                                                            },
                                                        ),
                                                        createVNode(
                                                            FeatureCard_default,
                                                            {
                                                                title: 'router / <Link>',
                                                            },
                                                            {
                                                                default:
                                                                    withCtx(
                                                                        () => [
                                                                            createVNode(
                                                                                CodeBlock_default,
                                                                                null,
                                                                                {
                                                                                    default:
                                                                                        withCtx(
                                                                                            () => [
                                                                                                ...(_cache[25] ||
                                                                                                    (_cache[25] =
                                                                                                        [
                                                                                                            createBaseVNode(
                                                                                                                'textarea',
                                                                                                                null,
                                                                                                                "                                router.visit('/features/forms/wayfinder')\n                                router.post('/features/forms/optimistic-toggle/1', data)\n\n                                <Link href=\"/contacts\">\n                                ",
                                                                                                                -1,
                                                                                                            ),
                                                                                                        ])),
                                                                                            ],
                                                                                        ),
                                                                                    _: 1,
                                                                                },
                                                                            ),
                                                                            createBaseVNode(
                                                                                'div',
                                                                                _hoisted_11,
                                                                                [
                                                                                    createVNode(
                                                                                        unref(
                                                                                            Button_default,
                                                                                        ),
                                                                                        {
                                                                                            variant:
                                                                                                'outline',
                                                                                            size: 'sm',
                                                                                            onClick:
                                                                                                _cache[2] ||
                                                                                                (_cache[2] =
                                                                                                    (
                                                                                                        $event,
                                                                                                    ) =>
                                                                                                        unref(
                                                                                                            router,
                                                                                                        ).visit(
                                                                                                            '/features/forms/wayfinder',
                                                                                                            {
                                                                                                                preserveScroll: true,
                                                                                                            },
                                                                                                        )),
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                withCtx(
                                                                                                    () => [
                                                                                                        ...(_cache[26] ||
                                                                                                            (_cache[26] =
                                                                                                                [
                                                                                                                    createTextVNode(
                                                                                                                        ' router.visit() ',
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
                                                                                                                href: '/contacts',
                                                                                                            },
                                                                                                            {
                                                                                                                default:
                                                                                                                    withCtx(
                                                                                                                        () => [
                                                                                                                            ...(_cache[27] ||
                                                                                                                                (_cache[27] =
                                                                                                                                    [
                                                                                                                                        createTextVNode(
                                                                                                                                            'Contacts',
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
                                                                                            _: 1,
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        ],
                                                                    ),
                                                                _: 1,
                                                            },
                                                        ),
                                                    ],
                                                ),
                                            ]),
                                            createBaseVNode(
                                                'div',
                                                _hoisted_12,
                                                [
                                                    createBaseVNode(
                                                        'div',
                                                        null,
                                                        [
                                                            _cache[30] ||
                                                                (_cache[30] =
                                                                    createBaseVNode(
                                                                        'h2',
                                                                        {
                                                                            class: 'text-lg font-semibold tracking-tight',
                                                                        },
                                                                        ' Controller Actions ',
                                                                        -1,
                                                                    )),
                                                            _cache[31] ||
                                                                (_cache[31] =
                                                                    createBaseVNode(
                                                                        'p',
                                                                        {
                                                                            class: 'text-sm text-muted-foreground',
                                                                        },
                                                                        ' Import by controller method. Keeps frontend in sync with your PHP controllers. ',
                                                                        -1,
                                                                    )),
                                                            createVNode(
                                                                CodeBlock_default,
                                                                {
                                                                    class: 'mt-2',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                ...(_cache[29] ||
                                                                                    (_cache[29] =
                                                                                        [
                                                                                            createBaseVNode(
                                                                                                'textarea',
                                                                                                null,
                                                                                                '                                import { submitUseForm, toggleFavorite } from \'@/wayfinder/.../FormController\'\n\n                                submitUseForm()        // {"url":"/features/forms/use-form","method":"post"}\n                                submitUseForm.url()    // "/features/forms/use-form"\n                                toggleFavorite(1)      // {"url":"/features/forms/optimistic-toggle/1","method":"post"}\n                                toggleFavorite.url(1)  // "/features/forms/optimistic-toggle/1"\n                            ',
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
                                                    createBaseVNode(
                                                        'div',
                                                        _hoisted_13,
                                                        [
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: 'useForm',
                                                                    description:
                                                                        'Pass the action directly to submit(). Method and URL are extracted automatically.',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    {
                                                                                        code: 'form.submit(submitUseForm())',
                                                                                    },
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'form',
                                                                                    {
                                                                                        class: 'mt-3 space-y-3',
                                                                                        onSubmit:
                                                                                            _cache[4] ||
                                                                                            (_cache[4] =
                                                                                                withModifiers(
                                                                                                    (
                                                                                                        $event,
                                                                                                    ) =>
                                                                                                        unref(
                                                                                                            actionForm,
                                                                                                        ).submit(
                                                                                                            unref(
                                                                                                                submitUseForm,
                                                                                                            )(),
                                                                                                            {
                                                                                                                preserveScroll: true,
                                                                                                                onSuccess:
                                                                                                                    () =>
                                                                                                                        unref(
                                                                                                                            actionForm,
                                                                                                                        ).defaults(),
                                                                                                            },
                                                                                                        ),
                                                                                                    [
                                                                                                        'prevent',
                                                                                                    ],
                                                                                                )),
                                                                                    },
                                                                                    [
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_14,
                                                                                            [
                                                                                                createVNode(
                                                                                                    unref(
                                                                                                        Label_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        for: 'ac-name',
                                                                                                    },
                                                                                                    {
                                                                                                        default:
                                                                                                            withCtx(
                                                                                                                () => [
                                                                                                                    ...(_cache[32] ||
                                                                                                                        (_cache[32] =
                                                                                                                            [
                                                                                                                                createTextVNode(
                                                                                                                                    'Name',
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
                                                                                                        Input_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        id: 'ac-name',
                                                                                                        modelValue:
                                                                                                            unref(
                                                                                                                actionForm,
                                                                                                            )
                                                                                                                .name,
                                                                                                        'onUpdate:modelValue':
                                                                                                            _cache[3] ||
                                                                                                            (_cache[3] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    (unref(
                                                                                                                        actionForm,
                                                                                                                    ).name =
                                                                                                                        $event)),
                                                                                                        placeholder:
                                                                                                            'Name...',
                                                                                                    },
                                                                                                    null,
                                                                                                    8,
                                                                                                    [
                                                                                                        'modelValue',
                                                                                                    ],
                                                                                                ),
                                                                                                createVNode(
                                                                                                    InputError_default,
                                                                                                    {
                                                                                                        message:
                                                                                                            unref(
                                                                                                                actionForm,
                                                                                                            )
                                                                                                                .errors
                                                                                                                .name,
                                                                                                    },
                                                                                                    null,
                                                                                                    8,
                                                                                                    [
                                                                                                        'message',
                                                                                                    ],
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_15,
                                                                                            [
                                                                                                createVNode(
                                                                                                    unref(
                                                                                                        Button_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        type: 'submit',
                                                                                                        size: 'sm',
                                                                                                        disabled:
                                                                                                            unref(
                                                                                                                actionForm,
                                                                                                            )
                                                                                                                .processing,
                                                                                                    },
                                                                                                    {
                                                                                                        default:
                                                                                                            withCtx(
                                                                                                                () => [
                                                                                                                    ...(_cache[33] ||
                                                                                                                        (_cache[33] =
                                                                                                                            [
                                                                                                                                createTextVNode(
                                                                                                                                    'Submit',
                                                                                                                                    -1,
                                                                                                                                ),
                                                                                                                            ])),
                                                                                                                ],
                                                                                                            ),
                                                                                                        _: 1,
                                                                                                    },
                                                                                                    8,
                                                                                                    [
                                                                                                        'disabled',
                                                                                                    ],
                                                                                                ),
                                                                                                unref(
                                                                                                    actionForm,
                                                                                                )
                                                                                                    .recentlySuccessful
                                                                                                    ? (openBlock(),
                                                                                                      createElementBlock(
                                                                                                          'span',
                                                                                                          _hoisted_16,
                                                                                                          'Saved!',
                                                                                                      ))
                                                                                                    : createCommentVNode(
                                                                                                          '',
                                                                                                          true,
                                                                                                      ),
                                                                                            ],
                                                                                        ),
                                                                                    ],
                                                                                    32,
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: '<Form>',
                                                                    description:
                                                                        'The :action prop accepts the { url, method } object directly.',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    {
                                                                                        code: '<Form :action="submitFormComponent()">',
                                                                                    },
                                                                                ),
                                                                                createVNode(
                                                                                    unref(
                                                                                        form_default,
                                                                                    ),
                                                                                    {
                                                                                        action: unref(
                                                                                            submitFormComponent,
                                                                                        )(),
                                                                                        'preserve-scroll':
                                                                                            '',
                                                                                        'set-defaults-on-success':
                                                                                            '',
                                                                                        class: 'mt-3 space-y-3',
                                                                                    },
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                ({
                                                                                                    errors,
                                                                                                    processing,
                                                                                                    recentlySuccessful,
                                                                                                }) => [
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_17,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Label_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    for: 'ac-fc-name',
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[34] ||
                                                                                                                                    (_cache[34] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Name',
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
                                                                                                                    Input_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    id: 'ac-fc-name',
                                                                                                                    name: 'name',
                                                                                                                    placeholder:
                                                                                                                        'Name...',
                                                                                                                },
                                                                                                            ),
                                                                                                            createVNode(
                                                                                                                InputError_default,
                                                                                                                {
                                                                                                                    message:
                                                                                                                        errors.name,
                                                                                                                },
                                                                                                                null,
                                                                                                                8,
                                                                                                                [
                                                                                                                    'message',
                                                                                                                ],
                                                                                                            ),
                                                                                                        ],
                                                                                                    ),
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_18,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Button_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    type: 'submit',
                                                                                                                    size: 'sm',
                                                                                                                    disabled:
                                                                                                                        processing,
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[35] ||
                                                                                                                                    (_cache[35] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Submit',
                                                                                                                                                -1,
                                                                                                                                            ),
                                                                                                                                        ])),
                                                                                                                            ],
                                                                                                                        ),
                                                                                                                    _: 1,
                                                                                                                },
                                                                                                                8,
                                                                                                                [
                                                                                                                    'disabled',
                                                                                                                ],
                                                                                                            ),
                                                                                                            recentlySuccessful
                                                                                                                ? (openBlock(),
                                                                                                                  createElementBlock(
                                                                                                                      'span',
                                                                                                                      _hoisted_19,
                                                                                                                      'Saved!',
                                                                                                                  ))
                                                                                                                : createCommentVNode(
                                                                                                                      '',
                                                                                                                      true,
                                                                                                                  ),
                                                                                                        ],
                                                                                                    ),
                                                                                                ],
                                                                                            ),
                                                                                        _: 1,
                                                                                    },
                                                                                    8,
                                                                                    [
                                                                                        'action',
                                                                                    ],
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: 'router / <Link>',
                                                                    description:
                                                                        'router and Link both accept { url, method } objects.',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    null,
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                () => [
                                                                                                    ...(_cache[36] ||
                                                                                                        (_cache[36] =
                                                                                                            [
                                                                                                                createBaseVNode(
                                                                                                                    'textarea',
                                                                                                                    null,
                                                                                                                    '                                // Extracts method + URL from action\n                                router.visit(wayfinderAction())\n                                router.visit(toggleFavorite(contact))\n\n                                // Or use .url for string-only APIs\n                                router.post(toggleFavorite.url(contact))\n\n                                // Link also accepts object or string\n                                <Link :href="contacts.show(id)">\n                                <Link :href="contacts.index.url()">\n                                ',
                                                                                                                    -1,
                                                                                                                ),
                                                                                                            ])),
                                                                                                ],
                                                                                            ),
                                                                                        _: 1,
                                                                                    },
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'div',
                                                                                    _hoisted_20,
                                                                                    [
                                                                                        createVNode(
                                                                                            unref(
                                                                                                Button_default,
                                                                                            ),
                                                                                            {
                                                                                                variant:
                                                                                                    'outline',
                                                                                                size: 'sm',
                                                                                                onClick:
                                                                                                    _cache[5] ||
                                                                                                    (_cache[5] =
                                                                                                        (
                                                                                                            $event,
                                                                                                        ) =>
                                                                                                            unref(
                                                                                                                router,
                                                                                                            ).visit(
                                                                                                                unref(
                                                                                                                    wayfinder,
                                                                                                                )(),
                                                                                                                {
                                                                                                                    preserveScroll: true,
                                                                                                                },
                                                                                                            )),
                                                                                            },
                                                                                            {
                                                                                                default:
                                                                                                    withCtx(
                                                                                                        () => [
                                                                                                            ...(_cache[37] ||
                                                                                                                (_cache[37] =
                                                                                                                    [
                                                                                                                        createTextVNode(
                                                                                                                            ' router.visit() ',
                                                                                                                            -1,
                                                                                                                        ),
                                                                                                                    ])),
                                                                                                        ],
                                                                                                    ),
                                                                                                _: 1,
                                                                                            },
                                                                                        ),
                                                                                        __props.sampleContact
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
                                                                                                          _cache[6] ||
                                                                                                          (_cache[6] =
                                                                                                              (
                                                                                                                  $event,
                                                                                                              ) =>
                                                                                                                  unref(
                                                                                                                      router,
                                                                                                                  ).visit(
                                                                                                                      unref(
                                                                                                                          toggleFavorite,
                                                                                                                      )(
                                                                                                                          __props.sampleContact,
                                                                                                                      ),
                                                                                                                      {
                                                                                                                          preserveScroll: true,
                                                                                                                      },
                                                                                                                  )),
                                                                                                  },
                                                                                                  {
                                                                                                      default:
                                                                                                          withCtx(
                                                                                                              () => [
                                                                                                                  ...(_cache[38] ||
                                                                                                                      (_cache[38] =
                                                                                                                          [
                                                                                                                              createTextVNode(
                                                                                                                                  ' Toggle favorite ',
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
                                                                                        __props.sampleContact
                                                                                            ? (openBlock(),
                                                                                              createBlock(
                                                                                                  unref(
                                                                                                      Button_default,
                                                                                                  ),
                                                                                                  {
                                                                                                      key: 1,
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
                                                                                                                              contacts,
                                                                                                                          ).show(
                                                                                                                              __props
                                                                                                                                  .sampleContact
                                                                                                                                  .id,
                                                                                                                          ),
                                                                                                                      },
                                                                                                                      {
                                                                                                                          default:
                                                                                                                              withCtx(
                                                                                                                                  () => [
                                                                                                                                      createTextVNode(
                                                                                                                                          toDisplayString(
                                                                                                                                              __props
                                                                                                                                                  .sampleContact
                                                                                                                                                  .first_name,
                                                                                                                                          ),
                                                                                                                                          1,
                                                                                                                                      ),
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
                                                                                              ))
                                                                                            : createCommentVNode(
                                                                                                  '',
                                                                                                  true,
                                                                                              ),
                                                                                    ],
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ],
                                                    ),
                                                ],
                                            ),
                                            createBaseVNode(
                                                'div',
                                                _hoisted_21,
                                                [
                                                    createBaseVNode(
                                                        'div',
                                                        null,
                                                        [
                                                            _cache[40] ||
                                                                (_cache[40] =
                                                                    createBaseVNode(
                                                                        'h2',
                                                                        {
                                                                            class: 'text-lg font-semibold tracking-tight',
                                                                        },
                                                                        ' Named Routes ',
                                                                        -1,
                                                                    )),
                                                            _cache[41] ||
                                                                (_cache[41] =
                                                                    createBaseVNode(
                                                                        'p',
                                                                        {
                                                                            class: 'text-sm text-muted-foreground',
                                                                        },
                                                                        ' Import by route name. Mirrors your Laravel route names exactly. ',
                                                                        -1,
                                                                    )),
                                                            createVNode(
                                                                CodeBlock_default,
                                                                {
                                                                    class: 'mt-2',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                ...(_cache[39] ||
                                                                                    (_cache[39] =
                                                                                        [
                                                                                            createBaseVNode(
                                                                                                'textarea',
                                                                                                null,
                                                                                                '                                import contacts from \'@/wayfinder/routes/contacts\'\n\n                                contacts.index()     // {"url":"/contacts","method":"get"}\n                                contacts.show(1)     // {"url":"/contacts/1","method":"get"}\n                                contacts.show.url(1) // "/contacts/1"\n                            ',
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
                                                    createBaseVNode(
                                                        'div',
                                                        _hoisted_22,
                                                        [
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: 'useForm',
                                                                    description:
                                                                        'Named route actions work exactly the same as controller actions.',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    {
                                                                                        code: 'form.submit(submitUseForm())',
                                                                                    },
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'form',
                                                                                    {
                                                                                        class: 'mt-3 space-y-3',
                                                                                        onSubmit:
                                                                                            _cache[8] ||
                                                                                            (_cache[8] =
                                                                                                withModifiers(
                                                                                                    (
                                                                                                        $event,
                                                                                                    ) =>
                                                                                                        unref(
                                                                                                            namedForm,
                                                                                                        ).submit(
                                                                                                            unref(
                                                                                                                submitUseForm,
                                                                                                            )(),
                                                                                                            {
                                                                                                                preserveScroll: true,
                                                                                                                onSuccess:
                                                                                                                    () =>
                                                                                                                        unref(
                                                                                                                            namedForm,
                                                                                                                        ).defaults(),
                                                                                                            },
                                                                                                        ),
                                                                                                    [
                                                                                                        'prevent',
                                                                                                    ],
                                                                                                )),
                                                                                    },
                                                                                    [
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_23,
                                                                                            [
                                                                                                createVNode(
                                                                                                    unref(
                                                                                                        Label_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        for: 'nr-name',
                                                                                                    },
                                                                                                    {
                                                                                                        default:
                                                                                                            withCtx(
                                                                                                                () => [
                                                                                                                    ...(_cache[42] ||
                                                                                                                        (_cache[42] =
                                                                                                                            [
                                                                                                                                createTextVNode(
                                                                                                                                    'Name',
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
                                                                                                        Input_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        id: 'nr-name',
                                                                                                        modelValue:
                                                                                                            unref(
                                                                                                                namedForm,
                                                                                                            )
                                                                                                                .name,
                                                                                                        'onUpdate:modelValue':
                                                                                                            _cache[7] ||
                                                                                                            (_cache[7] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    (unref(
                                                                                                                        namedForm,
                                                                                                                    ).name =
                                                                                                                        $event)),
                                                                                                        placeholder:
                                                                                                            'Name...',
                                                                                                    },
                                                                                                    null,
                                                                                                    8,
                                                                                                    [
                                                                                                        'modelValue',
                                                                                                    ],
                                                                                                ),
                                                                                                createVNode(
                                                                                                    InputError_default,
                                                                                                    {
                                                                                                        message:
                                                                                                            unref(
                                                                                                                namedForm,
                                                                                                            )
                                                                                                                .errors
                                                                                                                .name,
                                                                                                    },
                                                                                                    null,
                                                                                                    8,
                                                                                                    [
                                                                                                        'message',
                                                                                                    ],
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_24,
                                                                                            [
                                                                                                createVNode(
                                                                                                    unref(
                                                                                                        Button_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        type: 'submit',
                                                                                                        size: 'sm',
                                                                                                        disabled:
                                                                                                            unref(
                                                                                                                namedForm,
                                                                                                            )
                                                                                                                .processing,
                                                                                                    },
                                                                                                    {
                                                                                                        default:
                                                                                                            withCtx(
                                                                                                                () => [
                                                                                                                    ...(_cache[43] ||
                                                                                                                        (_cache[43] =
                                                                                                                            [
                                                                                                                                createTextVNode(
                                                                                                                                    'Submit',
                                                                                                                                    -1,
                                                                                                                                ),
                                                                                                                            ])),
                                                                                                                ],
                                                                                                            ),
                                                                                                        _: 1,
                                                                                                    },
                                                                                                    8,
                                                                                                    [
                                                                                                        'disabled',
                                                                                                    ],
                                                                                                ),
                                                                                                unref(
                                                                                                    namedForm,
                                                                                                )
                                                                                                    .recentlySuccessful
                                                                                                    ? (openBlock(),
                                                                                                      createElementBlock(
                                                                                                          'span',
                                                                                                          _hoisted_25,
                                                                                                          'Saved!',
                                                                                                      ))
                                                                                                    : createCommentVNode(
                                                                                                          '',
                                                                                                          true,
                                                                                                      ),
                                                                                            ],
                                                                                        ),
                                                                                    ],
                                                                                    32,
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: '<Form>',
                                                                    description:
                                                                        'Pass the named route action directly to :action.',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    {
                                                                                        code: '<Form :action="submitFormComponent()">',
                                                                                    },
                                                                                ),
                                                                                createVNode(
                                                                                    unref(
                                                                                        form_default,
                                                                                    ),
                                                                                    {
                                                                                        action: unref(
                                                                                            submitFormComponent,
                                                                                        )(),
                                                                                        'preserve-scroll':
                                                                                            '',
                                                                                        'set-defaults-on-success':
                                                                                            '',
                                                                                        class: 'mt-3 space-y-3',
                                                                                    },
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                ({
                                                                                                    errors,
                                                                                                    processing,
                                                                                                    recentlySuccessful,
                                                                                                }) => [
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_26,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Label_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    for: 'nr-fc-name',
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[44] ||
                                                                                                                                    (_cache[44] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Name',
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
                                                                                                                    Input_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    id: 'nr-fc-name',
                                                                                                                    name: 'name',
                                                                                                                    placeholder:
                                                                                                                        'Name...',
                                                                                                                },
                                                                                                            ),
                                                                                                            createVNode(
                                                                                                                InputError_default,
                                                                                                                {
                                                                                                                    message:
                                                                                                                        errors.name,
                                                                                                                },
                                                                                                                null,
                                                                                                                8,
                                                                                                                [
                                                                                                                    'message',
                                                                                                                ],
                                                                                                            ),
                                                                                                        ],
                                                                                                    ),
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_27,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Button_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    type: 'submit',
                                                                                                                    size: 'sm',
                                                                                                                    disabled:
                                                                                                                        processing,
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[45] ||
                                                                                                                                    (_cache[45] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Submit',
                                                                                                                                                -1,
                                                                                                                                            ),
                                                                                                                                        ])),
                                                                                                                            ],
                                                                                                                        ),
                                                                                                                    _: 1,
                                                                                                                },
                                                                                                                8,
                                                                                                                [
                                                                                                                    'disabled',
                                                                                                                ],
                                                                                                            ),
                                                                                                            recentlySuccessful
                                                                                                                ? (openBlock(),
                                                                                                                  createElementBlock(
                                                                                                                      'span',
                                                                                                                      _hoisted_28,
                                                                                                                      'Saved!',
                                                                                                                  ))
                                                                                                                : createCommentVNode(
                                                                                                                      '',
                                                                                                                      true,
                                                                                                                  ),
                                                                                                        ],
                                                                                                    ),
                                                                                                ],
                                                                                            ),
                                                                                        _: 1,
                                                                                    },
                                                                                    8,
                                                                                    [
                                                                                        'action',
                                                                                    ],
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: 'router / <Link>',
                                                                    description:
                                                                        'Use named routes for navigation and programmatic visits.',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    null,
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                () => [
                                                                                                    ...(_cache[46] ||
                                                                                                        (_cache[46] =
                                                                                                            [
                                                                                                                createBaseVNode(
                                                                                                                    'textarea',
                                                                                                                    null,
                                                                                                                    '                                router.visit(contacts.index())\n                                router.visit(contacts.destroy(id))\n                                router.prefetch(contacts.show(id))\n\n                                <Link :href="contacts.create()">\n                                ',
                                                                                                                    -1,
                                                                                                                ),
                                                                                                            ])),
                                                                                                ],
                                                                                            ),
                                                                                        _: 1,
                                                                                    },
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'div',
                                                                                    _hoisted_29,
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
                                                                                                                        contacts,
                                                                                                                    ).index(),
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[47] ||
                                                                                                                                    (_cache[47] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'All contacts',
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
                                                                                                                        contacts,
                                                                                                                    ).create(),
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[48] ||
                                                                                                                                    (_cache[48] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Create contact',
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
                                                                                        __props.sampleContact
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
                                                                                                                              contacts,
                                                                                                                          ).edit(
                                                                                                                              __props
                                                                                                                                  .sampleContact
                                                                                                                                  .id,
                                                                                                                          ),
                                                                                                                      },
                                                                                                                      {
                                                                                                                          default:
                                                                                                                              withCtx(
                                                                                                                                  () => [
                                                                                                                                      createTextVNode(
                                                                                                                                          ' Edit ' +
                                                                                                                                              toDisplayString(
                                                                                                                                                  __props
                                                                                                                                                      .sampleContact
                                                                                                                                                      .first_name,
                                                                                                                                              ),
                                                                                                                                          1,
                                                                                                                                      ),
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
                                                                                              ))
                                                                                            : createCommentVNode(
                                                                                                  '',
                                                                                                  true,
                                                                                              ),
                                                                                    ],
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ],
                                                    ),
                                                ],
                                            ),
                                            createBaseVNode(
                                                'div',
                                                _hoisted_30,
                                                [
                                                    createBaseVNode(
                                                        'div',
                                                        null,
                                                        [
                                                            _cache[50] ||
                                                                (_cache[50] =
                                                                    createBaseVNode(
                                                                        'h2',
                                                                        {
                                                                            class: 'text-lg font-semibold tracking-tight',
                                                                        },
                                                                        ' Conventional Forms ',
                                                                        -1,
                                                                    )),
                                                            _cache[51] ||
                                                                (_cache[51] =
                                                                    createBaseVNode(
                                                                        'p',
                                                                        {
                                                                            class: 'text-sm text-muted-foreground',
                                                                        },
                                                                        [
                                                                            createTextVNode(
                                                                                ' The ',
                                                                            ),
                                                                            createBaseVNode(
                                                                                'code',
                                                                                {
                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                },
                                                                                '.form()',
                                                                            ),
                                                                            createTextVNode(
                                                                                ' method returns ',
                                                                            ),
                                                                            createBaseVNode(
                                                                                'code',
                                                                                {
                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                },
                                                                                toDisplayString(
                                                                                    '{ action, method }',
                                                                                ),
                                                                            ),
                                                                            createTextVNode(
                                                                                ' for use with ',
                                                                            ),
                                                                            createBaseVNode(
                                                                                'code',
                                                                                {
                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                },
                                                                                'v-bind',
                                                                            ),
                                                                            createTextVNode(
                                                                                ' on the ',
                                                                            ),
                                                                            createBaseVNode(
                                                                                'code',
                                                                                {
                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                },
                                                                                '<Form>',
                                                                            ),
                                                                            createTextVNode(
                                                                                ' component. ',
                                                                            ),
                                                                        ],
                                                                        -1,
                                                                    )),
                                                            createVNode(
                                                                CodeBlock_default,
                                                                {
                                                                    class: 'mt-2',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                ...(_cache[49] ||
                                                                                    (_cache[49] =
                                                                                        [
                                                                                            createBaseVNode(
                                                                                                'textarea',
                                                                                                null,
                                                                                                '                                import { submitFormComponent, toggleFavorite } from \'@/wayfinder/.../FormController\'\n\n                                submitFormComponent.form()  // {"action":"/features/forms/form-component","method":"post"}\n                                toggleFavorite.form(1)      // {"action":"/features/forms/optimistic-toggle/1","method":"post"}\n                            ',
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
                                                    createBaseVNode(
                                                        'div',
                                                        _hoisted_31,
                                                        [
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: 'v-bind with .form()',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    {
                                                                                        code: '<Form v-bind="submitFormComponent.form()">',
                                                                                    },
                                                                                ),
                                                                                createVNode(
                                                                                    unref(
                                                                                        form_default,
                                                                                    ),
                                                                                    mergeProps(
                                                                                        unref(
                                                                                            submitFormComponent,
                                                                                        ).form(),
                                                                                        {
                                                                                            'preserve-scroll':
                                                                                                '',
                                                                                            'set-defaults-on-success':
                                                                                                '',
                                                                                            class: 'mt-3 space-y-3',
                                                                                        },
                                                                                    ),
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                ({
                                                                                                    errors,
                                                                                                    processing,
                                                                                                    recentlySuccessful,
                                                                                                }) => [
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_32,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Label_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    for: 'cf-name',
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[52] ||
                                                                                                                                    (_cache[52] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Name',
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
                                                                                                                    Input_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    id: 'cf-name',
                                                                                                                    name: 'name',
                                                                                                                    placeholder:
                                                                                                                        'Name...',
                                                                                                                },
                                                                                                            ),
                                                                                                            createVNode(
                                                                                                                InputError_default,
                                                                                                                {
                                                                                                                    message:
                                                                                                                        errors.name,
                                                                                                                },
                                                                                                                null,
                                                                                                                8,
                                                                                                                [
                                                                                                                    'message',
                                                                                                                ],
                                                                                                            ),
                                                                                                        ],
                                                                                                    ),
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_33,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Button_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    type: 'submit',
                                                                                                                    size: 'sm',
                                                                                                                    disabled:
                                                                                                                        processing,
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[53] ||
                                                                                                                                    (_cache[53] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Submit',
                                                                                                                                                -1,
                                                                                                                                            ),
                                                                                                                                        ])),
                                                                                                                            ],
                                                                                                                        ),
                                                                                                                    _: 1,
                                                                                                                },
                                                                                                                8,
                                                                                                                [
                                                                                                                    'disabled',
                                                                                                                ],
                                                                                                            ),
                                                                                                            recentlySuccessful
                                                                                                                ? (openBlock(),
                                                                                                                  createElementBlock(
                                                                                                                      'span',
                                                                                                                      _hoisted_34,
                                                                                                                      'Saved!',
                                                                                                                  ))
                                                                                                                : createCommentVNode(
                                                                                                                      '',
                                                                                                                      true,
                                                                                                                  ),
                                                                                                        ],
                                                                                                    ),
                                                                                                ],
                                                                                            ),
                                                                                        _: 1,
                                                                                    },
                                                                                    16,
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: 'With route parameters',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    null,
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                () => [
                                                                                                    ...(_cache[54] ||
                                                                                                        (_cache[54] =
                                                                                                            [
                                                                                                                createBaseVNode(
                                                                                                                    'textarea',
                                                                                                                    null,
                                                                                                                    '                                // Positional\n                                toggleFavorite.form(1)\n                                // {"action":"/features/forms/optimistic-toggle/1","method":"post"}\n\n                                // Named\n                                toggleFavorite.form({ contact: 1 })\n                                // {"action":"/features/forms/optimistic-toggle/1","method":"post"}\n\n                                // Model object\n                                toggleFavorite.form({ id: 1 })\n                                // {"action":"/features/forms/optimistic-toggle/1","method":"post"}\n                                ',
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
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ],
                                                    ),
                                                ],
                                            ),
                                            createBaseVNode(
                                                'div',
                                                _hoisted_35,
                                                [
                                                    _cache[60] ||
                                                        (_cache[60] =
                                                            createBaseVNode(
                                                                'div',
                                                                null,
                                                                [
                                                                    createBaseVNode(
                                                                        'h2',
                                                                        {
                                                                            class: 'text-lg font-semibold tracking-tight',
                                                                        },
                                                                        ' Query Parameters ',
                                                                    ),
                                                                    createBaseVNode(
                                                                        'p',
                                                                        {
                                                                            class: 'text-sm text-muted-foreground',
                                                                        },
                                                                        ' Append or merge query params on any Wayfinder route. ',
                                                                    ),
                                                                ],
                                                                -1,
                                                            )),
                                                    createBaseVNode(
                                                        'div',
                                                        _hoisted_36,
                                                        [
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: 'query',
                                                                    description:
                                                                        'Sets query parameters on the generated URL.',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    null,
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                () => [
                                                                                                    ...(_cache[55] ||
                                                                                                        (_cache[55] =
                                                                                                            [
                                                                                                                createBaseVNode(
                                                                                                                    'textarea',
                                                                                                                    null,
                                                                                                                    '                                contacts.index({ query: { search: \'Jane\', page: 2 } })\n                                // {"url":"/contacts?search=Jane&page=2","method":"get"}\n\n                                toggleFavorite(1, { query: { notify: true } })\n                                // {"url":"/features/forms/optimistic-toggle/1?notify=true","method":"post"}\n                                ',
                                                                                                                    -1,
                                                                                                                ),
                                                                                                            ])),
                                                                                                ],
                                                                                            ),
                                                                                        _: 1,
                                                                                    },
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'div',
                                                                                    _hoisted_37,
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
                                                                                                                        contacts,
                                                                                                                    ).index(
                                                                                                                        {
                                                                                                                            query: {
                                                                                                                                search: 'Jane',
                                                                                                                            },
                                                                                                                        },
                                                                                                                    ),
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[56] ||
                                                                                                                                    (_cache[56] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                ' Search "Jane" ',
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
                                                                                                                        contacts,
                                                                                                                    ).index(
                                                                                                                        {
                                                                                                                            query: {
                                                                                                                                favorite: true,
                                                                                                                            },
                                                                                                                        },
                                                                                                                    ),
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[57] ||
                                                                                                                                    (_cache[57] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                ' Favorites only ',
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
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: 'mergeQuery',
                                                                    description:
                                                                        'Merges with current URL params. Pass null to remove a param.',
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    null,
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                () => [
                                                                                                    ...(_cache[58] ||
                                                                                                        (_cache[58] =
                                                                                                            [
                                                                                                                createBaseVNode(
                                                                                                                    'textarea',
                                                                                                                    null,
                                                                                                                    '                                // Adds page=2 to current URL params\n                                contacts.index({ mergeQuery: { page: 2 } })\n                                // {"url":"/contacts?page=2","method":"get"}\n\n                                // Removes sort from current URL params\n                                contacts.index({ mergeQuery: { sort: null } })\n                                // {"url":"/contacts","method":"get"}\n                                ',
                                                                                                                    -1,
                                                                                                                ),
                                                                                                            ])),
                                                                                                ],
                                                                                            ),
                                                                                        _: 1,
                                                                                    },
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'div',
                                                                                    _hoisted_38,
                                                                                    [
                                                                                        createVNode(
                                                                                            unref(
                                                                                                Button_default,
                                                                                            ),
                                                                                            {
                                                                                                variant:
                                                                                                    'outline',
                                                                                                size: 'sm',
                                                                                                onClick:
                                                                                                    _cache[9] ||
                                                                                                    (_cache[9] =
                                                                                                        (
                                                                                                            $event,
                                                                                                        ) =>
                                                                                                            unref(
                                                                                                                router,
                                                                                                            ).visit(
                                                                                                                unref(
                                                                                                                    contacts,
                                                                                                                ).index(
                                                                                                                    {
                                                                                                                        mergeQuery:
                                                                                                                            {
                                                                                                                                page: 2,
                                                                                                                            },
                                                                                                                    },
                                                                                                                ),
                                                                                                                {
                                                                                                                    preserveState: true,
                                                                                                                    preserveScroll: true,
                                                                                                                },
                                                                                                            )),
                                                                                            },
                                                                                            {
                                                                                                default:
                                                                                                    withCtx(
                                                                                                        () => [
                                                                                                            ...(_cache[59] ||
                                                                                                                (_cache[59] =
                                                                                                                    [
                                                                                                                        createTextVNode(
                                                                                                                            ' Merge page=2 ',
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
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ],
                                                    ),
                                                ],
                                            ),
                                            createBaseVNode(
                                                'div',
                                                _hoisted_39,
                                                [
                                                    _cache[73] ||
                                                        (_cache[73] =
                                                            createBaseVNode(
                                                                'div',
                                                                null,
                                                                [
                                                                    createBaseVNode(
                                                                        'h2',
                                                                        {
                                                                            class: 'text-lg font-semibold tracking-tight',
                                                                        },
                                                                        ' Precognition ',
                                                                    ),
                                                                    createBaseVNode(
                                                                        'p',
                                                                        {
                                                                            class: 'text-sm text-muted-foreground',
                                                                        },
                                                                        [
                                                                            createTextVNode(
                                                                                ' Real-time server-side validation. Pass the Wayfinder URL to ',
                                                                            ),
                                                                            createBaseVNode(
                                                                                'code',
                                                                                {
                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                },
                                                                                'useForm',
                                                                            ),
                                                                            createTextVNode(
                                                                                ' or the ',
                                                                            ),
                                                                            createBaseVNode(
                                                                                'code',
                                                                                {
                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                },
                                                                                '<Form>',
                                                                            ),
                                                                            createTextVNode(
                                                                                ' component. The route must use the ',
                                                                            ),
                                                                            createBaseVNode(
                                                                                'code',
                                                                                {
                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                },
                                                                                'precognitive',
                                                                            ),
                                                                            createTextVNode(
                                                                                ' middleware. ',
                                                                            ),
                                                                        ],
                                                                    ),
                                                                ],
                                                                -1,
                                                            )),
                                                    createBaseVNode(
                                                        'div',
                                                        _hoisted_40,
                                                        [
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: 'useForm + Precognition',
                                                                },
                                                                {
                                                                    description:
                                                                        withCtx(
                                                                            () => [
                                                                                ...(_cache[61] ||
                                                                                    (_cache[61] =
                                                                                        [
                                                                                            createTextVNode(
                                                                                                ' Chain ',
                                                                                                -1,
                                                                                            ),
                                                                                            createBaseVNode(
                                                                                                'code',
                                                                                                {
                                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                                },
                                                                                                '.withPrecognition()',
                                                                                                -1,
                                                                                            ),
                                                                                            createTextVNode(
                                                                                                ' on ',
                                                                                                -1,
                                                                                            ),
                                                                                            createBaseVNode(
                                                                                                'code',
                                                                                                {
                                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                                },
                                                                                                'useForm',
                                                                                                -1,
                                                                                            ),
                                                                                            createTextVNode(
                                                                                                ' and pass a Wayfinder route directly. ',
                                                                                                -1,
                                                                                            ),
                                                                                        ])),
                                                                            ],
                                                                        ),
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    null,
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                () => [
                                                                                                    ...(_cache[62] ||
                                                                                                        (_cache[62] =
                                                                                                            [
                                                                                                                createBaseVNode(
                                                                                                                    'textarea',
                                                                                                                    null,
                                                                                                                    "                                const form = useForm({\n                                    username: '', email: '', ...\n                                }).withPrecognition(storeAccount())\n\n                                // Validate on field change\n                                @change=\"form.validate('username')\"\n\n                                // Check field status\n                                form.valid('username')\n                                form.invalid('username')\n                                ",
                                                                                                                    -1,
                                                                                                                ),
                                                                                                            ])),
                                                                                                ],
                                                                                            ),
                                                                                        _: 1,
                                                                                    },
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'form',
                                                                                    {
                                                                                        class: 'mt-3 space-y-3',
                                                                                        onSubmit:
                                                                                            _cache[18] ||
                                                                                            (_cache[18] =
                                                                                                withModifiers(
                                                                                                    (
                                                                                                        $event,
                                                                                                    ) =>
                                                                                                        unref(
                                                                                                            precogForm,
                                                                                                        ).submit(),
                                                                                                    [
                                                                                                        'prevent',
                                                                                                    ],
                                                                                                )),
                                                                                    },
                                                                                    [
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_41,
                                                                                            [
                                                                                                createVNode(
                                                                                                    unref(
                                                                                                        Label_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        for: 'pc-username',
                                                                                                    },
                                                                                                    {
                                                                                                        default:
                                                                                                            withCtx(
                                                                                                                () => [
                                                                                                                    ...(_cache[63] ||
                                                                                                                        (_cache[63] =
                                                                                                                            [
                                                                                                                                createTextVNode(
                                                                                                                                    'Username',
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
                                                                                                        Input_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        id: 'pc-username',
                                                                                                        modelValue:
                                                                                                            unref(
                                                                                                                precogForm,
                                                                                                            )
                                                                                                                .username,
                                                                                                        'onUpdate:modelValue':
                                                                                                            _cache[10] ||
                                                                                                            (_cache[10] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    (unref(
                                                                                                                        precogForm,
                                                                                                                    ).username =
                                                                                                                        $event)),
                                                                                                        onChange:
                                                                                                            _cache[11] ||
                                                                                                            (_cache[11] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    unref(
                                                                                                                        precogForm,
                                                                                                                    ).validate(
                                                                                                                        'username',
                                                                                                                    )),
                                                                                                        class: normalizeClass(
                                                                                                            {
                                                                                                                'border-green-500':
                                                                                                                    unref(
                                                                                                                        precogForm,
                                                                                                                    ).valid(
                                                                                                                        'username',
                                                                                                                    ),
                                                                                                                'border-red-500':
                                                                                                                    unref(
                                                                                                                        precogForm,
                                                                                                                    ).invalid(
                                                                                                                        'username',
                                                                                                                    ),
                                                                                                            },
                                                                                                        ),
                                                                                                        placeholder:
                                                                                                            '3-20 chars, letters/numbers/dashes',
                                                                                                    },
                                                                                                    null,
                                                                                                    8,
                                                                                                    [
                                                                                                        'modelValue',
                                                                                                        'class',
                                                                                                    ],
                                                                                                ),
                                                                                                unref(
                                                                                                    precogForm,
                                                                                                ).invalid(
                                                                                                    'username',
                                                                                                )
                                                                                                    ? (openBlock(),
                                                                                                      createElementBlock(
                                                                                                          'p',
                                                                                                          _hoisted_42,
                                                                                                          toDisplayString(
                                                                                                              unref(
                                                                                                                  precogForm,
                                                                                                              )
                                                                                                                  .errors
                                                                                                                  .username,
                                                                                                          ),
                                                                                                          1,
                                                                                                      ))
                                                                                                    : unref(
                                                                                                            precogForm,
                                                                                                        ).valid(
                                                                                                            'username',
                                                                                                        )
                                                                                                      ? (openBlock(),
                                                                                                        createElementBlock(
                                                                                                            'p',
                                                                                                            _hoisted_43,
                                                                                                            ' Available! ',
                                                                                                        ))
                                                                                                      : createCommentVNode(
                                                                                                            '',
                                                                                                            true,
                                                                                                        ),
                                                                                            ],
                                                                                        ),
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_44,
                                                                                            [
                                                                                                createVNode(
                                                                                                    unref(
                                                                                                        Label_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        for: 'pc-email',
                                                                                                    },
                                                                                                    {
                                                                                                        default:
                                                                                                            withCtx(
                                                                                                                () => [
                                                                                                                    ...(_cache[64] ||
                                                                                                                        (_cache[64] =
                                                                                                                            [
                                                                                                                                createTextVNode(
                                                                                                                                    'Email',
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
                                                                                                        Input_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        id: 'pc-email',
                                                                                                        modelValue:
                                                                                                            unref(
                                                                                                                precogForm,
                                                                                                            )
                                                                                                                .email,
                                                                                                        'onUpdate:modelValue':
                                                                                                            _cache[12] ||
                                                                                                            (_cache[12] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    (unref(
                                                                                                                        precogForm,
                                                                                                                    ).email =
                                                                                                                        $event)),
                                                                                                        type: 'text',
                                                                                                        onChange:
                                                                                                            _cache[13] ||
                                                                                                            (_cache[13] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    unref(
                                                                                                                        precogForm,
                                                                                                                    ).validate(
                                                                                                                        'email',
                                                                                                                    )),
                                                                                                        class: normalizeClass(
                                                                                                            {
                                                                                                                'border-green-500':
                                                                                                                    unref(
                                                                                                                        precogForm,
                                                                                                                    ).valid(
                                                                                                                        'email',
                                                                                                                    ),
                                                                                                                'border-red-500':
                                                                                                                    unref(
                                                                                                                        precogForm,
                                                                                                                    ).invalid(
                                                                                                                        'email',
                                                                                                                    ),
                                                                                                            },
                                                                                                        ),
                                                                                                        placeholder:
                                                                                                            'user@example.com',
                                                                                                    },
                                                                                                    null,
                                                                                                    8,
                                                                                                    [
                                                                                                        'modelValue',
                                                                                                        'class',
                                                                                                    ],
                                                                                                ),
                                                                                                unref(
                                                                                                    precogForm,
                                                                                                ).invalid(
                                                                                                    'email',
                                                                                                )
                                                                                                    ? (openBlock(),
                                                                                                      createElementBlock(
                                                                                                          'p',
                                                                                                          _hoisted_45,
                                                                                                          toDisplayString(
                                                                                                              unref(
                                                                                                                  precogForm,
                                                                                                              )
                                                                                                                  .errors
                                                                                                                  .email,
                                                                                                          ),
                                                                                                          1,
                                                                                                      ))
                                                                                                    : createCommentVNode(
                                                                                                          '',
                                                                                                          true,
                                                                                                      ),
                                                                                            ],
                                                                                        ),
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_46,
                                                                                            [
                                                                                                createVNode(
                                                                                                    unref(
                                                                                                        Label_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        for: 'pc-password',
                                                                                                    },
                                                                                                    {
                                                                                                        default:
                                                                                                            withCtx(
                                                                                                                () => [
                                                                                                                    ...(_cache[65] ||
                                                                                                                        (_cache[65] =
                                                                                                                            [
                                                                                                                                createTextVNode(
                                                                                                                                    'Password',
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
                                                                                                        Input_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        id: 'pc-password',
                                                                                                        modelValue:
                                                                                                            unref(
                                                                                                                precogForm,
                                                                                                            )
                                                                                                                .password,
                                                                                                        'onUpdate:modelValue':
                                                                                                            _cache[14] ||
                                                                                                            (_cache[14] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    (unref(
                                                                                                                        precogForm,
                                                                                                                    ).password =
                                                                                                                        $event)),
                                                                                                        type: 'password',
                                                                                                        onChange:
                                                                                                            _cache[15] ||
                                                                                                            (_cache[15] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    unref(
                                                                                                                        precogForm,
                                                                                                                    ).validate(
                                                                                                                        'password',
                                                                                                                    )),
                                                                                                        placeholder:
                                                                                                            'Min 8 characters',
                                                                                                    },
                                                                                                    null,
                                                                                                    8,
                                                                                                    [
                                                                                                        'modelValue',
                                                                                                    ],
                                                                                                ),
                                                                                                unref(
                                                                                                    precogForm,
                                                                                                ).invalid(
                                                                                                    'password',
                                                                                                )
                                                                                                    ? (openBlock(),
                                                                                                      createElementBlock(
                                                                                                          'p',
                                                                                                          _hoisted_47,
                                                                                                          toDisplayString(
                                                                                                              unref(
                                                                                                                  precogForm,
                                                                                                              )
                                                                                                                  .errors
                                                                                                                  .password,
                                                                                                          ),
                                                                                                          1,
                                                                                                      ))
                                                                                                    : createCommentVNode(
                                                                                                          '',
                                                                                                          true,
                                                                                                      ),
                                                                                            ],
                                                                                        ),
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_48,
                                                                                            [
                                                                                                createVNode(
                                                                                                    unref(
                                                                                                        Label_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        for: 'pc-confirm',
                                                                                                    },
                                                                                                    {
                                                                                                        default:
                                                                                                            withCtx(
                                                                                                                () => [
                                                                                                                    ...(_cache[66] ||
                                                                                                                        (_cache[66] =
                                                                                                                            [
                                                                                                                                createTextVNode(
                                                                                                                                    'Confirm Password',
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
                                                                                                        Input_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        id: 'pc-confirm',
                                                                                                        modelValue:
                                                                                                            unref(
                                                                                                                precogForm,
                                                                                                            )
                                                                                                                .password_confirmation,
                                                                                                        'onUpdate:modelValue':
                                                                                                            _cache[16] ||
                                                                                                            (_cache[16] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    (unref(
                                                                                                                        precogForm,
                                                                                                                    ).password_confirmation =
                                                                                                                        $event)),
                                                                                                        type: 'password',
                                                                                                        onChange:
                                                                                                            _cache[17] ||
                                                                                                            (_cache[17] =
                                                                                                                (
                                                                                                                    $event,
                                                                                                                ) =>
                                                                                                                    unref(
                                                                                                                        precogForm,
                                                                                                                    ).validate(
                                                                                                                        'password_confirmation',
                                                                                                                    )),
                                                                                                    },
                                                                                                    null,
                                                                                                    8,
                                                                                                    [
                                                                                                        'modelValue',
                                                                                                    ],
                                                                                                ),
                                                                                                unref(
                                                                                                    precogForm,
                                                                                                ).invalid(
                                                                                                    'password_confirmation',
                                                                                                )
                                                                                                    ? (openBlock(),
                                                                                                      createElementBlock(
                                                                                                          'p',
                                                                                                          _hoisted_49,
                                                                                                          toDisplayString(
                                                                                                              unref(
                                                                                                                  precogForm,
                                                                                                              )
                                                                                                                  .errors
                                                                                                                  .password_confirmation,
                                                                                                          ),
                                                                                                          1,
                                                                                                      ))
                                                                                                    : createCommentVNode(
                                                                                                          '',
                                                                                                          true,
                                                                                                      ),
                                                                                            ],
                                                                                        ),
                                                                                        createBaseVNode(
                                                                                            'div',
                                                                                            _hoisted_50,
                                                                                            [
                                                                                                createVNode(
                                                                                                    unref(
                                                                                                        Button_default,
                                                                                                    ),
                                                                                                    {
                                                                                                        type: 'submit',
                                                                                                        size: 'sm',
                                                                                                        disabled:
                                                                                                            unref(
                                                                                                                precogForm,
                                                                                                            )
                                                                                                                .processing ||
                                                                                                            unref(
                                                                                                                precogForm,
                                                                                                            )
                                                                                                                .validating ||
                                                                                                            unref(
                                                                                                                precogForm,
                                                                                                            )
                                                                                                                .hasErrors,
                                                                                                    },
                                                                                                    {
                                                                                                        default:
                                                                                                            withCtx(
                                                                                                                () => [
                                                                                                                    createTextVNode(
                                                                                                                        toDisplayString(
                                                                                                                            unref(
                                                                                                                                precogForm,
                                                                                                                            )
                                                                                                                                .processing
                                                                                                                                ? 'Creating...'
                                                                                                                                : unref(
                                                                                                                                        precogForm,
                                                                                                                                    )
                                                                                                                                        .validating
                                                                                                                                  ? 'Validating...'
                                                                                                                                  : 'Create Account',
                                                                                                                        ),
                                                                                                                        1,
                                                                                                                    ),
                                                                                                                ],
                                                                                                            ),
                                                                                                        _: 1,
                                                                                                    },
                                                                                                    8,
                                                                                                    [
                                                                                                        'disabled',
                                                                                                    ],
                                                                                                ),
                                                                                            ],
                                                                                        ),
                                                                                    ],
                                                                                    32,
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                            createVNode(
                                                                FeatureCard_default,
                                                                {
                                                                    title: '<Form> + Precognition',
                                                                },
                                                                {
                                                                    description:
                                                                        withCtx(
                                                                            () => [
                                                                                ...(_cache[67] ||
                                                                                    (_cache[67] =
                                                                                        [
                                                                                            createTextVNode(
                                                                                                ' The ',
                                                                                                -1,
                                                                                            ),
                                                                                            createBaseVNode(
                                                                                                'code',
                                                                                                {
                                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                                },
                                                                                                '<Form>',
                                                                                                -1,
                                                                                            ),
                                                                                            createTextVNode(
                                                                                                ' component has built-in precognition support. Use ',
                                                                                                -1,
                                                                                            ),
                                                                                            createBaseVNode(
                                                                                                'code',
                                                                                                {
                                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                                },
                                                                                                '.form()',
                                                                                                -1,
                                                                                            ),
                                                                                            createTextVNode(
                                                                                                ' or pass the action object, then add ',
                                                                                                -1,
                                                                                            ),
                                                                                            createBaseVNode(
                                                                                                'code',
                                                                                                {
                                                                                                    class: 'rounded bg-muted px-1 py-0.5 text-xs',
                                                                                                },
                                                                                                ':validation-timeout',
                                                                                                -1,
                                                                                            ),
                                                                                            createTextVNode(
                                                                                                ' to enable it. ',
                                                                                                -1,
                                                                                            ),
                                                                                        ])),
                                                                            ],
                                                                        ),
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                createVNode(
                                                                                    CodeBlock_default,
                                                                                    null,
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                () => [
                                                                                                    ...(_cache[68] ||
                                                                                                        (_cache[68] =
                                                                                                            [
                                                                                                                createBaseVNode(
                                                                                                                    'textarea',
                                                                                                                    null,
                                                                                                                    '                                <Form v-bind="storeAccount.form()"\n                                      :validation-timeout="500"\n                                      #default="{ validate, valid, invalid }">\n                                ',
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
                                                                                        form_default,
                                                                                    ),
                                                                                    mergeProps(
                                                                                        unref(
                                                                                            storeAccount,
                                                                                        ).form(),
                                                                                        {
                                                                                            'validation-timeout': 500,
                                                                                            class: 'mt-3 space-y-3',
                                                                                        },
                                                                                    ),
                                                                                    {
                                                                                        default:
                                                                                            withCtx(
                                                                                                ({
                                                                                                    errors,
                                                                                                    processing,
                                                                                                    validating,
                                                                                                    validate,
                                                                                                    valid,
                                                                                                    invalid,
                                                                                                    hasErrors,
                                                                                                }) => [
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_51,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Label_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    for: 'pcf-username',
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[69] ||
                                                                                                                                    (_cache[69] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Username',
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
                                                                                                                    Input_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    id: 'pcf-username',
                                                                                                                    name: 'username',
                                                                                                                    onChange:
                                                                                                                        (
                                                                                                                            $event,
                                                                                                                        ) =>
                                                                                                                            validate(
                                                                                                                                'username',
                                                                                                                            ),
                                                                                                                    class: normalizeClass(
                                                                                                                        {
                                                                                                                            'border-green-500':
                                                                                                                                valid(
                                                                                                                                    'username',
                                                                                                                                ),
                                                                                                                            'border-red-500':
                                                                                                                                invalid(
                                                                                                                                    'username',
                                                                                                                                ),
                                                                                                                        },
                                                                                                                    ),
                                                                                                                    placeholder:
                                                                                                                        '3-20 chars, letters/numbers/dashes',
                                                                                                                },
                                                                                                                null,
                                                                                                                8,
                                                                                                                [
                                                                                                                    'onChange',
                                                                                                                    'class',
                                                                                                                ],
                                                                                                            ),
                                                                                                            invalid(
                                                                                                                'username',
                                                                                                            )
                                                                                                                ? (openBlock(),
                                                                                                                  createElementBlock(
                                                                                                                      'p',
                                                                                                                      _hoisted_52,
                                                                                                                      toDisplayString(
                                                                                                                          errors.username,
                                                                                                                      ),
                                                                                                                      1,
                                                                                                                  ))
                                                                                                                : valid(
                                                                                                                        'username',
                                                                                                                    )
                                                                                                                  ? (openBlock(),
                                                                                                                    createElementBlock(
                                                                                                                        'p',
                                                                                                                        _hoisted_53,
                                                                                                                        ' Available! ',
                                                                                                                    ))
                                                                                                                  : createCommentVNode(
                                                                                                                        '',
                                                                                                                        true,
                                                                                                                    ),
                                                                                                        ],
                                                                                                    ),
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_54,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Label_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    for: 'pcf-email',
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[70] ||
                                                                                                                                    (_cache[70] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Email',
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
                                                                                                                    Input_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    id: 'pcf-email',
                                                                                                                    name: 'email',
                                                                                                                    type: 'text',
                                                                                                                    onChange:
                                                                                                                        (
                                                                                                                            $event,
                                                                                                                        ) =>
                                                                                                                            validate(
                                                                                                                                'email',
                                                                                                                            ),
                                                                                                                    class: normalizeClass(
                                                                                                                        {
                                                                                                                            'border-green-500':
                                                                                                                                valid(
                                                                                                                                    'email',
                                                                                                                                ),
                                                                                                                            'border-red-500':
                                                                                                                                invalid(
                                                                                                                                    'email',
                                                                                                                                ),
                                                                                                                        },
                                                                                                                    ),
                                                                                                                    placeholder:
                                                                                                                        'user@example.com',
                                                                                                                },
                                                                                                                null,
                                                                                                                8,
                                                                                                                [
                                                                                                                    'onChange',
                                                                                                                    'class',
                                                                                                                ],
                                                                                                            ),
                                                                                                            invalid(
                                                                                                                'email',
                                                                                                            )
                                                                                                                ? (openBlock(),
                                                                                                                  createElementBlock(
                                                                                                                      'p',
                                                                                                                      _hoisted_55,
                                                                                                                      toDisplayString(
                                                                                                                          errors.email,
                                                                                                                      ),
                                                                                                                      1,
                                                                                                                  ))
                                                                                                                : createCommentVNode(
                                                                                                                      '',
                                                                                                                      true,
                                                                                                                  ),
                                                                                                        ],
                                                                                                    ),
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_56,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Label_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    for: 'pcf-password',
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[71] ||
                                                                                                                                    (_cache[71] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Password',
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
                                                                                                                    Input_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    id: 'pcf-password',
                                                                                                                    name: 'password',
                                                                                                                    type: 'password',
                                                                                                                    onChange:
                                                                                                                        (
                                                                                                                            $event,
                                                                                                                        ) =>
                                                                                                                            validate(
                                                                                                                                'password',
                                                                                                                            ),
                                                                                                                    placeholder:
                                                                                                                        'Min 8 characters',
                                                                                                                },
                                                                                                                null,
                                                                                                                8,
                                                                                                                [
                                                                                                                    'onChange',
                                                                                                                ],
                                                                                                            ),
                                                                                                            invalid(
                                                                                                                'password',
                                                                                                            )
                                                                                                                ? (openBlock(),
                                                                                                                  createElementBlock(
                                                                                                                      'p',
                                                                                                                      _hoisted_57,
                                                                                                                      toDisplayString(
                                                                                                                          errors.password,
                                                                                                                      ),
                                                                                                                      1,
                                                                                                                  ))
                                                                                                                : createCommentVNode(
                                                                                                                      '',
                                                                                                                      true,
                                                                                                                  ),
                                                                                                        ],
                                                                                                    ),
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_58,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Label_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    for: 'pcf-confirm',
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                ...(_cache[72] ||
                                                                                                                                    (_cache[72] =
                                                                                                                                        [
                                                                                                                                            createTextVNode(
                                                                                                                                                'Confirm Password',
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
                                                                                                                    Input_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    id: 'pcf-confirm',
                                                                                                                    name: 'password_confirmation',
                                                                                                                    type: 'password',
                                                                                                                    onChange:
                                                                                                                        (
                                                                                                                            $event,
                                                                                                                        ) =>
                                                                                                                            validate(
                                                                                                                                'password_confirmation',
                                                                                                                            ),
                                                                                                                },
                                                                                                                null,
                                                                                                                8,
                                                                                                                [
                                                                                                                    'onChange',
                                                                                                                ],
                                                                                                            ),
                                                                                                            invalid(
                                                                                                                'password_confirmation',
                                                                                                            )
                                                                                                                ? (openBlock(),
                                                                                                                  createElementBlock(
                                                                                                                      'p',
                                                                                                                      _hoisted_59,
                                                                                                                      toDisplayString(
                                                                                                                          errors.password_confirmation,
                                                                                                                      ),
                                                                                                                      1,
                                                                                                                  ))
                                                                                                                : createCommentVNode(
                                                                                                                      '',
                                                                                                                      true,
                                                                                                                  ),
                                                                                                        ],
                                                                                                    ),
                                                                                                    createBaseVNode(
                                                                                                        'div',
                                                                                                        _hoisted_60,
                                                                                                        [
                                                                                                            createVNode(
                                                                                                                unref(
                                                                                                                    Button_default,
                                                                                                                ),
                                                                                                                {
                                                                                                                    type: 'submit',
                                                                                                                    size: 'sm',
                                                                                                                    disabled:
                                                                                                                        processing ||
                                                                                                                        validating ||
                                                                                                                        hasErrors,
                                                                                                                },
                                                                                                                {
                                                                                                                    default:
                                                                                                                        withCtx(
                                                                                                                            () => [
                                                                                                                                createTextVNode(
                                                                                                                                    toDisplayString(
                                                                                                                                        processing
                                                                                                                                            ? 'Creating...'
                                                                                                                                            : validating
                                                                                                                                              ? 'Validating...'
                                                                                                                                              : 'Create Account',
                                                                                                                                    ),
                                                                                                                                    1,
                                                                                                                                ),
                                                                                                                            ],
                                                                                                                        ),
                                                                                                                    _: 2,
                                                                                                                },
                                                                                                                1032,
                                                                                                                [
                                                                                                                    'disabled',
                                                                                                                ],
                                                                                                            ),
                                                                                                        ],
                                                                                                    ),
                                                                                                ],
                                                                                            ),
                                                                                        _: 1,
                                                                                    },
                                                                                    16,
                                                                                ),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ],
                                                    ),
                                                ],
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
export { Wayfinder_default as default };
