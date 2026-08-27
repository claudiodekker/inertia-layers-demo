import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    Nt as router,
    P as createElementBlock,
    X as openBlock,
    a as head_default,
    ct as withCtx,
    j as createBaseVNode,
} from './dist-Dp9eE07h.js';
import { t as AppLayout_default } from './AppLayout-DIxPmul2.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
import {
    i as Card_default,
    n as CardHeader_default,
    r as CardContent_default,
    t as CardTitle_default,
} from './CardTitle-NfYTkh2u.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/DetourConfirm.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-4 p-4' };
//#endregion
//#region resources/js/pages/Features/Layers/DetourConfirm.vue
var DetourConfirm_default = /* @__PURE__ */ defineComponent({
    __name: 'DetourConfirm',
    setup(__props) {
        const breadcrumbs = [
            { title: 'Layers' },
            { title: 'Detours' },
            { title: 'Confirm' },
        ];
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), { title: 'Confirm' }),
                        createVNode(
                            AppLayout_default,
                            { breadcrumbs },
                            {
                                default: withCtx(() => [
                                    createBaseVNode('div', _hoisted_1, [
                                        createVNode(
                                            unref(Card_default),
                                            { class: 'max-w-xl' },
                                            {
                                                default: withCtx(() => [
                                                    createVNode(
                                                        unref(
                                                            CardHeader_default,
                                                        ),
                                                        null,
                                                        {
                                                            default: withCtx(
                                                                () => [
                                                                    createVNode(
                                                                        unref(
                                                                            CardTitle_default,
                                                                        ),
                                                                        null,
                                                                        {
                                                                            default:
                                                                                withCtx(
                                                                                    () => [
                                                                                        ...(_cache[1] ||
                                                                                            (_cache[1] =
                                                                                                [
                                                                                                    createTextVNode(
                                                                                                        'Confirm to continue',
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
                                                    createVNode(
                                                        unref(
                                                            CardContent_default,
                                                        ),
                                                        { class: 'space-y-4' },
                                                        {
                                                            default: withCtx(
                                                                () => [
                                                                    _cache[3] ||
                                                                        (_cache[3] =
                                                                            createBaseVNode(
                                                                                'p',
                                                                                {
                                                                                    class: 'text-sm text-muted-foreground',
                                                                                },
                                                                                ' This is an ordinary page, not a layer. When you are sent here on the way to a layer, the client holds on to the page you asked for it from and opens the layer back over it. ',
                                                                                -1,
                                                                            )),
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
                                                                                        unref(
                                                                                            router,
                                                                                        ).post(
                                                                                            unref(
                                                                                                layers,
                                                                                            ).detour.complete()
                                                                                                .url,
                                                                                        )),
                                                                        },
                                                                        {
                                                                            default:
                                                                                withCtx(
                                                                                    () => [
                                                                                        ...(_cache[2] ||
                                                                                            (_cache[2] =
                                                                                                [
                                                                                                    createTextVNode(
                                                                                                        ' Confirm and continue ',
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
                                                ]),
                                                _: 1,
                                            },
                                        ),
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
export { DetourConfirm_default as default };
