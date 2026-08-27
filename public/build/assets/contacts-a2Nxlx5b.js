import {
    n as formSafeOptions,
    r as queryParams,
    t as applyUrlDefaults,
} from './wayfinder-D1bvHMqw.js';
import { t as notes } from './notes-CB5SwZdo.js';
//#region resources/js/wayfinder/routes/contacts/index.ts
/**
 * @see \App\Http\Controllers\Crm\ContactController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:20
 * @route "/contacts"
 */
var index = (options) => ({
    url: index.url(options),
    method: 'get',
});
index.definition = {
    methods: ['get', 'head'],
    url: '/contacts',
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:20
 * @route "/contacts"
 */
index.url = (options) => {
    return index.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:20
 * @route "/contacts"
 */
index.get = (options) => ({
    url: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:20
 * @route "/contacts"
 */
index.head = (options) => ({
    url: index.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:20
 * @route "/contacts"
 */
var indexForm = (options) => ({
    action: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:20
 * @route "/contacts"
 */
indexForm.get = (options) => ({
    action: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::index
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:20
 * @route "/contacts"
 */
indexForm.head = (options) => ({
    action: index.url(formSafeOptions('head', options)),
    method: 'get',
});
index.form = indexForm;
/**
 * @see \App\Http\Controllers\Crm\ContactController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:42
 * @route "/contacts/create"
 */
var create = (options) => ({
    url: create.url(options),
    method: 'get',
});
create.definition = {
    methods: ['get', 'head'],
    url: '/contacts/create',
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:42
 * @route "/contacts/create"
 */
create.url = (options) => {
    return create.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:42
 * @route "/contacts/create"
 */
create.get = (options) => ({
    url: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:42
 * @route "/contacts/create"
 */
create.head = (options) => ({
    url: create.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:42
 * @route "/contacts/create"
 */
var createForm = (options) => ({
    action: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:42
 * @route "/contacts/create"
 */
createForm.get = (options) => ({
    action: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::create
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:42
 * @route "/contacts/create"
 */
createForm.head = (options) => ({
    action: create.url(formSafeOptions('head', options)),
    method: 'get',
});
create.form = createForm;
/**
 * @see \App\Http\Controllers\Crm\ContactController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:51
 * @route "/contacts"
 */
var store = (options) => ({
    url: store.url(options),
    method: 'post',
});
store.definition = {
    methods: ['post'],
    url: '/contacts',
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:51
 * @route "/contacts"
 */
store.url = (options) => {
    return store.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:51
 * @route "/contacts"
 */
store.post = (options) => ({
    url: store.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:51
 * @route "/contacts"
 */
var storeForm = (options) => ({
    action: store.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:51
 * @route "/contacts"
 */
storeForm.post = (options) => ({
    action: store.url(options),
    method: 'post',
});
store.form = storeForm;
/**
 * @see \App\Http\Controllers\Crm\ContactController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:60
 * @route "/contacts/{contact}"
 */
var show = (args, options) => ({
    url: show.url(args, options),
    method: 'get',
});
show.definition = {
    methods: ['get', 'head'],
    url: '/contacts/{contact}',
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:60
 * @route "/contacts/{contact}"
 */
show.url = (args, options) => {
    if (typeof args === 'string' || typeof args === 'number')
        args = { contact: args };
    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args)
        args = { contact: args.id };
    if (Array.isArray(args)) args = { contact: args[0] };
    args = applyUrlDefaults(args);
    const parsedArgs = {
        contact:
            typeof args.contact === 'object' ? args.contact.id : args.contact,
    };
    return (
        show.definition.url
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:60
 * @route "/contacts/{contact}"
 */
show.get = (args, options) => ({
    url: show.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:60
 * @route "/contacts/{contact}"
 */
show.head = (args, options) => ({
    url: show.url(args, options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:60
 * @route "/contacts/{contact}"
 */
var showForm = (args, options) => ({
    action: show.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:60
 * @route "/contacts/{contact}"
 */
showForm.get = (args, options) => ({
    action: show.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::show
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:60
 * @route "/contacts/{contact}"
 */
showForm.head = (args, options) => ({
    action: show.url(args, formSafeOptions('head', options)),
    method: 'get',
});
show.form = showForm;
/**
 * @see \App\Http\Controllers\Crm\ContactController::edit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:72
 * @route "/contacts/{contact}/edit"
 */
var edit = (args, options) => ({
    url: edit.url(args, options),
    method: 'get',
});
edit.definition = {
    methods: ['get', 'head'],
    url: '/contacts/{contact}/edit',
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::edit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:72
 * @route "/contacts/{contact}/edit"
 */
edit.url = (args, options) => {
    if (typeof args === 'string' || typeof args === 'number')
        args = { contact: args };
    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args)
        args = { contact: args.id };
    if (Array.isArray(args)) args = { contact: args[0] };
    args = applyUrlDefaults(args);
    const parsedArgs = {
        contact:
            typeof args.contact === 'object' ? args.contact.id : args.contact,
    };
    return (
        edit.definition.url
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::edit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:72
 * @route "/contacts/{contact}/edit"
 */
edit.get = (args, options) => ({
    url: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::edit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:72
 * @route "/contacts/{contact}/edit"
 */
edit.head = (args, options) => ({
    url: edit.url(args, options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::edit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:72
 * @route "/contacts/{contact}/edit"
 */
var editForm = (args, options) => ({
    action: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::edit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:72
 * @route "/contacts/{contact}/edit"
 */
editForm.get = (args, options) => ({
    action: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::edit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:72
 * @route "/contacts/{contact}/edit"
 */
editForm.head = (args, options) => ({
    action: edit.url(args, formSafeOptions('head', options)),
    method: 'get',
});
edit.form = editForm;
/**
 * @see \App\Http\Controllers\Crm\ContactController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:84
 * @route "/contacts/{contact}"
 */
var update = (args, options) => ({
    url: update.url(args, options),
    method: 'put',
});
update.definition = {
    methods: ['put', 'patch'],
    url: '/contacts/{contact}',
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:84
 * @route "/contacts/{contact}"
 */
update.url = (args, options) => {
    if (typeof args === 'string' || typeof args === 'number')
        args = { contact: args };
    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args)
        args = { contact: args.id };
    if (Array.isArray(args)) args = { contact: args[0] };
    args = applyUrlDefaults(args);
    const parsedArgs = {
        contact:
            typeof args.contact === 'object' ? args.contact.id : args.contact,
    };
    return (
        update.definition.url
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:84
 * @route "/contacts/{contact}"
 */
update.put = (args, options) => ({
    url: update.url(args, options),
    method: 'put',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:84
 * @route "/contacts/{contact}"
 */
update.patch = (args, options) => ({
    url: update.url(args, options),
    method: 'patch',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:84
 * @route "/contacts/{contact}"
 */
var updateForm = (args, options) => ({
    action: update.url(args, formSafeOptions('put', options)),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:84
 * @route "/contacts/{contact}"
 */
updateForm.put = (args, options) => ({
    action: update.url(args, formSafeOptions('put', options)),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::update
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:84
 * @route "/contacts/{contact}"
 */
updateForm.patch = (args, options) => ({
    action: update.url(args, formSafeOptions('patch', options)),
    method: 'post',
});
update.form = updateForm;
/**
 * @see \App\Http\Controllers\Crm\ContactController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:93
 * @route "/contacts/{contact}"
 */
var destroy = (args, options) => ({
    url: destroy.url(args, options),
    method: 'delete',
});
destroy.definition = {
    methods: ['delete'],
    url: '/contacts/{contact}',
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:93
 * @route "/contacts/{contact}"
 */
destroy.url = (args, options) => {
    if (typeof args === 'string' || typeof args === 'number')
        args = { contact: args };
    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args)
        args = { contact: args.id };
    if (Array.isArray(args)) args = { contact: args[0] };
    args = applyUrlDefaults(args);
    const parsedArgs = {
        contact:
            typeof args.contact === 'object' ? args.contact.id : args.contact,
    };
    return (
        destroy.definition.url
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:93
 * @route "/contacts/{contact}"
 */
destroy.delete = (args, options) => ({
    url: destroy.url(args, options),
    method: 'delete',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:93
 * @route "/contacts/{contact}"
 */
var destroyForm = (args, options) => ({
    action: destroy.url(args, formSafeOptions('delete', options)),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::destroy
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:93
 * @route "/contacts/{contact}"
 */
destroyForm.delete = (args, options) => ({
    action: destroy.url(args, formSafeOptions('delete', options)),
    method: 'post',
});
destroy.form = destroyForm;
/**
 * @see \App\Http\Controllers\Crm\ContactController::favorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:102
 * @route "/contacts/{contact}/favorite"
 */
var favorite = (args, options) => ({
    url: favorite.url(args, options),
    method: 'post',
});
favorite.definition = {
    methods: ['post'],
    url: '/contacts/{contact}/favorite',
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::favorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:102
 * @route "/contacts/{contact}/favorite"
 */
favorite.url = (args, options) => {
    if (typeof args === 'string' || typeof args === 'number')
        args = { contact: args };
    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args)
        args = { contact: args.id };
    if (Array.isArray(args)) args = { contact: args[0] };
    args = applyUrlDefaults(args);
    const parsedArgs = {
        contact:
            typeof args.contact === 'object' ? args.contact.id : args.contact,
    };
    return (
        favorite.definition.url
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Crm\ContactController::favorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:102
 * @route "/contacts/{contact}/favorite"
 */
favorite.post = (args, options) => ({
    url: favorite.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::favorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:102
 * @route "/contacts/{contact}/favorite"
 */
var favoriteForm = (args, options) => ({
    action: favorite.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\ContactController::favorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/ContactController.php:102
 * @route "/contacts/{contact}/favorite"
 */
favoriteForm.post = (args, options) => ({
    action: favorite.url(args, options),
    method: 'post',
});
favorite.form = favoriteForm;
var contacts = {
    index,
    create,
    store,
    show,
    edit,
    update,
    destroy,
    favorite,
    notes,
};
//#endregion
export { contacts as t };
