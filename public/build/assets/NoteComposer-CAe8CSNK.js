import {
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    P as createElementBlock,
    S as vModelText,
    T as withModifiers,
    X as openBlock,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    lt as withDirectives,
    p as useLayer,
    u as useForm,
} from './dist-Dp9eE07h.js';
import { t as Label_default } from './Label-DPBkFSJg.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
import { t as InputError_default } from './InputError-Bwuhj0w4.js';
//#region resources/js/pages/Features/Layers/NoteComposer.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-4' };
var _hoisted_2 = { class: 'text-sm text-muted-foreground' };
var _hoisted_3 = { class: 'space-y-2' };
var _hoisted_4 = { class: 'flex justify-end gap-2' };
//#endregion
//#region resources/js/pages/Features/Layers/NoteComposer.vue
var NoteComposer_default = /* @__PURE__ */ defineComponent({
    __name: 'NoteComposer',
    props: {
        contact: {},
        action: {},
    },
    setup(__props) {
        const props = __props;
        const layer = useLayer();
        const form = useForm({ body: '' });
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    createBaseVNode(
                        'p',
                        _hoisted_2,
                        ' A note about ' +
                            toDisplayString(__props.contact) +
                            '. This layer was composed on the client — the server was never asked for it, and the address never moved. ',
                        1,
                    ),
                    createBaseVNode(
                        'form',
                        {
                            class: 'space-y-3',
                            onSubmit:
                                _cache[2] ||
                                (_cache[2] = withModifiers(
                                    ($event) => unref(form).post(props.action),
                                    ['prevent'],
                                )),
                        },
                        [
                            createBaseVNode('div', _hoisted_3, [
                                createVNode(
                                    unref(Label_default),
                                    { for: 'body' },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[3] ||
                                                (_cache[3] = [
                                                    createTextVNode('Note', -1),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                                withDirectives(
                                    createBaseVNode(
                                        'textarea',
                                        {
                                            id: 'body',
                                            'onUpdate:modelValue':
                                                _cache[0] ||
                                                (_cache[0] = ($event) =>
                                                    (unref(form).body =
                                                        $event)),
                                            rows: '4',
                                            class: 'w-full rounded-md border bg-transparent px-3 py-2 text-sm',
                                            placeholder:
                                                'Had a great call about…',
                                        },
                                        null,
                                        512,
                                    ),
                                    [[vModelText, unref(form).body]],
                                ),
                                createVNode(
                                    InputError_default,
                                    { message: unref(form).errors.body },
                                    null,
                                    8,
                                    ['message'],
                                ),
                            ]),
                            createBaseVNode('div', _hoisted_4, [
                                createVNode(
                                    unref(Button_default),
                                    {
                                        type: 'button',
                                        variant: 'ghost',
                                        size: 'sm',
                                        onClick:
                                            _cache[1] ||
                                            (_cache[1] = ($event) =>
                                                unref(layer).close()),
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[4] ||
                                                (_cache[4] = [
                                                    createTextVNode(
                                                        'Cancel',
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
                                        type: 'submit',
                                        size: 'sm',
                                        disabled: unref(form).processing,
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[5] ||
                                                (_cache[5] = [
                                                    createTextVNode(
                                                        'Save note',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                    8,
                                    ['disabled'],
                                ),
                            ]),
                        ],
                        32,
                    ),
                    _cache[6] ||
                        (_cache[6] = createBaseVNode(
                            'p',
                            { class: 'text-xs text-muted-foreground' },
                            ' The post is made from in here, so its validation errors land in here too. On success the response is the layer beneath coming back, which rewrites that layer and closes this one on the way. ',
                            -1,
                        )),
                ])
            );
        };
    },
});
//#endregion
export { NoteComposer_default as default };
