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
    s as link_default,
} from './dist-Dp9eE07h.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/Organization.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-4' };
var _hoisted_2 = { class: 'divide-y' };
var _hoisted_3 = { class: 'min-w-0' };
var _hoisted_4 = { class: 'truncate text-sm font-medium' };
var _hoisted_5 = { class: 'truncate text-xs text-muted-foreground' };
var _hoisted_6 = { class: 'flex justify-end border-t pt-4' };
//#endregion
//#region resources/js/pages/Features/Layers/Organization.vue
var Organization_default = /* @__PURE__ */ defineComponent({
    __name: 'Organization',
    props: {
        organization: {},
        contacts: {},
    },
    setup(__props) {
        const props = __props;
        const layer = useLayer();
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    _cache[3] ||
                        (_cache[3] = createBaseVNode(
                            'p',
                            { class: 'text-sm text-muted-foreground' },
                            ' Level 1. Every link in here is a link inside a layer, so it opens over this one rather than replacing the page underneath. ',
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
                                            class: 'flex items-center justify-between gap-3 py-2',
                                        },
                                        [
                                            createBaseVNode('div', _hoisted_3, [
                                                createBaseVNode(
                                                    'p',
                                                    _hoisted_4,
                                                    toDisplayString(
                                                        contact.first_name,
                                                    ) +
                                                        ' ' +
                                                        toDisplayString(
                                                            contact.last_name,
                                                        ),
                                                    1,
                                                ),
                                                createBaseVNode(
                                                    'p',
                                                    _hoisted_5,
                                                    toDisplayString(
                                                        contact.email ??
                                                            'No email',
                                                    ),
                                                    1,
                                                ),
                                            ]),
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
                                                                href: unref(
                                                                    layers,
                                                                ).organization.contact(
                                                                    [
                                                                        props
                                                                            .organization
                                                                            .id,
                                                                        contact.id,
                                                                    ],
                                                                ),
                                                                'data-test':
                                                                    'open-contact',
                                                            },
                                                            {
                                                                default:
                                                                    withCtx(
                                                                        () => [
                                                                            ...(_cache[1] ||
                                                                                (_cache[1] =
                                                                                    [
                                                                                        createTextVNode(
                                                                                            'Open',
                                                                                            -1,
                                                                                        ),
                                                                                    ])),
                                                                        ],
                                                                    ),
                                                                _: 1,
                                                            },
                                                            8,
                                                            ['href'],
                                                        ),
                                                    ]),
                                                    _: 2,
                                                },
                                                1024,
                                            ),
                                        ],
                                    )
                                );
                            }),
                            128,
                        )),
                    ]),
                    createBaseVNode('div', _hoisted_6, [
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
                                    ...(_cache[2] ||
                                        (_cache[2] = [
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
export { Organization_default as default };
