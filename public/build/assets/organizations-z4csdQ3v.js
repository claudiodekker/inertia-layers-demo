import {
    n as formSafeOptions,
    r as queryParams,
    t as applyUrlDefaults,
} from './wayfinder-D1bvHMqw.js';
//#region resources/js/wayfinder/routes/organizations/index.ts
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:16
 * @route "/organizations"
 */
var index = (options) => ({
    url: index.url(options),
    method: 'get',
});
index.definition = {
    methods: ['get', 'head'],
    url: '/organizations',
};
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:16
 * @route "/organizations"
 */
index.url = (options) => {
    return index.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:16
 * @route "/organizations"
 */
index.get = (options) => ({
    url: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:16
 * @route "/organizations"
 */
index.head = (options) => ({
    url: index.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:16
 * @route "/organizations"
 */
var indexForm = (options) => ({
    action: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:16
 * @route "/organizations"
 */
indexForm.get = (options) => ({
    action: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:16
 * @route "/organizations"
 */
indexForm.head = (options) => ({
    action: index.url(formSafeOptions('head', options)),
    method: 'get',
});
index.form = indexForm;
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:32
 * @route "/organizations/{organization}"
 */
var show = (args, options) => ({
    url: show.url(args, options),
    method: 'get',
});
show.definition = {
    methods: ['get', 'head'],
    url: '/organizations/{organization}',
};
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:32
 * @route "/organizations/{organization}"
 */
show.url = (args, options) => {
    if (typeof args === 'string' || typeof args === 'number')
        args = { organization: args };
    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args)
        args = { organization: args.id };
    if (Array.isArray(args)) args = { organization: args[0] };
    args = applyUrlDefaults(args);
    const parsedArgs = {
        organization:
            typeof args.organization === 'object'
                ? args.organization.id
                : args.organization,
    };
    return (
        show.definition.url
            .replace('{organization}', parsedArgs.organization.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:32
 * @route "/organizations/{organization}"
 */
show.get = (args, options) => ({
    url: show.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:32
 * @route "/organizations/{organization}"
 */
show.head = (args, options) => ({
    url: show.url(args, options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:32
 * @route "/organizations/{organization}"
 */
var showForm = (args, options) => ({
    action: show.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:32
 * @route "/organizations/{organization}"
 */
showForm.get = (args, options) => ({
    action: show.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:32
 * @route "/organizations/{organization}"
 */
showForm.head = (args, options) => ({
    action: show.url(args, formSafeOptions('head', options)),
    method: 'get',
});
show.form = showForm;
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:48
 * @route "/organizations/{organization}"
 */
var update = (args, options) => ({
    url: update.url(args, options),
    method: 'put',
});
update.definition = {
    methods: ['put', 'patch'],
    url: '/organizations/{organization}',
};
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:48
 * @route "/organizations/{organization}"
 */
update.url = (args, options) => {
    if (typeof args === 'string' || typeof args === 'number')
        args = { organization: args };
    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args)
        args = { organization: args.id };
    if (Array.isArray(args)) args = { organization: args[0] };
    args = applyUrlDefaults(args);
    const parsedArgs = {
        organization:
            typeof args.organization === 'object'
                ? args.organization.id
                : args.organization,
    };
    return (
        update.definition.url
            .replace('{organization}', parsedArgs.organization.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:48
 * @route "/organizations/{organization}"
 */
update.put = (args, options) => ({
    url: update.url(args, options),
    method: 'put',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:48
 * @route "/organizations/{organization}"
 */
update.patch = (args, options) => ({
    url: update.url(args, options),
    method: 'patch',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:48
 * @route "/organizations/{organization}"
 */
var updateForm = (args, options) => ({
    action: update.url(args, formSafeOptions('put', options)),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:48
 * @route "/organizations/{organization}"
 */
updateForm.put = (args, options) => ({
    action: update.url(args, formSafeOptions('put', options)),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\OrganizationController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/OrganizationController.php:48
 * @route "/organizations/{organization}"
 */
updateForm.patch = (args, options) => ({
    action: update.url(args, formSafeOptions('patch', options)),
    method: 'post',
});
update.form = updateForm;
var organizations = {
    index,
    show,
    update,
};
//#endregion
export { organizations as t };
