import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    P as createElementBlock,
    Q as renderList,
    X as openBlock,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    m as usePage,
    p as useLayer,
} from './dist-Dp9eE07h.js';
import { c as Button_default, n as Badge_default } from './app-8XxPC1Rj.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/ColdPanel.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-5' };
var _hoisted_2 = { class: 'grid grid-cols-3 gap-y-2 text-sm' };
var _hoisted_3 = { class: 'col-span-2' };
var _hoisted_4 = { class: 'col-span-2 font-mono' };
var _hoisted_5 = { class: 'col-span-2 font-mono text-xs break-all' };
var _hoisted_6 = { class: 'space-y-2 border-t pt-4' };
var _hoisted_7 = { class: 'flex flex-wrap gap-2' };
var _hoisted_8 = ['href'];
var _hoisted_9 = { class: 'flex justify-between gap-2 border-t pt-4' };
var _hoisted_10 = ['href'];
//#endregion
//#region resources/js/pages/Features/Layers/ColdPanel.vue
var ColdPanel_default = /* @__PURE__ */ defineComponent({
    __name: 'ColdPanel',
    props: {
        delay: {},
        loading: {},
    },
    setup(__props) {
        const props = __props;
        const page = usePage();
        const layer = useLayer();
        const treatments = ['shell', 'plain', 'none'];
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    _cache[7] ||
                        (_cache[7] = createBaseVNode(
                            'p',
                            { class: 'text-sm text-muted-foreground' },
                            " You landed on this layer's url, so the layer is all the server sent. The client is fetching the page underneath now, and drawing the placeholder its url resolves to until it arrives. ",
                            -1,
                        )),
                    createBaseVNode('dl', _hoisted_2, [
                        _cache[1] ||
                            (_cache[1] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'Treatment',
                                -1,
                            )),
                        createBaseVNode('dd', _hoisted_3, [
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
                                            toDisplayString(props.loading),
                                            1,
                                        ),
                                    ]),
                                    _: 1,
                                },
                            ),
                        ]),
                        _cache[2] ||
                            (_cache[2] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'Base takes',
                                -1,
                            )),
                        createBaseVNode(
                            'dd',
                            _hoisted_4,
                            toDisplayString(props.delay) + 'ms',
                            1,
                        ),
                        _cache[3] ||
                            (_cache[3] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'Walking to',
                                -1,
                            )),
                        createBaseVNode(
                            'dd',
                            _hoisted_5,
                            toDisplayString(unref(page).layers?.[0]?.base),
                            1,
                        ),
                    ]),
                    createBaseVNode('div', _hoisted_6, [
                        _cache[4] ||
                            (_cache[4] = createBaseVNode(
                                'p',
                                {
                                    class: 'text-xs font-medium text-muted-foreground',
                                },
                                ' Try another treatment ',
                                -1,
                            )),
                        createBaseVNode('div', _hoisted_7, [
                            (openBlock(),
                            createElementBlock(
                                Fragment,
                                null,
                                renderList(treatments, (treatment) => {
                                    return createVNode(
                                        unref(Button_default),
                                        {
                                            key: treatment,
                                            variant:
                                                treatment === props.loading
                                                    ? 'default'
                                                    : 'outline',
                                            size: 'sm',
                                            'as-child': '',
                                        },
                                        {
                                            default: withCtx(() => [
                                                createBaseVNode(
                                                    'a',
                                                    {
                                                        href: unref(
                                                            layers,
                                                        ).cold.panel({
                                                            query: {
                                                                delay: props.delay,
                                                                loading:
                                                                    treatment,
                                                            },
                                                        }).url,
                                                    },
                                                    toDisplayString(treatment),
                                                    9,
                                                    _hoisted_8,
                                                ),
                                            ]),
                                            _: 2,
                                        },
                                        1032,
                                        ['variant'],
                                    );
                                }),
                                64,
                            )),
                        ]),
                        _cache[5] ||
                            (_cache[5] = createBaseVNode(
                                'p',
                                { class: 'text-xs text-muted-foreground' },
                                ' Each one is a fresh load of this url, which is the only way to see the window again. ',
                                -1,
                            )),
                    ]),
                    createBaseVNode('div', _hoisted_9, [
                        createVNode(
                            unref(Button_default),
                            {
                                variant: 'outline',
                                size: 'sm',
                                'as-child': '',
                            },
                            {
                                default: withCtx(() => [
                                    createBaseVNode(
                                        'a',
                                        { href: unref(layers).cold().url },
                                        'Leave it and load the base',
                                        8,
                                        _hoisted_10,
                                    ),
                                ]),
                                _: 1,
                            },
                        ),
                        createVNode(
                            unref(Button_default),
                            {
                                variant: 'ghost',
                                size: 'sm',
                                onClick:
                                    _cache[0] ||
                                    (_cache[0] = ($event) =>
                                        unref(layer).close()),
                            },
                            {
                                default: withCtx(() => [
                                    ...(_cache[6] ||
                                        (_cache[6] = [
                                            createTextVNode('Close', -1),
                                        ])),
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
export { ColdPanel_default as default };
