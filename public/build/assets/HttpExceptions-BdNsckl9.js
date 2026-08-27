import {
    D as Fragment,
    Et as unref,
    F as createTextVNode,
    I as createVNode,
    J as onUnmounted,
    L as defineComponent,
    Nt as router,
    P as createElementBlock,
    Q as renderList,
    X as openBlock,
    a as head_default,
    ct as withCtx,
    j as createBaseVNode,
    jt as toDisplayString,
    s as link_default,
    yt as ref,
} from './dist-Dp9eE07h.js';
import { t as AppLayout_default } from './AppLayout-DIxPmul2.js';
import { t as CodeBlock_default } from './CodeBlock-DSuSNe7t.js';
import { c as Button_default, n as Badge_default } from './app-8XxPC1Rj.js';
import {
    n as formSafeOptions,
    r as queryParams,
} from './wayfinder-D1bvHMqw.js';
import {
    n as FeatureCard_default,
    t as FeatureHeader_default,
} from './FeatureHeader-Cuo4d4Sk.js';
//#region resources/js/wayfinder/App/Http/Controllers/Feature/NetworkErrorController.ts
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptions
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:10
 * @route "/features/errors/http-exceptions"
 */
var httpExceptions = (options) => ({
    url: httpExceptions.url(options),
    method: 'get',
});
httpExceptions.definition = {
    methods: ['get', 'head'],
    url: '/features/errors/http-exceptions',
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptions
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:10
 * @route "/features/errors/http-exceptions"
 */
httpExceptions.url = (options) => {
    return httpExceptions.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptions
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:10
 * @route "/features/errors/http-exceptions"
 */
httpExceptions.get = (options) => ({
    url: httpExceptions.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptions
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:10
 * @route "/features/errors/http-exceptions"
 */
httpExceptions.head = (options) => ({
    url: httpExceptions.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptions
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:10
 * @route "/features/errors/http-exceptions"
 */
var httpExceptionsForm = (options) => ({
    action: httpExceptions.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptions
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:10
 * @route "/features/errors/http-exceptions"
 */
httpExceptionsForm.get = (options) => ({
    action: httpExceptions.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptions
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:10
 * @route "/features/errors/http-exceptions"
 */
httpExceptionsForm.head = (options) => ({
    action: httpExceptions.url(formSafeOptions('head', options)),
    method: 'get',
});
httpExceptions.form = httpExceptionsForm;
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException403
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:15
 * @route "/features/errors/http-exceptions/403"
 */
var httpException403 = (options) => ({
    url: httpException403.url(options),
    method: 'get',
});
httpException403.definition = {
    methods: ['get', 'head'],
    url: '/features/errors/http-exceptions/403',
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException403
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:15
 * @route "/features/errors/http-exceptions/403"
 */
httpException403.url = (options) => {
    return httpException403.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException403
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:15
 * @route "/features/errors/http-exceptions/403"
 */
httpException403.get = (options) => ({
    url: httpException403.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException403
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:15
 * @route "/features/errors/http-exceptions/403"
 */
httpException403.head = (options) => ({
    url: httpException403.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException403
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:15
 * @route "/features/errors/http-exceptions/403"
 */
var httpException403Form = (options) => ({
    action: httpException403.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException403
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:15
 * @route "/features/errors/http-exceptions/403"
 */
httpException403Form.get = (options) => ({
    action: httpException403.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException403
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:15
 * @route "/features/errors/http-exceptions/403"
 */
httpException403Form.head = (options) => ({
    action: httpException403.url(formSafeOptions('head', options)),
    method: 'get',
});
httpException403.form = httpException403Form;
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException404
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:20
 * @route "/features/errors/http-exceptions/404"
 */
var httpException404 = (options) => ({
    url: httpException404.url(options),
    method: 'get',
});
httpException404.definition = {
    methods: ['get', 'head'],
    url: '/features/errors/http-exceptions/404',
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException404
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:20
 * @route "/features/errors/http-exceptions/404"
 */
httpException404.url = (options) => {
    return httpException404.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException404
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:20
 * @route "/features/errors/http-exceptions/404"
 */
httpException404.get = (options) => ({
    url: httpException404.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException404
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:20
 * @route "/features/errors/http-exceptions/404"
 */
httpException404.head = (options) => ({
    url: httpException404.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException404
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:20
 * @route "/features/errors/http-exceptions/404"
 */
var httpException404Form = (options) => ({
    action: httpException404.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException404
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:20
 * @route "/features/errors/http-exceptions/404"
 */
httpException404Form.get = (options) => ({
    action: httpException404.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException404
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:20
 * @route "/features/errors/http-exceptions/404"
 */
httpException404Form.head = (options) => ({
    action: httpException404.url(formSafeOptions('head', options)),
    method: 'get',
});
httpException404.form = httpException404Form;
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException500
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:25
 * @route "/features/errors/http-exceptions/500"
 */
var httpException500 = (options) => ({
    url: httpException500.url(options),
    method: 'get',
});
httpException500.definition = {
    methods: ['get', 'head'],
    url: '/features/errors/http-exceptions/500',
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException500
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:25
 * @route "/features/errors/http-exceptions/500"
 */
httpException500.url = (options) => {
    return httpException500.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException500
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:25
 * @route "/features/errors/http-exceptions/500"
 */
httpException500.get = (options) => ({
    url: httpException500.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException500
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:25
 * @route "/features/errors/http-exceptions/500"
 */
httpException500.head = (options) => ({
    url: httpException500.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException500
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:25
 * @route "/features/errors/http-exceptions/500"
 */
var httpException500Form = (options) => ({
    action: httpException500.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException500
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:25
 * @route "/features/errors/http-exceptions/500"
 */
httpException500Form.get = (options) => ({
    action: httpException500.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpException500
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:25
 * @route "/features/errors/http-exceptions/500"
 */
httpException500Form.head = (options) => ({
    action: httpException500.url(formSafeOptions('head', options)),
    method: 'get',
});
httpException500.form = httpException500Form;
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptionUnhandled
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:30
 * @route "/features/errors/http-exceptions/unhandled"
 */
var httpExceptionUnhandled = (options) => ({
    url: httpExceptionUnhandled.url(options),
    method: 'get',
});
httpExceptionUnhandled.definition = {
    methods: ['get', 'head'],
    url: '/features/errors/http-exceptions/unhandled',
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptionUnhandled
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:30
 * @route "/features/errors/http-exceptions/unhandled"
 */
httpExceptionUnhandled.url = (options) => {
    return httpExceptionUnhandled.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptionUnhandled
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:30
 * @route "/features/errors/http-exceptions/unhandled"
 */
httpExceptionUnhandled.get = (options) => ({
    url: httpExceptionUnhandled.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptionUnhandled
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:30
 * @route "/features/errors/http-exceptions/unhandled"
 */
httpExceptionUnhandled.head = (options) => ({
    url: httpExceptionUnhandled.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptionUnhandled
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:30
 * @route "/features/errors/http-exceptions/unhandled"
 */
var httpExceptionUnhandledForm = (options) => ({
    action: httpExceptionUnhandled.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptionUnhandled
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:30
 * @route "/features/errors/http-exceptions/unhandled"
 */
httpExceptionUnhandledForm.get = (options) => ({
    action: httpExceptionUnhandled.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::httpExceptionUnhandled
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:30
 * @route "/features/errors/http-exceptions/unhandled"
 */
httpExceptionUnhandledForm.head = (options) => ({
    action: httpExceptionUnhandled.url(formSafeOptions('head', options)),
    method: 'get',
});
httpExceptionUnhandled.form = httpExceptionUnhandledForm;
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::networkErrors
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:35
 * @route "/features/errors/network-errors"
 */
var networkErrors = (options) => ({
    url: networkErrors.url(options),
    method: 'get',
});
networkErrors.definition = {
    methods: ['get', 'head'],
    url: '/features/errors/network-errors',
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::networkErrors
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:35
 * @route "/features/errors/network-errors"
 */
networkErrors.url = (options) => {
    return networkErrors.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::networkErrors
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:35
 * @route "/features/errors/network-errors"
 */
networkErrors.get = (options) => ({
    url: networkErrors.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::networkErrors
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:35
 * @route "/features/errors/network-errors"
 */
networkErrors.head = (options) => ({
    url: networkErrors.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::networkErrors
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:35
 * @route "/features/errors/network-errors"
 */
var networkErrorsForm = (options) => ({
    action: networkErrors.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::networkErrors
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:35
 * @route "/features/errors/network-errors"
 */
networkErrorsForm.get = (options) => ({
    action: networkErrors.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\NetworkErrorController::networkErrors
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/NetworkErrorController.php:35
 * @route "/features/errors/network-errors"
 */
networkErrorsForm.head = (options) => ({
    action: networkErrors.url(formSafeOptions('head', options)),
    method: 'get',
});
networkErrors.form = networkErrorsForm;
//#endregion
//#region resources/js/pages/Features/Errors/HttpExceptions.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: 'flex h-full flex-1 flex-col gap-6 p-4' };
var _hoisted_2 = { class: 'grid gap-6 lg:grid-cols-2' };
var _hoisted_3 = { class: 'flex flex-wrap gap-2' };
var _hoisted_4 = { class: 'space-y-4' };
var _hoisted_5 = { class: 'flex items-center gap-3' };
var _hoisted_6 = {
    key: 0,
    class: 'max-h-48 space-y-1 overflow-y-auto',
};
var _hoisted_7 = {
    key: 1,
    class: 'text-xs text-muted-foreground',
};
var _hoisted_8 = { class: 'grid gap-3 sm:grid-cols-2' };
//#endregion
//#region resources/js/pages/Features/Errors/HttpExceptions.vue
var HttpExceptions_default = /* @__PURE__ */ defineComponent({
    __name: 'HttpExceptions',
    setup(__props) {
        const breadcrumbs = [
            { title: 'Error Handling' },
            { title: 'HTTP Exceptions' },
        ];
        const eventLog = ref([]);
        const interceptEnabled = ref(false);
        let removeListener = null;
        function log(message) {
            eventLog.value.unshift(
                `${/* @__PURE__ */ new Date().toLocaleTimeString()} - ${message}`,
            );
            if (eventLog.value.length > 15) eventLog.value.pop();
        }
        function toggleIntercept() {
            if (interceptEnabled.value) {
                removeListener?.();
                removeListener = null;
                interceptEnabled.value = false;
                log('Global httpException listener removed');
            } else {
                removeListener = router.on('httpException', (event) => {
                    event.preventDefault();
                    log(
                        `Intercepted HTTP ${event.detail.response.status}. Default error modal suppressed.`,
                    );
                });
                interceptEnabled.value = true;
                log('Global httpException listener registered');
            }
        }
        function triggerUnhandledError() {
            router.get(
                httpExceptionUnhandled.url(),
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                    onHttpException: (response) => {
                        log(
                            `onHttpException callback fired: HTTP ${response.status}`,
                        );
                        if (interceptEnabled.value) return false;
                    },
                },
            );
        }
        onUnmounted(() => {
            removeListener?.();
        });
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createElementBlock(
                    Fragment,
                    null,
                    [
                        createVNode(unref(head_default), {
                            title: 'HTTP Exceptions',
                        }),
                        createVNode(
                            AppLayout_default,
                            { breadcrumbs },
                            {
                                default: withCtx(() => [
                                    createBaseVNode('div', _hoisted_1, [
                                        createVNode(
                                            FeatureHeader_default,
                                            {
                                                title: 'HTTP Exceptions',
                                                docs: 'advanced/error-handling',
                                                controller:
                                                    'app/Http/Controllers/Feature/NetworkErrorController.php#L10',
                                            },
                                            {
                                                default: withCtx(() => [
                                                    ...(_cache[1] ||
                                                        (_cache[1] = [
                                                            createTextVNode(
                                                                ' Errors handled by ',
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                'handleExceptionsUsing()',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                ' render as full Inertia pages. Unhandled errors can be intercepted client-side with ',
                                                                -1,
                                                            ),
                                                            createBaseVNode(
                                                                'code',
                                                                {
                                                                    class: 'text-xs',
                                                                },
                                                                'onHttpException',
                                                                -1,
                                                            ),
                                                            createTextVNode(
                                                                '. ',
                                                                -1,
                                                            ),
                                                        ])),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        createBaseVNode('div', _hoisted_2, [
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    title: 'Server-Handled Errors',
                                                    description:
                                                        "These status codes are handled by handleExceptionsUsing() and render the ErrorPage component. Use your browser's back button to return.",
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_3,
                                                            [
                                                                createVNode(
                                                                    unref(
                                                                        Button_default,
                                                                    ),
                                                                    {
                                                                        'as-child':
                                                                            '',
                                                                        variant:
                                                                            'outline',
                                                                        size: 'sm',
                                                                    },
                                                                    {
                                                                        default:
                                                                            withCtx(
                                                                                () => [
                                                                                    createVNode(
                                                                                        unref(
                                                                                            link_default,
                                                                                        ),
                                                                                        {
                                                                                            href: unref(
                                                                                                httpException403,
                                                                                            ).url(),
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                withCtx(
                                                                                                    () => [
                                                                                                        ...(_cache[2] ||
                                                                                                            (_cache[2] =
                                                                                                                [
                                                                                                                    createTextVNode(
                                                                                                                        ' 403 Forbidden ',
                                                                                                                        -1,
                                                                                                                    ),
                                                                                                                ])),
                                                                                                    ],
                                                                                                ),
                                                                                            _: 1,
                                                                                        },
                                                                                        8,
                                                                                        [
                                                                                            'href',
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                                createVNode(
                                                                    unref(
                                                                        Button_default,
                                                                    ),
                                                                    {
                                                                        'as-child':
                                                                            '',
                                                                        variant:
                                                                            'outline',
                                                                        size: 'sm',
                                                                    },
                                                                    {
                                                                        default:
                                                                            withCtx(
                                                                                () => [
                                                                                    createVNode(
                                                                                        unref(
                                                                                            link_default,
                                                                                        ),
                                                                                        {
                                                                                            href: unref(
                                                                                                httpException404,
                                                                                            ).url(),
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                withCtx(
                                                                                                    () => [
                                                                                                        ...(_cache[3] ||
                                                                                                            (_cache[3] =
                                                                                                                [
                                                                                                                    createTextVNode(
                                                                                                                        ' 404 Not Found ',
                                                                                                                        -1,
                                                                                                                    ),
                                                                                                                ])),
                                                                                                    ],
                                                                                                ),
                                                                                            _: 1,
                                                                                        },
                                                                                        8,
                                                                                        [
                                                                                            'href',
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                                createVNode(
                                                                    unref(
                                                                        Button_default,
                                                                    ),
                                                                    {
                                                                        'as-child':
                                                                            '',
                                                                        variant:
                                                                            'destructive',
                                                                        size: 'sm',
                                                                    },
                                                                    {
                                                                        default:
                                                                            withCtx(
                                                                                () => [
                                                                                    createVNode(
                                                                                        unref(
                                                                                            link_default,
                                                                                        ),
                                                                                        {
                                                                                            href: unref(
                                                                                                httpException500,
                                                                                            ).url(),
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                withCtx(
                                                                                                    () => [
                                                                                                        ...(_cache[4] ||
                                                                                                            (_cache[4] =
                                                                                                                [
                                                                                                                    createTextVNode(
                                                                                                                        ' 500 Server Error ',
                                                                                                                        -1,
                                                                                                                    ),
                                                                                                                ])),
                                                                                                    ],
                                                                                                ),
                                                                                            _: 1,
                                                                                        },
                                                                                        8,
                                                                                        [
                                                                                            'href',
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                            ],
                                                        ),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    title: 'Client-Side Interception',
                                                    description:
                                                        'Errors NOT handled server-side trigger the httpException event. Enable interception to suppress the default error modal and stay on this page.',
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_4,
                                                            [
                                                                createBaseVNode(
                                                                    'div',
                                                                    _hoisted_5,
                                                                    [
                                                                        createVNode(
                                                                            unref(
                                                                                Button_default,
                                                                            ),
                                                                            {
                                                                                variant:
                                                                                    interceptEnabled.value
                                                                                        ? 'default'
                                                                                        : 'outline',
                                                                                size: 'sm',
                                                                                onClick:
                                                                                    toggleIntercept,
                                                                            },
                                                                            {
                                                                                default:
                                                                                    withCtx(
                                                                                        () => [
                                                                                            createTextVNode(
                                                                                                toDisplayString(
                                                                                                    interceptEnabled.value
                                                                                                        ? 'Disable'
                                                                                                        : 'Enable',
                                                                                                ) +
                                                                                                    ' Interception ',
                                                                                                1,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                            8,
                                                                            [
                                                                                'variant',
                                                                            ],
                                                                        ),
                                                                        createVNode(
                                                                            unref(
                                                                                Badge_default,
                                                                            ),
                                                                            {
                                                                                variant:
                                                                                    interceptEnabled.value
                                                                                        ? 'default'
                                                                                        : 'secondary',
                                                                            },
                                                                            {
                                                                                default:
                                                                                    withCtx(
                                                                                        () => [
                                                                                            createTextVNode(
                                                                                                toDisplayString(
                                                                                                    interceptEnabled.value
                                                                                                        ? 'Active'
                                                                                                        : 'Inactive',
                                                                                                ),
                                                                                                1,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                            8,
                                                                            [
                                                                                'variant',
                                                                            ],
                                                                        ),
                                                                    ],
                                                                ),
                                                                createVNode(
                                                                    unref(
                                                                        Button_default,
                                                                    ),
                                                                    {
                                                                        variant:
                                                                            'outline',
                                                                        size: 'sm',
                                                                        onClick:
                                                                            triggerUnhandledError,
                                                                    },
                                                                    {
                                                                        default:
                                                                            withCtx(
                                                                                () => [
                                                                                    ...(_cache[5] ||
                                                                                        (_cache[5] =
                                                                                            [
                                                                                                createTextVNode(
                                                                                                    " 418 I'm a Teapot ",
                                                                                                    -1,
                                                                                                ),
                                                                                            ])),
                                                                                ],
                                                                            ),
                                                                        _: 1,
                                                                    },
                                                                ),
                                                                _cache[6] ||
                                                                    (_cache[6] =
                                                                        createBaseVNode(
                                                                            'p',
                                                                            {
                                                                                class: 'text-xs text-muted-foreground',
                                                                            },
                                                                            [
                                                                                createTextVNode(
                                                                                    ' Without interception, this shows the default error modal. With interception enabled, ',
                                                                                ),
                                                                                createBaseVNode(
                                                                                    'code',
                                                                                    null,
                                                                                    'event.preventDefault()',
                                                                                ),
                                                                                createTextVNode(
                                                                                    ' suppresses it. ',
                                                                                ),
                                                                            ],
                                                                            -1,
                                                                        )),
                                                            ],
                                                        ),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    'info-card': '',
                                                    class: 'lg:col-span-2',
                                                    title: 'Event Log',
                                                },
                                                {
                                                    'header-action': withCtx(
                                                        () => [
                                                            createVNode(
                                                                unref(
                                                                    Button_default,
                                                                ),
                                                                {
                                                                    variant:
                                                                        'ghost',
                                                                    size: 'sm',
                                                                    onClick:
                                                                        _cache[0] ||
                                                                        (_cache[0] =
                                                                            (
                                                                                $event,
                                                                            ) =>
                                                                                (eventLog.value =
                                                                                    [])),
                                                                },
                                                                {
                                                                    default:
                                                                        withCtx(
                                                                            () => [
                                                                                ...(_cache[7] ||
                                                                                    (_cache[7] =
                                                                                        [
                                                                                            createTextVNode(
                                                                                                'Clear',
                                                                                                -1,
                                                                                            ),
                                                                                        ])),
                                                                            ],
                                                                        ),
                                                                    _: 1,
                                                                },
                                                            ),
                                                        ],
                                                    ),
                                                    default: withCtx(() => [
                                                        eventLog.value.length
                                                            ? (openBlock(),
                                                              createElementBlock(
                                                                  'div',
                                                                  _hoisted_6,
                                                                  [
                                                                      (openBlock(
                                                                          true,
                                                                      ),
                                                                      createElementBlock(
                                                                          Fragment,
                                                                          null,
                                                                          renderList(
                                                                              eventLog.value,
                                                                              (
                                                                                  entry,
                                                                                  i,
                                                                              ) => {
                                                                                  return (
                                                                                      openBlock(),
                                                                                      createElementBlock(
                                                                                          'div',
                                                                                          {
                                                                                              key: i,
                                                                                              class: 'rounded bg-muted px-2 py-1 font-mono text-xs',
                                                                                          },
                                                                                          toDisplayString(
                                                                                              entry,
                                                                                          ),
                                                                                          1,
                                                                                      )
                                                                                  );
                                                                              },
                                                                          ),
                                                                          128,
                                                                      )),
                                                                  ],
                                                              ))
                                                            : (openBlock(),
                                                              createElementBlock(
                                                                  'p',
                                                                  _hoisted_7,
                                                                  ' Enable interception and trigger an error to see events. ',
                                                              )),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            createVNode(
                                                FeatureCard_default,
                                                {
                                                    'info-card': '',
                                                    class: 'lg:col-span-2',
                                                    title: 'API Reference',
                                                },
                                                {
                                                    default: withCtx(() => [
                                                        createBaseVNode(
                                                            'div',
                                                            _hoisted_8,
                                                            [
                                                                createVNode(
                                                                    CodeBlock_default,
                                                                    {
                                                                        title: 'Server-side (handled):',
                                                                        code: "Inertia::handleExceptionsUsing(function (ExceptionResponse $response) {\n  if (in_array($response->statusCode(), [403, 404, 419, 429, 500, 503])) {\n    return $response->render('ErrorPage', [\n      'status' => $response->statusCode(),\n    ])->withSharedData();\n  }\n});",
                                                                    },
                                                                ),
                                                                createVNode(
                                                                    CodeBlock_default,
                                                                    {
                                                                        title: 'Client-side (intercepted):',
                                                                        code: "router.on('httpException', (event) => {\n  console.log(event.detail.response)\n  event.preventDefault()\n})",
                                                                    },
                                                                ),
                                                            ],
                                                        ),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                        ]),
                                    ]),
                                ]),
                                _: 1,
                            },
                        ),
                    ],
                    64,
                )
            );
        };
    },
});
//#endregion
export { HttpExceptions_default as default };
