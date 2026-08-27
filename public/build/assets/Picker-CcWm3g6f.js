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
    p as useLayer,
} from './dist-Dp9eE07h.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
//#region resources/js/pages/Features/Layers/Picker.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-3' };
var _hoisted_2 = { class: 'divide-y' };
//#endregion
//#region resources/js/pages/Features/Layers/Picker.vue
var Picker_default = /* @__PURE__ */ defineComponent({
    __name: 'Picker',
    props: { contacts: {} },
    setup(__props) {
        const layer = useLayer();
        function pick(name) {
            layer.emit('picked', name);
            layer.close();
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    _cache[0] ||
                        (_cache[0] = createBaseVNode(
                            'p',
                            { class: 'text-sm text-muted-foreground' },
                            ' Choosing one emits it to whatever opened this layer, then closes. ',
                            -1,
                        )),
                    createBaseVNode('ul', _hoisted_2, [
                        (openBlock(true),
                        createElementBlock(
                            Fragment,
                            null,
                            renderList(__props.contacts, (contact) => {
                                return (
                                    openBlock(),
                                    createElementBlock(
                                        'li',
                                        {
                                            key: contact.id,
                                            class: 'py-1',
                                        },
                                        [
                                            createVNode(
                                                unref(Button_default),
                                                {
                                                    variant: 'ghost',
                                                    size: 'sm',
                                                    class: 'w-full justify-start',
                                                    onClick: ($event) =>
                                                        pick(
                                                            `${contact.first_name} ${contact.last_name}`,
                                                        ),
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        createTextVNode(
                                                            toDisplayString(
                                                                contact.first_name,
                                                            ) +
                                                                ' ' +
                                                                toDisplayString(
                                                                    contact.last_name,
                                                                ),
                                                            1,
                                                        ),
                                                    ]),
                                                    _: 2,
                                                },
                                                1032,
                                                ['onClick'],
                                            ),
                                        ],
                                    )
                                );
                            }),
                            128,
                        )),
                    ]),
                ])
            );
        };
    },
});
//#endregion
export { Picker_default as default };
