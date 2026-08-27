import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    P as createElementBlock,
    Q as renderList,
    T as withModifiers,
    X as openBlock,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    lt as withDirectives,
    p as useLayer,
    u as useForm,
    x as vModelSelect,
} from './dist-Dp9eE07h.js';
import { t as Label_default } from './Label-DPBkFSJg.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
import { t as InputError_default } from './InputError-Bwuhj0w4.js';
import { t as Input_default } from './Input-HRcqQcYW.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/ContactEdit.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'grid gap-4 sm:grid-cols-2' };
var _hoisted_2 = { class: 'space-y-2' };
var _hoisted_3 = { class: 'space-y-2' };
var _hoisted_4 = { class: 'space-y-2' };
var _hoisted_5 = { class: 'space-y-2' };
var _hoisted_6 = { class: 'space-y-2' };
var _hoisted_7 = ['value'];
var _hoisted_8 = { class: 'flex items-center justify-end gap-2 border-t pt-4' };
//#endregion
//#region resources/js/pages/Features/Layers/ContactEdit.vue
var ContactEdit_default = /* @__PURE__ */ defineComponent({
    __name: 'ContactEdit',
    props: {
        contact: {},
        organizations: {},
    },
    setup(__props) {
        const props = __props;
        const layer = useLayer();
        const form = useForm({
            first_name: props.contact.first_name,
            last_name: props.contact.last_name,
            email: props.contact.email ?? '',
            phone: props.contact.phone ?? '',
            organization_id: props.contact.organization?.id ?? null,
        });
        function submit() {
            form.put(layers.dialogs.update(props.contact.id).url);
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    'form',
                    {
                        class: 'space-y-4',
                        onSubmit: withModifiers(submit, ['prevent']),
                    },
                    [
                        _cache[14] ||
                            (_cache[14] = createBaseVNode(
                                'p',
                                { class: 'text-xs text-muted-foreground' },
                                ' Clear a name and save. The validation errors come back to this layer, not to the page underneath — a request made inside a layer belongs to it. ',
                                -1,
                            )),
                        createBaseVNode('div', _hoisted_1, [
                            createBaseVNode('div', _hoisted_2, [
                                createVNode(
                                    unref(Label_default),
                                    { for: 'first_name' },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[6] ||
                                                (_cache[6] = [
                                                    createTextVNode(
                                                        'First name',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                                createVNode(
                                    unref(Input_default),
                                    {
                                        id: 'first_name',
                                        modelValue: unref(form).first_name,
                                        'onUpdate:modelValue':
                                            _cache[0] ||
                                            (_cache[0] = ($event) =>
                                                (unref(form).first_name =
                                                    $event)),
                                    },
                                    null,
                                    8,
                                    ['modelValue'],
                                ),
                                createVNode(
                                    InputError_default,
                                    { message: unref(form).errors.first_name },
                                    null,
                                    8,
                                    ['message'],
                                ),
                            ]),
                            createBaseVNode('div', _hoisted_3, [
                                createVNode(
                                    unref(Label_default),
                                    { for: 'last_name' },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[7] ||
                                                (_cache[7] = [
                                                    createTextVNode(
                                                        'Last name',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                                createVNode(
                                    unref(Input_default),
                                    {
                                        id: 'last_name',
                                        modelValue: unref(form).last_name,
                                        'onUpdate:modelValue':
                                            _cache[1] ||
                                            (_cache[1] = ($event) =>
                                                (unref(form).last_name =
                                                    $event)),
                                    },
                                    null,
                                    8,
                                    ['modelValue'],
                                ),
                                createVNode(
                                    InputError_default,
                                    { message: unref(form).errors.last_name },
                                    null,
                                    8,
                                    ['message'],
                                ),
                            ]),
                        ]),
                        createBaseVNode('div', _hoisted_4, [
                            createVNode(
                                unref(Label_default),
                                { for: 'email' },
                                {
                                    default: withCtx(() => [
                                        ...(_cache[8] ||
                                            (_cache[8] = [
                                                createTextVNode('Email', -1),
                                            ])),
                                    ]),
                                    _: 1,
                                },
                            ),
                            createVNode(
                                unref(Input_default),
                                {
                                    id: 'email',
                                    modelValue: unref(form).email,
                                    'onUpdate:modelValue':
                                        _cache[2] ||
                                        (_cache[2] = ($event) =>
                                            (unref(form).email = $event)),
                                    type: 'email',
                                },
                                null,
                                8,
                                ['modelValue'],
                            ),
                            createVNode(
                                InputError_default,
                                { message: unref(form).errors.email },
                                null,
                                8,
                                ['message'],
                            ),
                        ]),
                        createBaseVNode('div', _hoisted_5, [
                            createVNode(
                                unref(Label_default),
                                { for: 'phone' },
                                {
                                    default: withCtx(() => [
                                        ...(_cache[9] ||
                                            (_cache[9] = [
                                                createTextVNode('Phone', -1),
                                            ])),
                                    ]),
                                    _: 1,
                                },
                            ),
                            createVNode(
                                unref(Input_default),
                                {
                                    id: 'phone',
                                    modelValue: unref(form).phone,
                                    'onUpdate:modelValue':
                                        _cache[3] ||
                                        (_cache[3] = ($event) =>
                                            (unref(form).phone = $event)),
                                },
                                null,
                                8,
                                ['modelValue'],
                            ),
                            createVNode(
                                InputError_default,
                                { message: unref(form).errors.phone },
                                null,
                                8,
                                ['message'],
                            ),
                        ]),
                        createBaseVNode('div', _hoisted_6, [
                            createVNode(
                                unref(Label_default),
                                { for: 'organization_id' },
                                {
                                    default: withCtx(() => [
                                        ...(_cache[10] ||
                                            (_cache[10] = [
                                                createTextVNode(
                                                    'Organization',
                                                    -1,
                                                ),
                                            ])),
                                    ]),
                                    _: 1,
                                },
                            ),
                            withDirectives(
                                createBaseVNode(
                                    'select',
                                    {
                                        id: 'organization_id',
                                        'onUpdate:modelValue':
                                            _cache[4] ||
                                            (_cache[4] = ($event) =>
                                                (unref(form).organization_id =
                                                    $event)),
                                        class: 'h-9 w-full rounded-md border bg-transparent px-3 text-sm',
                                    },
                                    [
                                        _cache[11] ||
                                            (_cache[11] = createBaseVNode(
                                                'option',
                                                { value: null },
                                                'No organization',
                                                -1,
                                            )),
                                        (openBlock(true),
                                        createElementBlock(
                                            Fragment,
                                            null,
                                            renderList(
                                                __props.organizations,
                                                (org) => {
                                                    return (
                                                        openBlock(),
                                                        createElementBlock(
                                                            'option',
                                                            {
                                                                key: org.id,
                                                                value: org.id,
                                                            },
                                                            toDisplayString(
                                                                org.name,
                                                            ),
                                                            9,
                                                            _hoisted_7,
                                                        )
                                                    );
                                                },
                                            ),
                                            128,
                                        )),
                                    ],
                                    512,
                                ),
                                [[vModelSelect, unref(form).organization_id]],
                            ),
                            createVNode(
                                InputError_default,
                                { message: unref(form).errors.organization_id },
                                null,
                                8,
                                ['message'],
                            ),
                        ]),
                        createBaseVNode('div', _hoisted_8, [
                            createVNode(
                                unref(Button_default),
                                {
                                    type: 'button',
                                    variant: 'ghost',
                                    size: 'sm',
                                    onClick:
                                        _cache[5] ||
                                        (_cache[5] = ($event) =>
                                            unref(layer).close()),
                                },
                                {
                                    default: withCtx(() => [
                                        ...(_cache[12] ||
                                            (_cache[12] = [
                                                createTextVNode('Cancel', -1),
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
                                        ...(_cache[13] ||
                                            (_cache[13] = [
                                                createTextVNode(' Save ', -1),
                                            ])),
                                    ]),
                                    _: 1,
                                },
                                8,
                                ['disabled'],
                            ),
                        ]),
                        _cache[15] ||
                            (_cache[15] = createBaseVNode(
                                'p',
                                { class: 'text-xs text-muted-foreground' },
                                [
                                    createTextVNode(
                                        ' A successful save answers with ',
                                    ),
                                    createBaseVNode(
                                        'code',
                                        null,
                                        'Inertia::close()',
                                    ),
                                    createTextVNode(
                                        ', which closes this layer and refreshes the page beneath it instead of navigating anywhere. ',
                                    ),
                                ],
                                -1,
                            )),
                    ],
                    32,
                )
            );
        };
    },
});
//#endregion
export { ContactEdit_default as default };
