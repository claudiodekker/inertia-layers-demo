//#region resources/js/wayfinder/index.ts
var urlDefaults = () => ({});
var formSafeOptions = (method, options) => ({
    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
        _method: method.toUpperCase(),
        ...(options?.query ?? options?.mergeQuery),
    },
});
var getValue = (value) => {
    if (value === true) return '1';
    if (value === false) return '0';
    return value.toString();
};
var addNestedParams = (obj, prefix, params) => {
    Object.entries(obj).forEach(([subKey, value]) => {
        if (value === void 0) return;
        const paramKey = `${prefix}[${subKey}]`;
        if (Array.isArray(value))
            value.forEach((v) => params.append(`${paramKey}[]`, getValue(v)));
        else if (value !== null && typeof value === 'object')
            addNestedParams(value, paramKey, params);
        else if (['string', 'number', 'boolean'].includes(typeof value))
            params.set(paramKey, getValue(value));
    });
};
var clearParamFamily = (params, key) => {
    const toDelete = /* @__PURE__ */ new Set();
    params.forEach((_, paramKey) => {
        if (paramKey === key || paramKey.startsWith(`${key}[`))
            toDelete.add(paramKey);
    });
    toDelete.forEach((paramKey) => params.delete(paramKey));
};
var queryParams = (options) => {
    if (!options || (!options.query && !options.mergeQuery)) return '';
    const query = options.query ?? options.mergeQuery;
    const includeExisting = options.mergeQuery !== void 0;
    const params = new URLSearchParams(
        includeExisting && typeof window !== 'undefined'
            ? window.location.search
            : '',
    );
    for (const key in query) {
        const queryValue = query[key];
        if (includeExisting) clearParamFamily(params, key);
        if (queryValue === void 0 || queryValue === null) continue;
        if (Array.isArray(queryValue))
            queryValue.forEach((value) => {
                params.append(`${key}[]`, value.toString());
            });
        else if (typeof queryValue === 'object')
            addNestedParams(queryValue, key, params);
        else params.set(key, getValue(queryValue));
    }
    const str = params.toString();
    return str.length > 0 ? `?${str}` : '';
};
var validateParameters = (args, optional) => {
    const missing = optional.filter((key) => {
        const value = args?.[key];
        return (
            value === void 0 ||
            value === null ||
            value === '' ||
            value === false
        );
    });
    const expectedMissing = optional.slice(missing.length * -1);
    for (let i = 0; i < missing.length; i++)
        if (missing[i] !== expectedMissing[i])
            throw Error(
                'Unexpected optional parameters missing. Unable to generate a URL.',
            );
};
var applyUrlDefaults = (existing) => {
    const existingParams = { ...(existing ?? {}) };
    const defaultParams = urlDefaults();
    for (const key in defaultParams)
        if (existingParams[key] === void 0 && defaultParams[key] !== void 0)
            existingParams[key] = defaultParams[key];
    return existingParams;
};
//#endregion
export {
    validateParameters as i,
    formSafeOptions as n,
    queryParams as r,
    applyUrlDefaults as t,
};
