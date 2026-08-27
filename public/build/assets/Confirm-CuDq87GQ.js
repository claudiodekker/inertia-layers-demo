import {
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    P as createElementBlock,
    X as openBlock,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    p as useLayer,
} from './dist-Dp9eE07h.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
//#region resources/js/pages/Features/Layers/Confirm.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-4' };
var _hoisted_2 = { class: 'text-sm' };
var _hoisted_3 = { class: 'flex justify-end gap-2' };
//#endregion
//#region resources/js/pages/Features/Layers/Confirm.vue
var Confirm_default = /* @__PURE__ */ defineComponent({
    __name: 'Confirm',
    props: {
        contact: {},
        message: {},
    },
    setup(__props) {
        const props = __props;
        const layer = useLayer();
        function confirm() {
            layer.emit('confirmed', props.contact);
            layer.close();
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    createBaseVNode(
                        'p',
                        _hoisted_2,
                        toDisplayString(__props.message),
                        1,
                    ),
                    createBaseVNode('div', _hoisted_3, [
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
                                    ...(_cache[1] ||
                                        (_cache[1] = [
                                            createTextVNode('Cancel', -1),
                                        ])),
                                ]),
                                _: 1,
                            },
                        ),
                        createVNode(
                            unref(Button_default),
                            {
                                size: 'sm',
                                onClick: confirm,
                            },
                            {
                                default: withCtx(() => [
                                    ...(_cache[2] ||
                                        (_cache[2] = [
                                            createTextVNode('Confirm', -1),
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
export { Confirm_default as default };
