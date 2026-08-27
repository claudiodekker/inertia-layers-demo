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
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    m as usePage,
    p as useLayer,
} from './dist-Dp9eE07h.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/StackedContact.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-5' };
var _hoisted_2 = { class: 'text-sm text-muted-foreground' };
var _hoisted_3 = { class: 'grid grid-cols-3 gap-y-2 text-sm' };
var _hoisted_4 = { class: 'col-span-2' };
var _hoisted_5 = { class: 'col-span-2' };
var _hoisted_6 = {
    key: 0,
    class: 'rounded border border-green-200 bg-green-50 px-2 py-1 text-xs text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200',
};
var _hoisted_7 = { class: 'space-y-2' };
var _hoisted_8 = { class: 'text-muted-foreground' };
var _hoisted_9 = {
    key: 0,
    class: 'text-xs text-muted-foreground',
};
var _hoisted_10 = { class: 'flex justify-between gap-2 border-t pt-4' };
//#endregion
//#region resources/js/pages/Features/Layers/StackedContact.vue
var StackedContact_default = /* @__PURE__ */ defineComponent({
    __name: 'StackedContact',
    props: {
        organization: {},
        contact: {},
        notes: {},
    },
    setup(__props) {
        const props = __props;
        const page = usePage();
        const layer = useLayer();
        function compose() {
            layer.layer({
                component: 'Features/Layers/NoteComposer',
                props: {
                    dialog: {
                        title: 'Add a note',
                        description:
                            'Level 3 — a local layer with no url of its own.',
                        size: 'sm',
                    },
                    contact: `${props.contact.first_name} ${props.contact.last_name}`,
                    action: layers.organization.notes([
                        props.organization.id,
                        props.contact.id,
                    ]).url,
                },
            });
        }
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    createBaseVNode(
                        'p',
                        _hoisted_2,
                        ' Level 2, at ' +
                            toDisplayString(__props.organization.name) +
                            '. ',
                        1,
                    ),
                    createBaseVNode('dl', _hoisted_3, [
                        _cache[1] ||
                            (_cache[1] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'Email',
                                -1,
                            )),
                        createBaseVNode(
                            'dd',
                            _hoisted_4,
                            toDisplayString(__props.contact.email ?? '—'),
                            1,
                        ),
                        _cache[2] ||
                            (_cache[2] = createBaseVNode(
                                'dt',
                                { class: 'text-muted-foreground' },
                                'Phone',
                                -1,
                            )),
                        createBaseVNode(
                            'dd',
                            _hoisted_5,
                            toDisplayString(__props.contact.phone ?? '—'),
                            1,
                        ),
                    ]),
                    unref(page).flash.message
                        ? (openBlock(),
                          createElementBlock(
                              'p',
                              _hoisted_6,
                              toDisplayString(unref(page).flash.message),
                              1,
                          ))
                        : createCommentVNode('', true),
                    createBaseVNode('div', null, [
                        _cache[3] ||
                            (_cache[3] = createBaseVNode(
                                'p',
                                {
                                    class: 'mb-2 text-xs font-medium text-muted-foreground',
                                },
                                'Notes',
                                -1,
                            )),
                        createBaseVNode('ul', _hoisted_7, [
                            (openBlock(true),
                            createElementBlock(
                                Fragment,
                                null,
                                renderList(__props.notes, (note) => {
                                    return (
                                        openBlock(),
                                        createElementBlock(
                                            'li',
                                            {
                                                key: note.id,
                                                class: 'rounded bg-muted px-2 py-1 text-xs',
                                            },
                                            [
                                                createTextVNode(
                                                    toDisplayString(note.body) +
                                                        ' ',
                                                    1,
                                                ),
                                                createBaseVNode(
                                                    'span',
                                                    _hoisted_8,
                                                    '— ' +
                                                        toDisplayString(
                                                            note.user.name,
                                                        ),
                                                    1,
                                                ),
                                            ],
                                        )
                                    );
                                }),
                                128,
                            )),
                            !__props.notes.length
                                ? (openBlock(),
                                  createElementBlock(
                                      'li',
                                      _hoisted_9,
                                      ' No notes yet. ',
                                  ))
                                : createCommentVNode('', true),
                        ]),
                    ]),
                    _cache[6] ||
                        (_cache[6] = createBaseVNode(
                            'p',
                            { class: 'text-xs text-muted-foreground' },
                            [
                                createTextVNode(
                                    ' The composer is opened with ',
                                ),
                                createBaseVNode('code', null, 'layer.layer()'),
                                createTextVNode(
                                    ", so this layer owns it. It posts the note itself, and the redirect lands back on this layer's own url — which rewrites this layer where it stands and closes the composer above it. ",
                                ),
                            ],
                            -1,
                        )),
                    createBaseVNode('div', _hoisted_10, [
                        createVNode(
                            unref(Button_default),
                            {
                                size: 'sm',
                                onClick: compose,
                            },
                            {
                                default: withCtx(() => [
                                    ...(_cache[4] ||
                                        (_cache[4] = [
                                            createTextVNode('Add a note', -1),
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
                                    _cache[0] ||
                                    (_cache[0] = ($event) =>
                                        unref(layer).close()),
                            },
                            {
                                default: withCtx(() => [
                                    ...(_cache[5] ||
                                        (_cache[5] = [
                                            createTextVNode(
                                                'Close this level',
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
export { StackedContact_default as default };
