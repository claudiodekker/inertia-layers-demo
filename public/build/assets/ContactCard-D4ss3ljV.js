import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    N as createCommentVNode,
    P as createElementBlock,
    Q as renderList,
    X as openBlock,
    b as vModelCheckbox,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    lt as withDirectives,
    m as usePage,
    p as useLayer,
    r as deferred_default,
    s as link_default,
    u as useForm,
} from './dist-Dp9eE07h.js';
import {
    c as Button_default,
    g as Skeleton_default,
    n as Badge_default,
} from './app-8XxPC1Rj.js';
import { t as InputError_default } from './InputError-Bwuhj0w4.js';
import { t as notes } from './notes-CB5SwZdo.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/ContactCard.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-5' };
var _hoisted_2 = { class: 'grid grid-cols-3 gap-y-2 text-sm' };
var _hoisted_3 = { class: 'col-span-2 break-words' };
var _hoisted_4 = { class: 'col-span-2' };
var _hoisted_5 = { class: 'col-span-2' };
var _hoisted_6 = { class: 'space-y-2' };
var _hoisted_7 = { class: 'space-y-2' };
var _hoisted_8 = {
    key: 0,
    class: 'text-xs text-muted-foreground',
};
var _hoisted_9 = { class: 'space-y-3 border-t pt-4' };
var _hoisted_10 = {
    class: 'flex flex-wrap items-center justify-between gap-2',
};
var _hoisted_11 = { class: 'flex items-center gap-2' };
var _hoisted_12 = { class: 'flex items-center gap-2' };
var _hoisted_13 = { class: 'text-xs text-muted-foreground' };
var _hoisted_14 = { class: 'flex flex-wrap justify-between gap-2' };
//#endregion
//#region resources/js/pages/Features/Layers/ContactCard.vue
var ContactCard_default = /* @__PURE__ */ defineComponent({
    __name: 'ContactCard',
    props: {
        contact: {},
        notes: {},
    },
    setup(__props) {
        const props = __props;
        const page = usePage();
        const layer = useLayer();
        const form = useForm({ refuse: false });
        function toggleFavorite() {
            form.optimistic((current) => ({
                contact: {
                    ...current.contact,
                    is_favorite: !current.contact.is_favorite,
                },
            })).post(layers.dialogs.favorite(props.contact.id).url, {
                preserveScroll: true,
            });
        }
        function addNote() {
            layer.layer({
                component: 'Features/Layers/NoteComposer',
                props: {
                    dialog: {
                        title: 'Add a note',
                        description: `A note for ${props.contact.first_name}.`,
                        size: 'sm',
                    },
                    contact: `${props.contact.first_name} ${props.contact.last_name}`,
                    action: notes.store(props.contact.id).url,
                },
            });
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    createBaseVNode('dl', _hoisted_2, [
                        _cache[2] ||
                            (_cache[2] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'Email',
                                -1,
                            )),
                        createBaseVNode(
                            'dd',
                            _hoisted_3,
                            toDisplayString(__props.contact.email ?? '—'),
                            1,
                        ),
                        _cache[3] ||
                            (_cache[3] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'Phone',
                                -1,
                            )),
                        createBaseVNode(
                            'dd',
                            _hoisted_4,
                            toDisplayString(__props.contact.phone ?? '—'),
                            1,
                        ),
                        _cache[4] ||
                            (_cache[4] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'Organization',
                                -1,
                            )),
                        createBaseVNode(
                            'dd',
                            _hoisted_5,
                            toDisplayString(
                                __props.contact.organization?.name ?? '—',
                            ),
                            1,
                        ),
                    ]),
                    createBaseVNode('div', null, [
                        _cache[6] ||
                            (_cache[6] = createBaseVNode(
                                'p',
                                {
                                    class: 'mb-2 text-xs font-medium text-muted-foreground',
                                },
                                ' Notes, loaded with a deferred prop the layer requests for itself ',
                                -1,
                            )),
                        createVNode(
                            unref(deferred_default),
                            { data: 'notes' },
                            {
                                fallback: withCtx(() => [
                                    createBaseVNode('div', _hoisted_6, [
                                        createVNode(unref(Skeleton_default), {
                                            class: 'h-4 w-full',
                                        }),
                                        createVNode(unref(Skeleton_default), {
                                            class: 'h-4 w-2/3',
                                        }),
                                    ]),
                                ]),
                                default: withCtx(() => [
                                    createBaseVNode('ul', _hoisted_7, [
                                        (openBlock(true),
                                        createElementBlock(
                                            Fragment,
                                            null,
                                            renderList(
                                                __props.notes,
                                                (note) => {
                                                    return (
                                                        openBlock(),
                                                        createElementBlock(
                                                            'li',
                                                            {
                                                                key: note.id,
                                                                class: 'rounded bg-muted px-2 py-1 text-xs',
                                                            },
                                                            toDisplayString(
                                                                note.body,
                                                            ),
                                                            1,
                                                        )
                                                    );
                                                },
                                            ),
                                            128,
                                        )),
                                        !__props.notes?.length
                                            ? (openBlock(),
                                              createElementBlock(
                                                  'li',
                                                  _hoisted_8,
                                                  ' No notes yet. ',
                                              ))
                                            : createCommentVNode('', true),
                                    ]),
                                ]),
                                _: 1,
                            },
                        ),
                        createVNode(
                            unref(Button_default),
                            {
                                variant: 'outline',
                                size: 'sm',
                                class: 'mt-3',
                                onClick: addNote,
                            },
                            {
                                default: withCtx(() => [
                                    ...(_cache[5] ||
                                        (_cache[5] = [
                                            createTextVNode(' Add a note ', -1),
                                        ])),
                                ]),
                                _: 1,
                            },
                        ),
                    ]),
                    createBaseVNode('div', _hoisted_9, [
                        createBaseVNode('div', _hoisted_10, [
                            createBaseVNode('div', _hoisted_11, [
                                _cache[7] ||
                                    (_cache[7] = createBaseVNode(
                                        'span',
                                        { class: 'text-sm' },
                                        'Favorite',
                                        -1,
                                    )),
                                createVNode(
                                    unref(Badge_default),
                                    {
                                        as: 'span',
                                        'data-test': 'favorite-state',
                                        variant: __props.contact.is_favorite
                                            ? 'default'
                                            : 'outline',
                                    },
                                    {
                                        default: withCtx(() => [
                                            createTextVNode(
                                                toDisplayString(
                                                    __props.contact.is_favorite
                                                        ? 'yes'
                                                        : 'no',
                                                ),
                                                1,
                                            ),
                                        ]),
                                        _: 1,
                                    },
                                    8,
                                    ['variant'],
                                ),
                            ]),
                            createBaseVNode('div', _hoisted_12, [
                                withDirectives(
                                    createBaseVNode(
                                        'input',
                                        {
                                            id: 'refuse',
                                            'onUpdate:modelValue':
                                                _cache[0] ||
                                                (_cache[0] = ($event) =>
                                                    (unref(form).refuse =
                                                        $event)),
                                            type: 'checkbox',
                                            class: 'size-4 rounded border',
                                        },
                                        null,
                                        512,
                                    ),
                                    [[vModelCheckbox, unref(form).refuse]],
                                ),
                                _cache[9] ||
                                    (_cache[9] = createBaseVNode(
                                        'label',
                                        {
                                            for: 'refuse',
                                            class: 'text-xs',
                                        },
                                        'Make it fail',
                                        -1,
                                    )),
                                createVNode(
                                    unref(Button_default),
                                    {
                                        variant: 'outline',
                                        size: 'sm',
                                        onClick: toggleFavorite,
                                    },
                                    {
                                        default: withCtx(() => [
                                            ...(_cache[8] ||
                                                (_cache[8] = [
                                                    createTextVNode(
                                                        ' Toggle ',
                                                        -1,
                                                    ),
                                                ])),
                                        ]),
                                        _: 1,
                                    },
                                ),
                            ]),
                        ]),
                        createVNode(
                            InputError_default,
                            { message: unref(form).errors.refuse },
                            null,
                            8,
                            ['message'],
                        ),
                        _cache[10] ||
                            (_cache[10] = createBaseVNode(
                                'p',
                                { class: 'text-xs text-muted-foreground' },
                                [
                                    createBaseVNode(
                                        'code',
                                        null,
                                        'useForm().optimistic()',
                                    ),
                                    createTextVNode(' in here patches '),
                                    createBaseVNode('em', null, "this layer's"),
                                    createTextVNode(
                                        " props before the request goes out, and the server's answer lands here too. Tick the box and the refusal rolls it back, with the error on this layer rather than the page underneath. ",
                                    ),
                                ],
                                -1,
                            )),
                    ]),
                    createBaseVNode('p', _hoisted_13, [
                        _cache[11] ||
                            (_cache[11] = createBaseVNode(
                                'code',
                                null,
                                'usePage()',
                                -1,
                            )),
                        _cache[12] ||
                            (_cache[12] = createTextVNode(
                                ' in here resolves this layer, not the page underneath: ',
                                -1,
                            )),
                        createVNode(
                            unref(Badge_default),
                            {
                                as: 'span',
                                variant: 'outline',
                                class: 'font-mono text-[10px]',
                            },
                            {
                                default: withCtx(() => [
                                    createTextVNode(
                                        toDisplayString(unref(page).url),
                                        1,
                                    ),
                                ]),
                                _: 1,
                            },
                        ),
                    ]),
                    createBaseVNode('div', _hoisted_14, [
                        createVNode(
                            unref(Button_default),
                            {
                                variant: 'outline',
                                size: 'sm',
                                'as-child': '',
                            },
                            {
                                default: withCtx(() => [
                                    createVNode(
                                        unref(link_default),
                                        {
                                            href: unref(layers).dialogs.edit(
                                                __props.contact.id,
                                            ),
                                        },
                                        {
                                            default: withCtx(() => [
                                                ...(_cache[13] ||
                                                    (_cache[13] = [
                                                        createTextVNode(
                                                            ' Edit in a slideover ',
                                                            -1,
                                                        ),
                                                    ])),
                                            ]),
                                            _: 1,
                                        },
                                        8,
                                        ['href'],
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
                                    _cache[1] ||
                                    (_cache[1] = ($event) =>
                                        unref(layer).close()),
                            },
                            {
                                default: withCtx(() => [
                                    ...(_cache[14] ||
                                        (_cache[14] = [
                                            createTextVNode(
                                                ' Close from useLayer() ',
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
export { ContactCard_default as default };
