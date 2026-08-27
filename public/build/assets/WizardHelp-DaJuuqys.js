import {
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    P as createElementBlock,
    X as openBlock,
    ct as withCtx,
    j as createBaseVNode,
    s as link_default,
} from './dist-Dp9eE07h.js';
import { c as Button_default } from './app-8XxPC1Rj.js';
import { t as layers } from './layers-DwhnqBEL.js';
//#region resources/js/pages/Features/Layers/WizardHelp.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-4' };
var _hoisted_2 = { class: 'flex flex-col gap-2 border-t pt-4' };
//#endregion
//#region resources/js/pages/Features/Layers/WizardHelp.vue
var WizardHelp_default = /* @__PURE__ */ defineComponent({
    __name: 'WizardHelp',
    setup(__props) {
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    _cache[2] ||
                        (_cache[2] = createBaseVNode(
                            'p',
                            { class: 'text-sm text-muted-foreground' },
                            ' This slideover declares a key of its own, so opening it from a step stacks it on top of the wizard rather than replacing it. ',
                            -1,
                        )),
                    _cache[3] ||
                        (_cache[3] = createBaseVNode(
                            'p',
                            { class: 'text-sm text-muted-foreground' },
                            " Jumping to a step from here answers with the wizard's key. That rewrites the wizard underneath and closes this layer on the way. ",
                            -1,
                        )),
                    createBaseVNode('div', _hoisted_2, [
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
                                            href: unref(layers).wizard.step(
                                                'details',
                                            ),
                                        },
                                        {
                                            default: withCtx(() => [
                                                ...(_cache[0] ||
                                                    (_cache[0] = [
                                                        createTextVNode(
                                                            'Jump back to step one',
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
                                variant: 'outline',
                                size: 'sm',
                                'as-child': '',
                            },
                            {
                                default: withCtx(() => [
                                    createVNode(
                                        unref(link_default),
                                        {
                                            href: unref(layers).wizard.step(
                                                'review',
                                            ),
                                        },
                                        {
                                            default: withCtx(() => [
                                                ...(_cache[1] ||
                                                    (_cache[1] = [
                                                        createTextVNode(
                                                            'Jump ahead to review',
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
                    ]),
                ])
            );
        };
    },
});
//#endregion
export { WizardHelp_default as default };
