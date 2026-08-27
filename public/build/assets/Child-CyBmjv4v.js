import {
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    P as createElementBlock,
    X as openBlock,
    ct as withCtx,
    j as createBaseVNode,
    p as useLayer,
} from './dist-Dp9eE07h.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
//#region resources/js/pages/Features/Layers/Child.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-4' };
var _hoisted_2 = { class: 'flex flex-col gap-2' };
//#endregion
//#region resources/js/pages/Features/Layers/Child.vue
var Child_default = /* @__PURE__ */ defineComponent({
    __name: 'Child',
    setup(__props) {
        const layer = useLayer();
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    _cache[4] ||
                        (_cache[4] = createBaseVNode(
                            'p',
                            { class: 'text-sm text-muted-foreground' },
                            [
                                createTextVNode(
                                    ' The panel opens this layer with ',
                                ),
                                createBaseVNode('code', null, 'layer.layer()'),
                                createTextVNode(
                                    ', which makes the panel its owner. What it emits arrives there and goes no further. ',
                                ),
                            ],
                            -1,
                        )),
                    createBaseVNode('div', _hoisted_2, [
                        createVNode(
                            unref(Button_default),
                            {
                                variant: 'outline',
                                size: 'sm',
                                onClick:
                                    _cache[0] ||
                                    (_cache[0] = ($event) =>
                                        unref(layer).emit('ping', {
                                            from: 'child',
                                        })),
                            },
                            {
                                default: withCtx(() => [
                                    ...(_cache[2] ||
                                        (_cache[2] = [
                                            createTextVNode(
                                                ' Emit to my owner ',
                                                -1,
                                            ),
                                        ])),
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
                                    _cache[1] ||
                                    (_cache[1] = ($event) =>
                                        unref(layer).close()),
                            },
                            {
                                default: withCtx(() => [
                                    ...(_cache[3] ||
                                        (_cache[3] = [
                                            createTextVNode(
                                                ' Close myself ',
                                                -1,
                                            ),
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
export { Child_default as default };
