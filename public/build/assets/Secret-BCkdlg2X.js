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
    m as usePage,
    p as useLayer,
} from './dist-Dp9eE07h.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
//#region resources/js/pages/Features/Layers/Secret.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-4' };
var _hoisted_2 = { class: 'text-xs text-muted-foreground' };
var _hoisted_3 = { class: 'flex justify-end border-t pt-4' };
//#endregion
//#region resources/js/pages/Features/Layers/Secret.vue
var Secret_default = /* @__PURE__ */ defineComponent({
    __name: 'Secret',
    setup(__props) {
        const page = usePage();
        const layer = useLayer();
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    _cache[4] ||
                        (_cache[4] = createBaseVNode(
                            'p',
                            { class: 'text-sm text-muted-foreground' },
                            ' Ask for this layer while the gate is locked and you take a full-page detour through the prompt first. It still opens here, over the detours page you started from, which is underneath with its state intact. ',
                            -1,
                        )),
                    createBaseVNode('p', _hoisted_2, [
                        _cache[1] ||
                            (_cache[1] = createTextVNode(
                                " This layer's url is ",
                                -1,
                            )),
                        createBaseVNode(
                            'code',
                            null,
                            toDisplayString(unref(page).url),
                            1,
                        ),
                        _cache[2] ||
                            (_cache[2] = createTextVNode(
                                '. Back closes it, and the prompt is never a step it can land on: the return consumed that entry. ',
                                -1,
                            )),
                    ]),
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
                                    ...(_cache[3] ||
                                        (_cache[3] = [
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
export { Secret_default as default };
