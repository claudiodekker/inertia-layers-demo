import {
    $ as renderSlot,
    Et as unref,
    L as defineComponent,
    Ot as normalizeClass,
    P as createElementBlock,
    X as openBlock,
} from './dist-Dp9eE07h.js';
import { _ as cn } from './app-8XxPC1Rj.js';
//#endregion
//#region resources/js/components/ui/card/CardDescription.vue
var CardDescription_default = /* @__PURE__ */ defineComponent({
    __name: 'CardDescription',
    props: { class: { type: [Boolean, null, String, Object, Array] } },
    setup(__props) {
        const props = __props;
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    'p',
                    {
                        'data-slot': 'card-description',
                        class: normalizeClass(
                            unref(cn)(
                                'text-muted-foreground text-sm',
                                props.class,
                            ),
                        ),
                    },
                    [renderSlot(_ctx.$slots, 'default')],
                    2,
                )
            );
        };
    },
});
//#endregion
export { CardDescription_default as t };
