import {
    A as computed,
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    L as defineComponent,
    M as createBlock,
    N as createCommentVNode,
    Ot as normalizeClass,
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
//#region resources/js/pages/Features/Layers/WizardStep.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'space-y-5' };
var _hoisted_2 = { class: 'flex gap-2 text-xs' };
var _hoisted_3 = { class: 'text-sm' };
var _hoisted_4 = { class: 'flex flex-wrap items-center gap-2 border-t pt-4' };
//#endregion
//#region resources/js/pages/Features/Layers/WizardStep.vue
var WizardStep_default = /* @__PURE__ */ defineComponent({
    __name: 'WizardStep',
    props: {
        step: {},
        steps: {},
        blurb: {},
    },
    setup(__props) {
        const props = __props;
        const layer = useLayer();
        const index = computed(() => props.steps.indexOf(props.step));
        const next = computed(() => props.steps[index.value + 1] ?? null);
        const previous = computed(() => props.steps[index.value - 1] ?? null);
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock('div', _hoisted_1, [
                    createBaseVNode('ol', _hoisted_2, [
                        (openBlock(true),
                        createElementBlock(
                            Fragment,
                            null,
                            renderList(__props.steps, (name, i) => {
                                return (
                                    openBlock(),
                                    createElementBlock(
                                        'li',
                                        {
                                            key: name,
                                            class: normalizeClass([
                                                'rounded px-2 py-1 capitalize',
                                                i === index.value
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-muted text-muted-foreground',
                                            ]),
                                        },
                                        toDisplayString(name),
                                        3,
                                    )
                                );
                            }),
                            128,
                        )),
                    ]),
                    createBaseVNode(
                        'p',
                        _hoisted_3,
                        toDisplayString(__props.blurb),
                        1,
                    ),
                    _cache[6] ||
                        (_cache[6] = createBaseVNode(
                            'p',
                            { class: 'text-xs text-muted-foreground' },
                            [
                                createTextVNode(
                                    ' The stack is still one layer deep. Stepping is an ordinary link to another url that happens to answer with the same key, and it carries ',
                                ),
                                createBaseVNode(
                                    'code',
                                    null,
                                    'view-transition',
                                ),
                                createTextVNode(
                                    ', so the browser animates this layer alone while the page underneath sits still. ',
                                ),
                            ],
                            -1,
                        )),
                    createBaseVNode('div', _hoisted_4, [
                        previous.value
                            ? (openBlock(),
                              createBlock(
                                  unref(Button_default),
                                  {
                                      key: 0,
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
                                                  ).wizard.step(previous.value),
                                                  'view-transition': '',
                                              },
                                              {
                                                  default: withCtx(() => [
                                                      ...(_cache[1] ||
                                                          (_cache[1] = [
                                                              createTextVNode(
                                                                  'Back',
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
                              ))
                            : createCommentVNode('', true),
                        next.value
                            ? (openBlock(),
                              createBlock(
                                  unref(Button_default),
                                  {
                                      key: 1,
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
                                                  ).wizard.step(next.value),
                                                  'view-transition': '',
                                              },
                                              {
                                                  default: withCtx(() => [
                                                      ...(_cache[2] ||
                                                          (_cache[2] = [
                                                              createTextVNode(
                                                                  'Next',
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
                              ))
                            : (openBlock(),
                              createBlock(
                                  unref(Button_default),
                                  {
                                      key: 2,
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
                                                  createTextVNode('Finish', -1),
                                              ])),
                                      ]),
                                      _: 1,
                                  },
                              )),
                        createVNode(
                            unref(Button_default),
                            {
                                variant: 'ghost',
                                size: 'sm',
                                'as-child': '',
                            },
                            {
                                default: withCtx(() => [
                                    createVNode(
                                        unref(link_default),
                                        { href: unref(layers).wizard.help() },
                                        {
                                            default: withCtx(() => [
                                                ...(_cache[4] ||
                                                    (_cache[4] = [
                                                        createTextVNode(
                                                            'What is a key?',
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
                                class: 'ml-auto',
                                'as-child': '',
                            },
                            {
                                default: withCtx(() => [
                                    createVNode(
                                        unref(link_default),
                                        { href: unref(layers).local() },
                                        {
                                            default: withCtx(() => [
                                                ...(_cache[5] ||
                                                    (_cache[5] = [
                                                        createTextVNode(
                                                            'Leave the wizard',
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
export { WizardStep_default as default };
