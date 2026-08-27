import {
    $ as renderSlot,
    A as computed,
    B as h,
    Ct as toRefs,
    Dt as camelize,
    Et as unref,
    G as nextTick,
    H as inject,
    I as createVNode,
    J as onUnmounted,
    L as defineComponent,
    M as createBlock,
    Mt as toHandlerKey,
    R as getCurrentInstance,
    St as toRef,
    X as openBlock,
    Z as provide,
    at as watch,
    ct as withCtx,
    ht as markRaw,
    ot as watchEffect,
    rt as useId$1,
    v as vue_runtime_esm_bundler_exports,
    yt as ref,
} from './dist-Dp9eE07h.js';
import {
    d as isClient,
    i as unrefElement,
    n as defaultWindow,
    s as useVModel,
} from './useForwardExpose-CkA18Q2e.js';
import {
    d as renderSlotFragments,
    l as Primitive,
    u as Slot,
} from './app-8XxPC1Rj.js';
import {
    n as formSafeOptions,
    r as queryParams,
} from './wayfinder-D1bvHMqw.js';
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/shared/createContext.js
/**
 * @param providerComponentName - The name(s) of the component(s) providing the context.
 *
 * There are situations where context can come from multiple components. In such cases, you might need to give an array of component names to provide your context, instead of just a single string.
 *
 * @param contextName The description for injection key symbol.
 */
function createContext(providerComponentName, contextName) {
    const symbolDescription =
        typeof providerComponentName === 'string' && !contextName
            ? `${providerComponentName}Context`
            : contextName;
    const injectionKey = Symbol(symbolDescription);
    /**
     * @param fallback The context value to return if the injection fails.
     *
     * @throws When context injection failed and no fallback is specified.
     * This happens when the component injecting the context is not a child of the root component providing the context.
     */
    const injectContext = (fallback) => {
        const context = inject(injectionKey, fallback);
        if (context) return context;
        if (context === null) return context;
        throw new Error(
            `Injection \`${injectionKey.toString()}\` not found. Component must be used within ${Array.isArray(providerComponentName) ? `one of the following components: ${providerComponentName.join(', ')}` : `\`${providerComponentName}\``}`,
        );
    };
    const provideContext = (contextValue) => {
        provide(injectionKey, contextValue);
        return contextValue;
    };
    return [injectContext, provideContext];
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/shared/getActiveElement.js
function getActiveElement() {
    let activeElement = document.activeElement;
    if (activeElement == null) return null;
    while (
        activeElement != null &&
        activeElement.shadowRoot != null &&
        activeElement.shadowRoot.activeElement != null
    )
        activeElement = activeElement.shadowRoot.activeElement;
    return activeElement;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/shared/nullish.js
function isNullish(value) {
    return value === null || value === void 0;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/ConfigProvider/ConfigProvider.js
var [injectConfigProviderContext, provideConfigProviderContext] =
    /*#__PURE__*/ createContext('ConfigProvider');
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/shared/useDirection.js
/**
 * The `useDirection` function provides a way to access the current direction in your application.
 * @param {Ref<Direction | undefined>} [dir] - An optional ref containing the direction (ltr or rtl).
 * @returns  computed value that combines with the resolved direction.
 */
function useDirection(dir) {
    const context = injectConfigProviderContext({ dir: ref('ltr') });
    return computed(() => dir?.value || context.dir?.value || 'ltr');
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/shared/useEmitAsProps.js
/**
 * The `useEmitAsProps` function is a TypeScript utility that converts emitted events into props for a
 * Vue component.
 *
 * @template Name - The event name string union type.
 * @template Fn - The emit function type.
 *
 * @param emit - The `emit` parameter is a function that is used to emit events from a component. It
 *
 * takes two parameters: `name` which is the name of the event to be emitted, and `...args` which are
 * the arguments to be passed along with the event.
 * @returns The function `useEmitAsProps` returns an object that maps event names to functions that
 * call the `emit` function with the corresponding event name and arguments.
 */
function useEmitAsProps(emit) {
    const vm = getCurrentInstance();
    const events = vm?.type.emits;
    const result = {};
    if (!events?.length)
        console.warn(
            `No emitted event found. Please check component: ${vm?.type.__name}`,
        );
    events?.forEach((ev) => {
        result[toHandlerKey(camelize(ev))] = (...arg) => emit(ev, ...arg);
    });
    return result;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/shared/useForwardProps.js
/**
 * The `useForwardProps` function in TypeScript takes in a set of props and returns a computed value
 * that combines default props with assigned props from the current instance.
 * @param {T} props - The `props` parameter is an object that represents the props passed to a
 * component.
 * @returns computed value that combines the default props, preserved props, and assigned props.
 */
function useForwardProps(props) {
    const vm = getCurrentInstance();
    const defaultProps = Object.keys(vm?.type.props ?? {}).reduce(
        (prev, curr) => {
            const defaultValue = (vm?.type.props[curr]).default;
            if (defaultValue !== void 0) prev[curr] = defaultValue;
            return prev;
        },
        {},
    );
    const refProps = toRef(props);
    return computed(() => {
        const preservedProps = {};
        const assignedProps = vm?.vnode.props ?? {};
        Object.keys(assignedProps).forEach((key) => {
            preservedProps[camelize(key)] = assignedProps[key];
        });
        return Object.keys({
            ...defaultProps,
            ...preservedProps,
        }).reduce((prev, curr) => {
            if (refProps.value[curr] !== void 0)
                prev[curr] = refProps.value[curr];
            return prev;
        }, {});
    });
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/shared/useForwardPropsEmits.js
function useForwardPropsEmits(props, emit) {
    const parsedProps = useForwardProps(props);
    const emitsAsProps = emit ? useEmitAsProps(emit) : {};
    return computed(() => ({
        ...parsedProps.value,
        ...emitsAsProps,
    }));
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/shared/useId.js
var count = 0;
/**
 * The `useId` function generates a unique identifier using a provided deterministic ID,
 * a configured `<ConfigProvider>` ID source, Vue's native `useId`, or a fallback counter.
 * @param {string | null | undefined} [deterministicId] - The `useId` function you provided takes an
 * optional parameter `deterministicId`, which can be a string, null, or undefined. If
 * `deterministicId` is provided, the function will return it. Otherwise, it will generate an id using
 * the configured ID source.
 */
function useId(deterministicId, prefix = 'reka') {
    if (deterministicId) return deterministicId;
    let id;
    const configProviderContext = injectConfigProviderContext({
        useId: void 0,
    });
    if (configProviderContext.useId) id = configProviderContext.useId();
    else if ('useId' in vue_runtime_esm_bundler_exports) id = useId$1?.();
    else id = `${++count}`;
    return prefix ? `${prefix}-${id}` : id;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/shared/useStateMachine.js
/**
 * The `useStateMachine` function is a TypeScript function that creates a state machine and returns the
 * current state and a dispatch function to update the state based on events.
 * @param initialState - The `initialState` parameter is the initial state of the state machine. It
 * represents the starting point of the state machine's state.
 * @param machine - The `machine` parameter is an object that represents a state machine. It should
 * have keys that correspond to the possible states of the machine, and the values should be objects
 * that represent the possible events and their corresponding next states.
 * @returns The `useStateMachine` function returns an object with two properties: `state` and
 * `dispatch`.
 */
function useStateMachine(initialState, machine) {
    const state = ref(initialState);
    function reducer(event) {
        return machine[state.value][event] ?? state.value;
    }
    const dispatch = (event) => {
        state.value = reducer(event);
    };
    return {
        state,
        dispatch,
    };
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/Presence/usePresence.js
function usePresence(present, node) {
    const stylesRef = ref({});
    const prevAnimationNameRef = ref('none');
    const prevPresentRef = ref(present);
    const initialState = present.value ? 'mounted' : 'unmounted';
    let timeoutId;
    const ownerWindow = node.value?.ownerDocument.defaultView ?? defaultWindow;
    const { state, dispatch } = useStateMachine(initialState, {
        mounted: {
            UNMOUNT: 'unmounted',
            ANIMATION_OUT: 'unmountSuspended',
        },
        unmountSuspended: {
            MOUNT: 'mounted',
            ANIMATION_END: 'unmounted',
        },
        unmounted: { MOUNT: 'mounted' },
    });
    const dispatchCustomEvent = (name) => {
        if (isClient) {
            const customEvent = new CustomEvent(name, {
                bubbles: false,
                cancelable: false,
            });
            node.value?.dispatchEvent(customEvent);
        }
    };
    watch(
        present,
        async (currentPresent, prevPresent) => {
            const hasPresentChanged = prevPresent !== currentPresent;
            await nextTick();
            if (hasPresentChanged) {
                const prevAnimationName = prevAnimationNameRef.value;
                const currentAnimationName = getAnimationName(node.value);
                if (currentPresent) {
                    dispatch('MOUNT');
                    dispatchCustomEvent('enter');
                    if (currentAnimationName === 'none')
                        dispatchCustomEvent('after-enter');
                } else if (
                    currentAnimationName === 'none' ||
                    currentAnimationName === 'undefined' ||
                    stylesRef.value?.display === 'none'
                ) {
                    dispatch('UNMOUNT');
                    dispatchCustomEvent('leave');
                    dispatchCustomEvent('after-leave');
                } else if (
                    prevPresent &&
                    prevAnimationName !== currentAnimationName
                ) {
                    dispatch('ANIMATION_OUT');
                    dispatchCustomEvent('leave');
                } else {
                    dispatch('UNMOUNT');
                    dispatchCustomEvent('after-leave');
                }
            }
        },
        { immediate: true },
    );
    /**
     * Triggering an ANIMATION_OUT during an ANIMATION_IN will fire an `animationcancel`
     * event for ANIMATION_IN after we have entered `unmountSuspended` state. So, we
     * make sure we only trigger ANIMATION_END for the currently active animation.
     */
    const handleAnimationEnd = (event) => {
        const currentAnimationName = getAnimationName(node.value);
        const isCurrentAnimation = currentAnimationName.includes(
            CSS.escape(event.animationName),
        );
        const directionName = state.value === 'mounted' ? 'enter' : 'leave';
        if (event.target === node.value && isCurrentAnimation) {
            dispatchCustomEvent(`after-${directionName}`);
            dispatch('ANIMATION_END');
            if (!prevPresentRef.value) {
                const currentFillMode = node.value.style.animationFillMode;
                node.value.style.animationFillMode = 'forwards';
                timeoutId = ownerWindow?.setTimeout(() => {
                    if (node.value?.style.animationFillMode === 'forwards')
                        node.value.style.animationFillMode = currentFillMode;
                });
            }
        }
        if (event.target === node.value && currentAnimationName === 'none')
            dispatch('ANIMATION_END');
    };
    const handleAnimationStart = (event) => {
        if (event.target === node.value)
            prevAnimationNameRef.value = getAnimationName(node.value);
    };
    const watcher = watch(
        node,
        (newNode, oldNode) => {
            if (newNode) {
                stylesRef.value = getComputedStyle(newNode);
                newNode.addEventListener(
                    'animationstart',
                    handleAnimationStart,
                );
                newNode.addEventListener('animationcancel', handleAnimationEnd);
                newNode.addEventListener('animationend', handleAnimationEnd);
            } else {
                dispatch('ANIMATION_END');
                if (timeoutId !== void 0) ownerWindow?.clearTimeout(timeoutId);
                oldNode?.removeEventListener(
                    'animationstart',
                    handleAnimationStart,
                );
                oldNode?.removeEventListener(
                    'animationcancel',
                    handleAnimationEnd,
                );
                oldNode?.removeEventListener(
                    'animationend',
                    handleAnimationEnd,
                );
            }
        },
        { immediate: true },
    );
    const stateWatcher = watch(state, () => {
        const currentAnimationName = getAnimationName(node.value);
        prevAnimationNameRef.value =
            state.value === 'mounted' ? currentAnimationName : 'none';
    });
    onUnmounted(() => {
        watcher();
        stateWatcher();
        if (node.value) {
            node.value.removeEventListener(
                'animationstart',
                handleAnimationStart,
            );
            node.value.removeEventListener(
                'animationcancel',
                handleAnimationEnd,
            );
            node.value.removeEventListener('animationend', handleAnimationEnd);
        }
        if (timeoutId !== void 0) ownerWindow?.clearTimeout(timeoutId);
    });
    return {
        isPresent: computed(() =>
            ['mounted', 'unmountSuspended'].includes(state.value),
        ),
    };
}
function getAnimationName(node) {
    return node ? getComputedStyle(node).animationName || 'none' : 'none';
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/Presence/Presence.js
var Presence_default = /*#__PURE__*/ defineComponent({
    name: 'Presence',
    props: {
        present: {
            type: Boolean,
            required: true,
        },
        forceMount: { type: Boolean },
    },
    slots: {},
    setup(props, { slots, expose }) {
        const { present, forceMount } = toRefs(props);
        const node = ref();
        const { isPresent } = usePresence(present, node);
        expose({ present: isPresent });
        let children = slots.default({ present: isPresent.value });
        children = renderSlotFragments(children || []);
        const instance = getCurrentInstance();
        if (children && children?.length > 1) {
            const componentName = instance?.parent?.type.name
                ? `<${instance.parent.type.name} />`
                : 'component';
            throw new Error(
                [
                    `Detected an invalid children for \`${componentName}\` for  \`Presence\` component.`,
                    '',
                    'Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.',
                    'You can apply a few solutions:',
                    [
                        'Provide a single child element so that `presence` directive attach correctly.',
                        'Ensure the first child is an actual element instead of a raw text node or comment node.',
                    ]
                        .map((line) => `  - ${line}`)
                        .join('\n'),
                ].join('\n'),
            );
        }
        return () => {
            if (forceMount.value || present.value || isPresent.value)
                return h(slots.default({ present: isPresent.value })[0], {
                    ref: (v) => {
                        const el = unrefElement(v);
                        if (typeof el?.hasAttribute === 'undefined') return el;
                        if (
                            el?.hasAttribute('data-reka-popper-content-wrapper')
                        )
                            node.value = el.firstElementChild;
                        else node.value = el;
                        return el;
                    },
                });
            else return null;
        };
    },
});
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/Primitive/usePrimitiveElement.js
function usePrimitiveElement() {
    const primitiveElement = ref();
    return {
        primitiveElement,
        currentElement: computed(() =>
            ['#text', '#comment'].includes(primitiveElement.value?.$el.nodeName)
                ? primitiveElement.value?.$el.nextElementSibling
                : unrefElement(primitiveElement),
        ),
    };
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/Collection/Collection.js
var ITEM_DATA_ATTR = 'data-reka-collection-item';
function useCollection(options = {}) {
    const { key = '', isProvider = false } = options;
    const injectionKey = `${key}CollectionProvider`;
    let context;
    if (isProvider) {
        const itemMap = ref(/* @__PURE__ */ new Map());
        context = {
            collectionRef: ref(),
            itemMap,
        };
        provide(injectionKey, context);
    } else context = inject(injectionKey);
    const getItems = (includeDisabledItem = false) => {
        const collectionNode = context.collectionRef.value;
        if (!collectionNode) return [];
        const orderedNodes = Array.from(
            collectionNode.querySelectorAll(`[${ITEM_DATA_ATTR}]`),
        );
        const orderMap = new Map(
            orderedNodes.map((node, index) => [node, index]),
        );
        const orderedItems = Array.from(context.itemMap.value.values()).sort(
            (a, b) => (orderMap.get(a.ref) ?? -1) - (orderMap.get(b.ref) ?? -1),
        );
        if (includeDisabledItem) return orderedItems;
        else return orderedItems.filter((i) => i.ref.dataset.disabled !== '');
    };
    const CollectionSlot = /*#__PURE__*/ defineComponent({
        name: 'CollectionSlot',
        inheritAttrs: false,
        setup(_, { slots, attrs }) {
            const { primitiveElement, currentElement } = usePrimitiveElement();
            watch(currentElement, () => {
                context.collectionRef.value = currentElement.value;
            });
            return () =>
                h(
                    Slot,
                    {
                        ref: primitiveElement,
                        ...attrs,
                    },
                    slots,
                );
        },
    });
    const CollectionItem = /*#__PURE__*/ defineComponent({
        name: 'CollectionItem',
        inheritAttrs: false,
        props: { value: { validator: () => true } },
        setup(props, { slots, attrs }) {
            const { primitiveElement, currentElement } = usePrimitiveElement();
            watchEffect((cleanupFn) => {
                if (currentElement.value) {
                    const key$1 = markRaw(currentElement.value);
                    context.itemMap.value.set(key$1, {
                        ref: currentElement.value,
                        value: props.value,
                    });
                    cleanupFn(() => context.itemMap.value.delete(key$1));
                }
            });
            return () =>
                h(
                    Slot,
                    {
                        ...attrs,
                        [ITEM_DATA_ATTR]: '',
                        ref: primitiveElement,
                    },
                    slots,
                );
        },
    });
    return {
        getItems,
        reactiveItems: computed(() =>
            Array.from(context.itemMap.value.values()),
        ),
        itemMapSize: computed(() => context.itemMap.value.size),
        CollectionSlot,
        CollectionItem,
    };
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/VisuallyHidden/VisuallyHidden.js
var VisuallyHidden_default = /* @__PURE__ */ defineComponent({
    __name: 'VisuallyHidden',
    props: {
        feature: {
            type: String,
            required: false,
            default: 'focusable',
        },
        asChild: {
            type: Boolean,
            required: false,
        },
        as: {
            type: null,
            required: false,
            default: 'span',
        },
    },
    setup(__props) {
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createBlock(
                    unref(Primitive),
                    {
                        as: _ctx.as,
                        'as-child': _ctx.asChild,
                        'aria-hidden':
                            _ctx.feature === 'focusable' ||
                            _ctx.feature === 'fully-hidden'
                                ? 'true'
                                : void 0,
                        'data-hidden':
                            _ctx.feature === 'fully-hidden' ? '' : void 0,
                        tabindex:
                            _ctx.feature === 'fully-hidden' ? '-1' : void 0,
                        style: {
                            position: 'absolute',
                            border: 0,
                            width: '1px',
                            height: '1px',
                            padding: 0,
                            margin: '-1px',
                            overflow: 'hidden',
                            clip: 'rect(0, 0, 0, 0)',
                            clipPath: 'inset(50%)',
                            whiteSpace: 'nowrap',
                            wordWrap: 'normal',
                            top: '-1px',
                            left: '-1px',
                        },
                    },
                    {
                        default: withCtx(() => [
                            renderSlot(_ctx.$slots, 'default'),
                        ]),
                        _: 3,
                    },
                    8,
                    [
                        'as',
                        'as-child',
                        'aria-hidden',
                        'data-hidden',
                        'tabindex',
                    ],
                )
            );
        };
    },
});
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/RovingFocus/utils.js
var ENTRY_FOCUS = 'rovingFocusGroup.onEntryFocus';
var EVENT_OPTIONS = {
    bubbles: false,
    cancelable: true,
};
var MAP_KEY_TO_FOCUS_INTENT = {
    ArrowLeft: 'prev',
    ArrowUp: 'prev',
    ArrowRight: 'next',
    ArrowDown: 'next',
    PageUp: 'first',
    Home: 'first',
    PageDown: 'last',
    End: 'last',
};
function getDirectionAwareKey(key, dir) {
    if (dir !== 'rtl') return key;
    return key === 'ArrowLeft'
        ? 'ArrowRight'
        : key === 'ArrowRight'
          ? 'ArrowLeft'
          : key;
}
function getFocusIntent(event, orientation, dir) {
    const key = getDirectionAwareKey(event.key, dir);
    if (orientation === 'vertical' && ['ArrowLeft', 'ArrowRight'].includes(key))
        return void 0;
    if (orientation === 'horizontal' && ['ArrowUp', 'ArrowDown'].includes(key))
        return void 0;
    return MAP_KEY_TO_FOCUS_INTENT[key];
}
function focusFirst(candidates, preventScroll = false) {
    const PREVIOUSLY_FOCUSED_ELEMENT = getActiveElement();
    for (const candidate of candidates) {
        if (candidate === PREVIOUSLY_FOCUSED_ELEMENT) return;
        candidate.focus({ preventScroll });
        if (getActiveElement() !== PREVIOUSLY_FOCUSED_ELEMENT) return;
    }
}
/**
 * Wraps an array around itself at a given start index
 * Example: `wrapArray(['a', 'b', 'c', 'd'], 2) === ['c', 'd', 'a', 'b']`
 */
function wrapArray(array, startIndex) {
    return array.map((_, index) => array[(startIndex + index) % array.length]);
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.1_vue@3.5.39_typescript@5.9.3_/node_modules/reka-ui/dist/RovingFocus/RovingFocusGroup.js
var [injectRovingFocusGroupContext, provideRovingFocusGroupContext] =
    /*#__PURE__*/ createContext('RovingFocusGroup');
var RovingFocusGroup_default = /* @__PURE__ */ defineComponent({
    __name: 'RovingFocusGroup',
    props: {
        orientation: {
            type: String,
            required: false,
            default: void 0,
        },
        dir: {
            type: String,
            required: false,
        },
        loop: {
            type: Boolean,
            required: false,
            default: false,
        },
        currentTabStopId: {
            type: [String, null],
            required: false,
        },
        defaultCurrentTabStopId: {
            type: String,
            required: false,
        },
        preventScrollOnEntryFocus: {
            type: Boolean,
            required: false,
            default: false,
        },
        asChild: {
            type: Boolean,
            required: false,
        },
        as: {
            type: null,
            required: false,
        },
    },
    emits: ['entryFocus', 'update:currentTabStopId'],
    setup(__props, { expose: __expose, emit: __emit }) {
        const props = __props;
        const emits = __emit;
        const { loop, orientation, dir: propDir } = toRefs(props);
        const dir = useDirection(propDir);
        const currentTabStopId = useVModel(props, 'currentTabStopId', emits, {
            defaultValue: props.defaultCurrentTabStopId,
            passive: props.currentTabStopId === void 0,
        });
        const isTabbingBackOut = ref(false);
        const isClickFocus = ref(false);
        const focusableItemsCount = ref(0);
        const { getItems, CollectionSlot } = useCollection({
            isProvider: true,
        });
        function handleFocus(event) {
            const isKeyboardFocus = !isClickFocus.value;
            if (
                event.currentTarget &&
                event.target === event.currentTarget &&
                isKeyboardFocus &&
                !isTabbingBackOut.value
            ) {
                const entryFocusEvent = new CustomEvent(
                    ENTRY_FOCUS,
                    EVENT_OPTIONS,
                );
                event.currentTarget.dispatchEvent(entryFocusEvent);
                emits('entryFocus', entryFocusEvent);
                if (!entryFocusEvent.defaultPrevented) {
                    const items = getItems()
                        .map((i) => i.ref)
                        .filter((i) => i.dataset.disabled !== '');
                    focusFirst(
                        [
                            items.find(
                                (item) =>
                                    item.getAttribute('data-active') === '',
                            ),
                            items.find(
                                (item) =>
                                    item.getAttribute('data-highlighted') ===
                                    '',
                            ),
                            items.find(
                                (item) => item.id === currentTabStopId.value,
                            ),
                            ...items,
                        ].filter(Boolean),
                        props.preventScrollOnEntryFocus,
                    );
                }
            }
            isClickFocus.value = false;
        }
        function handleMouseUp() {
            setTimeout(() => {
                isClickFocus.value = false;
            }, 1);
        }
        __expose({ getItems });
        provideRovingFocusGroupContext({
            loop,
            dir,
            orientation,
            currentTabStopId,
            onItemFocus: (tabStopId) => {
                currentTabStopId.value = tabStopId;
            },
            onItemShiftTab: () => {
                isTabbingBackOut.value = true;
            },
            onFocusableItemAdd: () => {
                focusableItemsCount.value++;
            },
            onFocusableItemRemove: () => {
                focusableItemsCount.value--;
            },
        });
        return (_ctx, _cache) => {
            return (
                openBlock(),
                createBlock(unref(CollectionSlot), null, {
                    default: withCtx(() => [
                        createVNode(
                            unref(Primitive),
                            {
                                tabindex:
                                    isTabbingBackOut.value ||
                                    focusableItemsCount.value === 0
                                        ? -1
                                        : 0,
                                'data-orientation': unref(orientation),
                                as: _ctx.as,
                                'as-child': _ctx.asChild,
                                dir: unref(dir),
                                style: { outline: 'none' },
                                onMousedown:
                                    _cache[0] ||
                                    (_cache[0] = ($event) =>
                                        (isClickFocus.value = true)),
                                onMouseup: handleMouseUp,
                                onFocus: handleFocus,
                                onBlur:
                                    _cache[1] ||
                                    (_cache[1] = ($event) =>
                                        (isTabbingBackOut.value = false)),
                            },
                            {
                                default: withCtx(() => [
                                    renderSlot(_ctx.$slots, 'default'),
                                ]),
                                _: 3,
                            },
                            8,
                            [
                                'tabindex',
                                'data-orientation',
                                'as',
                                'as-child',
                                'dir',
                            ],
                        ),
                    ]),
                    _: 3,
                })
            );
        };
    },
});
//#endregion
//#region resources/js/wayfinder/routes/index.ts
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
 * @route "/login"
 */
var login = (options) => ({
    url: login.url(options),
    method: 'get',
});
login.definition = {
    methods: ['get', 'head'],
    url: '/login',
};
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
 * @route "/login"
 */
login.url = (options) => {
    return login.definition.url + queryParams(options);
};
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
 * @route "/login"
 */
login.get = (options) => ({
    url: login.url(options),
    method: 'get',
});
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
 * @route "/login"
 */
login.head = (options) => ({
    url: login.url(options),
    method: 'head',
});
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
 * @route "/login"
 */
var loginForm = (options) => ({
    action: login.url(options),
    method: 'get',
});
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
 * @route "/login"
 */
loginForm.get = (options) => ({
    action: login.url(options),
    method: 'get',
});
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
 * @route "/login"
 */
loginForm.head = (options) => ({
    action: login.url(formSafeOptions('head', options)),
    method: 'get',
});
login.form = loginForm;
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
 * @route "/logout"
 */
var logout = (options) => ({
    url: logout.url(options),
    method: 'post',
});
logout.definition = {
    methods: ['post'],
    url: '/logout',
};
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
 * @route "/logout"
 */
logout.url = (options) => {
    return logout.definition.url + queryParams(options);
};
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
 * @route "/logout"
 */
logout.post = (options) => ({
    url: logout.url(options),
    method: 'post',
});
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
 * @route "/logout"
 */
var logoutForm = (options) => ({
    action: logout.url(options),
    method: 'post',
});
/**
 * @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
 * @route "/logout"
 */
logoutForm.post = (options) => ({
    action: logout.url(options),
    method: 'post',
});
logout.form = logoutForm;
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
var home = (options) => ({
    url: home.url(options),
    method: 'get',
});
home.definition = {
    methods: ['get', 'head', 'post', 'put', 'patch', 'delete', 'options'],
    url: '/',
};
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
home.url = (options) => {
    return home.definition.url + queryParams(options);
};
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
home.get = (options) => ({
    url: home.url(options),
    method: 'get',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
home.head = (options) => ({
    url: home.url(options),
    method: 'head',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
home.post = (options) => ({
    url: home.url(options),
    method: 'post',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
home.put = (options) => ({
    url: home.url(options),
    method: 'put',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
home.patch = (options) => ({
    url: home.url(options),
    method: 'patch',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
home.delete = (options) => ({
    url: home.url(options),
    method: 'delete',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
home.options = (options) => ({
    url: home.url(options),
    method: 'options',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
var homeForm = (options) => ({
    action: home.url(options),
    method: 'get',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
homeForm.get = (options) => ({
    action: home.url(options),
    method: 'get',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
homeForm.head = (options) => ({
    action: home.url(formSafeOptions('head', options)),
    method: 'get',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
homeForm.post = (options) => ({
    action: home.url(options),
    method: 'post',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
homeForm.put = (options) => ({
    action: home.url(formSafeOptions('put', options)),
    method: 'post',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
homeForm.patch = (options) => ({
    action: home.url(formSafeOptions('patch', options)),
    method: 'post',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
homeForm.delete = (options) => ({
    action: home.url(formSafeOptions('delete', options)),
    method: 'post',
});
/**
 * @see \Illuminate\Routing\RedirectController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route "/"
 */
homeForm.options = (options) => ({
    action: home.url(formSafeOptions('options', options)),
    method: 'get',
});
home.form = homeForm;
/**
 * @see \App\Http\Controllers\Crm\DashboardController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/DashboardController.php:14
 * @route "/dashboard"
 */
var dashboard = (options) => ({
    url: dashboard.url(options),
    method: 'get',
});
dashboard.definition = {
    methods: ['get', 'head'],
    url: '/dashboard',
};
/**
 * @see \App\Http\Controllers\Crm\DashboardController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/DashboardController.php:14
 * @route "/dashboard"
 */
dashboard.url = (options) => {
    return dashboard.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Crm\DashboardController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/DashboardController.php:14
 * @route "/dashboard"
 */
dashboard.get = (options) => ({
    url: dashboard.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\DashboardController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/DashboardController.php:14
 * @route "/dashboard"
 */
dashboard.head = (options) => ({
    url: dashboard.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Crm\DashboardController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/DashboardController.php:14
 * @route "/dashboard"
 */
var dashboardForm = (options) => ({
    action: dashboard.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\DashboardController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/DashboardController.php:14
 * @route "/dashboard"
 */
dashboardForm.get = (options) => ({
    action: dashboard.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\DashboardController::__invoke
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/DashboardController.php:14
 * @route "/dashboard"
 */
dashboardForm.head = (options) => ({
    action: dashboard.url(formSafeOptions('head', options)),
    method: 'get',
});
dashboard.form = dashboardForm;
//#endregion
export {
    useDirection as _,
    injectRovingFocusGroupContext as a,
    getActiveElement as b,
    wrapArray as c,
    usePrimitiveElement as d,
    Presence_default as f,
    useEmitAsProps as g,
    useForwardProps as h,
    RovingFocusGroup_default as i,
    VisuallyHidden_default as l,
    useForwardPropsEmits as m,
    home as n,
    focusFirst as o,
    useId as p,
    logout as r,
    getFocusIntent as s,
    dashboard as t,
    useCollection as u,
    injectConfigProviderContext as v,
    createContext as x,
    isNullish as y,
};
