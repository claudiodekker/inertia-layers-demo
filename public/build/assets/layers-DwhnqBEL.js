import {
    n as formSafeOptions,
    r as queryParams,
    t as applyUrlDefaults,
} from './wayfinder-D1bvHMqw.js';
//#region resources/js/wayfinder/routes/features/layers/dialogs/index.ts
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactCard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:41
 * @route "/features/layers/dialogs/{contact}"
 */
var contact$1 = (args, options) => ({
    url: contact$1.url(args, options),
    method: 'get',
});
contact$1.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/dialogs/{contact}',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactCard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:41
 * @route "/features/layers/dialogs/{contact}"
 */
contact$1.url = (args, options) => {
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
        contact$1.definition.url
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactCard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:41
 * @route "/features/layers/dialogs/{contact}"
 */
contact$1.get = (args, options) => ({
    url: contact$1.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactCard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:41
 * @route "/features/layers/dialogs/{contact}"
 */
contact$1.head = (args, options) => ({
    url: contact$1.url(args, options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactCard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:41
 * @route "/features/layers/dialogs/{contact}"
 */
var contactForm$1 = (args, options) => ({
    action: contact$1.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactCard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:41
 * @route "/features/layers/dialogs/{contact}"
 */
contactForm$1.get = (args, options) => ({
    action: contact$1.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactCard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:41
 * @route "/features/layers/dialogs/{contact}"
 */
contactForm$1.head = (args, options) => ({
    action: contact$1.url(args, formSafeOptions('head', options)),
    method: 'get',
});
contact$1.form = contactForm$1;
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactEdit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:57
 * @route "/features/layers/dialogs/{contact}/edit"
 */
var edit = (args, options) => ({
    url: edit.url(args, options),
    method: 'get',
});
edit.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/dialogs/{contact}/edit',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactEdit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:57
 * @route "/features/layers/dialogs/{contact}/edit"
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
 * @see \App\Http\Controllers\Feature\LayerController::contactEdit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:57
 * @route "/features/layers/dialogs/{contact}/edit"
 */
edit.get = (args, options) => ({
    url: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactEdit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:57
 * @route "/features/layers/dialogs/{contact}/edit"
 */
edit.head = (args, options) => ({
    url: edit.url(args, options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactEdit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:57
 * @route "/features/layers/dialogs/{contact}/edit"
 */
var editForm = (args, options) => ({
    action: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactEdit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:57
 * @route "/features/layers/dialogs/{contact}/edit"
 */
editForm.get = (args, options) => ({
    action: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::contactEdit
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:57
 * @route "/features/layers/dialogs/{contact}/edit"
 */
editForm.head = (args, options) => ({
    action: edit.url(args, formSafeOptions('head', options)),
    method: 'get',
});
edit.form = editForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::updateContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:74
 * @route "/features/layers/dialogs/{contact}"
 */
var update = (args, options) => ({
    url: update.url(args, options),
    method: 'put',
});
update.definition = {
    methods: ['put'],
    url: '/features/layers/dialogs/{contact}',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::updateContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:74
 * @route "/features/layers/dialogs/{contact}"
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
 * @see \App\Http\Controllers\Feature\LayerController::updateContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:74
 * @route "/features/layers/dialogs/{contact}"
 */
update.put = (args, options) => ({
    url: update.url(args, options),
    method: 'put',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::updateContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:74
 * @route "/features/layers/dialogs/{contact}"
 */
var updateForm = (args, options) => ({
    action: update.url(args, formSafeOptions('put', options)),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::updateContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:74
 * @route "/features/layers/dialogs/{contact}"
 */
updateForm.put = (args, options) => ({
    action: update.url(args, formSafeOptions('put', options)),
    method: 'post',
});
update.form = updateForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::toggleContactFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:83
 * @route "/features/layers/dialogs/{contact}/favorite"
 */
var favorite$1 = (args, options) => ({
    url: favorite$1.url(args, options),
    method: 'post',
});
favorite$1.definition = {
    methods: ['post'],
    url: '/features/layers/dialogs/{contact}/favorite',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::toggleContactFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:83
 * @route "/features/layers/dialogs/{contact}/favorite"
 */
favorite$1.url = (args, options) => {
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
        favorite$1.definition.url
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::toggleContactFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:83
 * @route "/features/layers/dialogs/{contact}/favorite"
 */
favorite$1.post = (args, options) => ({
    url: favorite$1.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::toggleContactFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:83
 * @route "/features/layers/dialogs/{contact}/favorite"
 */
var favoriteForm$1 = (args, options) => ({
    action: favorite$1.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::toggleContactFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:83
 * @route "/features/layers/dialogs/{contact}/favorite"
 */
favoriteForm$1.post = (args, options) => ({
    action: favorite$1.url(args, options),
    method: 'post',
});
favorite$1.form = favoriteForm$1;
var dialogs$1 = {
    contact: contact$1,
    edit,
    update,
    favorite: favorite$1,
};
//#endregion
//#region resources/js/wayfinder/routes/features/layers/organization/index.ts
/**
 * @see \App\Http\Controllers\Feature\LayerController::organizationContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:124
 * @route "/features/layers/stacked/{organization}/{contact}"
 */
var contact = (args, options) => ({
    url: contact.url(args, options),
    method: 'get',
});
contact.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/stacked/{organization}/{contact}',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::organizationContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:124
 * @route "/features/layers/stacked/{organization}/{contact}"
 */
contact.url = (args, options) => {
    if (Array.isArray(args))
        args = {
            organization: args[0],
            contact: args[1],
        };
    args = applyUrlDefaults(args);
    const parsedArgs = {
        organization:
            typeof args.organization === 'object'
                ? args.organization.id
                : args.organization,
        contact:
            typeof args.contact === 'object' ? args.contact.id : args.contact,
    };
    return (
        contact.definition.url
            .replace('{organization}', parsedArgs.organization.toString())
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::organizationContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:124
 * @route "/features/layers/stacked/{organization}/{contact}"
 */
contact.get = (args, options) => ({
    url: contact.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::organizationContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:124
 * @route "/features/layers/stacked/{organization}/{contact}"
 */
contact.head = (args, options) => ({
    url: contact.url(args, options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::organizationContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:124
 * @route "/features/layers/stacked/{organization}/{contact}"
 */
var contactForm = (args, options) => ({
    action: contact.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::organizationContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:124
 * @route "/features/layers/stacked/{organization}/{contact}"
 */
contactForm.get = (args, options) => ({
    action: contact.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::organizationContact
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:124
 * @route "/features/layers/stacked/{organization}/{contact}"
 */
contactForm.head = (args, options) => ({
    action: contact.url(args, formSafeOptions('head', options)),
    method: 'get',
});
contact.form = contactForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::storeNote
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:137
 * @route "/features/layers/stacked/{organization}/{contact}/notes"
 */
var notes = (args, options) => ({
    url: notes.url(args, options),
    method: 'post',
});
notes.definition = {
    methods: ['post'],
    url: '/features/layers/stacked/{organization}/{contact}/notes',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::storeNote
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:137
 * @route "/features/layers/stacked/{organization}/{contact}/notes"
 */
notes.url = (args, options) => {
    if (Array.isArray(args))
        args = {
            organization: args[0],
            contact: args[1],
        };
    args = applyUrlDefaults(args);
    const parsedArgs = {
        organization:
            typeof args.organization === 'object'
                ? args.organization.id
                : args.organization,
        contact:
            typeof args.contact === 'object' ? args.contact.id : args.contact,
    };
    return (
        notes.definition.url
            .replace('{organization}', parsedArgs.organization.toString())
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::storeNote
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:137
 * @route "/features/layers/stacked/{organization}/{contact}/notes"
 */
notes.post = (args, options) => ({
    url: notes.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::storeNote
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:137
 * @route "/features/layers/stacked/{organization}/{contact}/notes"
 */
var notesForm = (args, options) => ({
    action: notes.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::storeNote
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:137
 * @route "/features/layers/stacked/{organization}/{contact}/notes"
 */
notesForm.post = (args, options) => ({
    action: notes.url(args, options),
    method: 'post',
});
notes.form = notesForm;
var organization$1 = {
    contact,
    notes,
};
//#endregion
//#region resources/js/wayfinder/routes/features/layers/local/index.ts
/**
 * @see \App\Http\Controllers\Feature\LayerController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:160
 * @route "/features/layers/local/{contact}/favorite"
 */
var favorite = (args, options) => ({
    url: favorite.url(args, options),
    method: 'post',
});
favorite.definition = {
    methods: ['post'],
    url: '/features/layers/local/{contact}/favorite',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:160
 * @route "/features/layers/local/{contact}/favorite"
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
 * @see \App\Http\Controllers\Feature\LayerController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:160
 * @route "/features/layers/local/{contact}/favorite"
 */
favorite.post = (args, options) => ({
    url: favorite.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:160
 * @route "/features/layers/local/{contact}/favorite"
 */
var favoriteForm = (args, options) => ({
    action: favorite.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:160
 * @route "/features/layers/local/{contact}/favorite"
 */
favoriteForm.post = (args, options) => ({
    action: favorite.url(args, options),
    method: 'post',
});
favorite.form = favoriteForm;
var local$1 = { favorite };
//#endregion
//#region resources/js/wayfinder/routes/features/layers/inside/index.ts
/**
 * @see \App\Http\Controllers\Feature\LayerController::insidePanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:172
 * @route "/features/layers/inside/panel"
 */
var panel$2 = (options) => ({
    url: panel$2.url(options),
    method: 'get',
});
panel$2.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/inside/panel',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::insidePanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:172
 * @route "/features/layers/inside/panel"
 */
panel$2.url = (options) => {
    return panel$2.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::insidePanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:172
 * @route "/features/layers/inside/panel"
 */
panel$2.get = (options) => ({
    url: panel$2.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insidePanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:172
 * @route "/features/layers/inside/panel"
 */
panel$2.head = (options) => ({
    url: panel$2.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insidePanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:172
 * @route "/features/layers/inside/panel"
 */
var panelForm$2 = (options) => ({
    action: panel$2.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insidePanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:172
 * @route "/features/layers/inside/panel"
 */
panelForm$2.get = (options) => ({
    action: panel$2.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insidePanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:172
 * @route "/features/layers/inside/panel"
 */
panelForm$2.head = (options) => ({
    action: panel$2.url(formSafeOptions('head', options)),
    method: 'get',
});
panel$2.form = panelForm$2;
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideChild
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:184
 * @route "/features/layers/inside/child"
 */
var child = (options) => ({
    url: child.url(options),
    method: 'get',
});
child.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/inside/child',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideChild
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:184
 * @route "/features/layers/inside/child"
 */
child.url = (options) => {
    return child.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideChild
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:184
 * @route "/features/layers/inside/child"
 */
child.get = (options) => ({
    url: child.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideChild
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:184
 * @route "/features/layers/inside/child"
 */
child.head = (options) => ({
    url: child.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideChild
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:184
 * @route "/features/layers/inside/child"
 */
var childForm = (options) => ({
    action: child.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideChild
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:184
 * @route "/features/layers/inside/child"
 */
childForm.get = (options) => ({
    action: child.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideChild
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:184
 * @route "/features/layers/inside/child"
 */
childForm.head = (options) => ({
    action: child.url(formSafeOptions('head', options)),
    method: 'get',
});
child.form = childForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideClose
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:196
 * @route "/features/layers/inside/close"
 */
var close = (options) => ({
    url: close.url(options),
    method: 'post',
});
close.definition = {
    methods: ['post'],
    url: '/features/layers/inside/close',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideClose
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:196
 * @route "/features/layers/inside/close"
 */
close.url = (options) => {
    return close.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideClose
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:196
 * @route "/features/layers/inside/close"
 */
close.post = (options) => ({
    url: close.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideClose
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:196
 * @route "/features/layers/inside/close"
 */
var closeForm = (options) => ({
    action: close.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::insideClose
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:196
 * @route "/features/layers/inside/close"
 */
closeForm.post = (options) => ({
    action: close.url(options),
    method: 'post',
});
close.form = closeForm;
var inside$1 = {
    panel: panel$2,
    child,
    close,
};
//#endregion
//#region resources/js/wayfinder/routes/features/layers/features/index.ts
/**
 * @see \App\Http\Controllers\Feature\LayerController::featuresPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:210
 * @route "/features/layers/features/panel"
 */
var panel$1 = (options) => ({
    url: panel$1.url(options),
    method: 'get',
});
panel$1.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/features/panel',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::featuresPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:210
 * @route "/features/layers/features/panel"
 */
panel$1.url = (options) => {
    return panel$1.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::featuresPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:210
 * @route "/features/layers/features/panel"
 */
panel$1.get = (options) => ({
    url: panel$1.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::featuresPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:210
 * @route "/features/layers/features/panel"
 */
panel$1.head = (options) => ({
    url: panel$1.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::featuresPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:210
 * @route "/features/layers/features/panel"
 */
var panelForm$1 = (options) => ({
    action: panel$1.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::featuresPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:210
 * @route "/features/layers/features/panel"
 */
panelForm$1.get = (options) => ({
    action: panel$1.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::featuresPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:210
 * @route "/features/layers/features/panel"
 */
panelForm$1.head = (options) => ({
    action: panel$1.url(formSafeOptions('head', options)),
    method: 'get',
});
panel$1.form = panelForm$1;
var features$1 = { panel: panel$1 };
//#endregion
//#region resources/js/wayfinder/routes/features/layers/cold/index.ts
/**
 * @see \App\Http\Controllers\Feature\LayerController::coldPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:254
 * @route "/features/layers/cold/panel"
 */
var panel = (options) => ({
    url: panel.url(options),
    method: 'get',
});
panel.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/cold/panel',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::coldPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:254
 * @route "/features/layers/cold/panel"
 */
panel.url = (options) => {
    return panel.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::coldPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:254
 * @route "/features/layers/cold/panel"
 */
panel.get = (options) => ({
    url: panel.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::coldPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:254
 * @route "/features/layers/cold/panel"
 */
panel.head = (options) => ({
    url: panel.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::coldPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:254
 * @route "/features/layers/cold/panel"
 */
var panelForm = (options) => ({
    action: panel.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::coldPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:254
 * @route "/features/layers/cold/panel"
 */
panelForm.get = (options) => ({
    action: panel.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::coldPanel
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:254
 * @route "/features/layers/cold/panel"
 */
panelForm.head = (options) => ({
    action: panel.url(formSafeOptions('head', options)),
    method: 'get',
});
panel.form = panelForm;
var cold$1 = { panel };
//#endregion
//#region resources/js/wayfinder/routes/features/layers/wizard/index.ts
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardHelp
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:292
 * @route "/features/layers/wizard/help"
 */
var help = (options) => ({
    url: help.url(options),
    method: 'get',
});
help.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/wizard/help',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardHelp
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:292
 * @route "/features/layers/wizard/help"
 */
help.url = (options) => {
    return help.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardHelp
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:292
 * @route "/features/layers/wizard/help"
 */
help.get = (options) => ({
    url: help.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardHelp
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:292
 * @route "/features/layers/wizard/help"
 */
help.head = (options) => ({
    url: help.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardHelp
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:292
 * @route "/features/layers/wizard/help"
 */
var helpForm = (options) => ({
    action: help.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardHelp
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:292
 * @route "/features/layers/wizard/help"
 */
helpForm.get = (options) => ({
    action: help.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardHelp
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:292
 * @route "/features/layers/wizard/help"
 */
helpForm.head = (options) => ({
    action: help.url(formSafeOptions('head', options)),
    method: 'get',
});
help.form = helpForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardStep
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:276
 * @route "/features/layers/wizard/{step}"
 */
var step = (args, options) => ({
    url: step.url(args, options),
    method: 'get',
});
step.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/wizard/{step}',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardStep
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:276
 * @route "/features/layers/wizard/{step}"
 */
step.url = (args, options) => {
    if (typeof args === 'string' || typeof args === 'number')
        args = { step: args };
    if (Array.isArray(args)) args = { step: args[0] };
    args = applyUrlDefaults(args);
    const parsedArgs = { step: args.step };
    return (
        step.definition.url
            .replace('{step}', parsedArgs.step.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardStep
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:276
 * @route "/features/layers/wizard/{step}"
 */
step.get = (args, options) => ({
    url: step.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardStep
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:276
 * @route "/features/layers/wizard/{step}"
 */
step.head = (args, options) => ({
    url: step.url(args, options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardStep
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:276
 * @route "/features/layers/wizard/{step}"
 */
var stepForm = (args, options) => ({
    action: step.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardStep
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:276
 * @route "/features/layers/wizard/{step}"
 */
stepForm.get = (args, options) => ({
    action: step.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizardStep
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:276
 * @route "/features/layers/wizard/{step}"
 */
stepForm.head = (args, options) => ({
    action: step.url(args, formSafeOptions('head', options)),
    method: 'get',
});
step.form = stepForm;
var wizard$1 = {
    help,
    step,
};
//#endregion
//#region resources/js/wayfinder/routes/features/layers/detour/index.ts
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourConfirm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:325
 * @route "/features/layers/detours/confirm"
 */
var confirm = (options) => ({
    url: confirm.url(options),
    method: 'get',
});
confirm.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/detours/confirm',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourConfirm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:325
 * @route "/features/layers/detours/confirm"
 */
confirm.url = (options) => {
    return confirm.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourConfirm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:325
 * @route "/features/layers/detours/confirm"
 */
confirm.get = (options) => ({
    url: confirm.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourConfirm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:325
 * @route "/features/layers/detours/confirm"
 */
confirm.head = (options) => ({
    url: confirm.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourConfirm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:325
 * @route "/features/layers/detours/confirm"
 */
var confirmForm = (options) => ({
    action: confirm.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourConfirm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:325
 * @route "/features/layers/detours/confirm"
 */
confirmForm.get = (options) => ({
    action: confirm.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourConfirm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:325
 * @route "/features/layers/detours/confirm"
 */
confirmForm.head = (options) => ({
    action: confirm.url(formSafeOptions('head', options)),
    method: 'get',
});
confirm.form = confirmForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourComplete
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:330
 * @route "/features/layers/detours/confirm"
 */
var complete = (options) => ({
    url: complete.url(options),
    method: 'post',
});
complete.definition = {
    methods: ['post'],
    url: '/features/layers/detours/confirm',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourComplete
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:330
 * @route "/features/layers/detours/confirm"
 */
complete.url = (options) => {
    return complete.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourComplete
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:330
 * @route "/features/layers/detours/confirm"
 */
complete.post = (options) => ({
    url: complete.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourComplete
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:330
 * @route "/features/layers/detours/confirm"
 */
var completeForm = (options) => ({
    action: complete.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourComplete
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:330
 * @route "/features/layers/detours/confirm"
 */
completeForm.post = (options) => ({
    action: complete.url(options),
    method: 'post',
});
complete.form = completeForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourForget
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:337
 * @route "/features/layers/detours/forget"
 */
var forget = (options) => ({
    url: forget.url(options),
    method: 'post',
});
forget.definition = {
    methods: ['post'],
    url: '/features/layers/detours/forget',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourForget
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:337
 * @route "/features/layers/detours/forget"
 */
forget.url = (options) => {
    return forget.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourForget
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:337
 * @route "/features/layers/detours/forget"
 */
forget.post = (options) => ({
    url: forget.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourForget
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:337
 * @route "/features/layers/detours/forget"
 */
var forgetForm = (options) => ({
    action: forget.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourForget
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:337
 * @route "/features/layers/detours/forget"
 */
forgetForm.post = (options) => ({
    action: forget.url(options),
    method: 'post',
});
forget.form = forgetForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourDenied
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:344
 * @route "/features/layers/detours/denied"
 */
var denied = (options) => ({
    url: denied.url(options),
    method: 'get',
});
denied.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/detours/denied',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourDenied
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:344
 * @route "/features/layers/detours/denied"
 */
denied.url = (options) => {
    return denied.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourDenied
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:344
 * @route "/features/layers/detours/denied"
 */
denied.get = (options) => ({
    url: denied.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourDenied
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:344
 * @route "/features/layers/detours/denied"
 */
denied.head = (options) => ({
    url: denied.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourDenied
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:344
 * @route "/features/layers/detours/denied"
 */
var deniedForm = (options) => ({
    action: denied.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourDenied
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:344
 * @route "/features/layers/detours/denied"
 */
deniedForm.get = (options) => ({
    action: denied.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourDenied
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:344
 * @route "/features/layers/detours/denied"
 */
deniedForm.head = (options) => ({
    action: denied.url(formSafeOptions('head', options)),
    method: 'get',
});
denied.form = deniedForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourMissing
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:349
 * @route "/features/layers/detours/missing"
 */
var missing = (options) => ({
    url: missing.url(options),
    method: 'get',
});
missing.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/detours/missing',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourMissing
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:349
 * @route "/features/layers/detours/missing"
 */
missing.url = (options) => {
    return missing.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourMissing
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:349
 * @route "/features/layers/detours/missing"
 */
missing.get = (options) => ({
    url: missing.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourMissing
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:349
 * @route "/features/layers/detours/missing"
 */
missing.head = (options) => ({
    url: missing.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourMissing
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:349
 * @route "/features/layers/detours/missing"
 */
var missingForm = (options) => ({
    action: missing.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourMissing
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:349
 * @route "/features/layers/detours/missing"
 */
missingForm.get = (options) => ({
    action: missing.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourMissing
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:349
 * @route "/features/layers/detours/missing"
 */
missingForm.head = (options) => ({
    action: missing.url(formSafeOptions('head', options)),
    method: 'get',
});
missing.form = missingForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourBroken
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:354
 * @route "/features/layers/detours/broken"
 */
var broken = (options) => ({
    url: broken.url(options),
    method: 'get',
});
broken.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/detours/broken',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourBroken
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:354
 * @route "/features/layers/detours/broken"
 */
broken.url = (options) => {
    return broken.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourBroken
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:354
 * @route "/features/layers/detours/broken"
 */
broken.get = (options) => ({
    url: broken.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourBroken
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:354
 * @route "/features/layers/detours/broken"
 */
broken.head = (options) => ({
    url: broken.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourBroken
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:354
 * @route "/features/layers/detours/broken"
 */
var brokenForm = (options) => ({
    action: broken.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourBroken
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:354
 * @route "/features/layers/detours/broken"
 */
brokenForm.get = (options) => ({
    action: broken.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detourBroken
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:354
 * @route "/features/layers/detours/broken"
 */
brokenForm.head = (options) => ({
    action: broken.url(formSafeOptions('head', options)),
    method: 'get',
});
broken.form = brokenForm;
var detour$1 = {
    confirm,
    complete,
    forget,
    denied,
    missing,
    broken,
};
//#endregion
//#region resources/js/wayfinder/routes/features/layers/index.ts
/**
 * @see \App\Http\Controllers\Feature\LayerController::dialogs
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:32
 * @route "/features/layers/dialogs"
 */
var dialogs = (options) => ({
    url: dialogs.url(options),
    method: 'get',
});
dialogs.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/dialogs',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::dialogs
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:32
 * @route "/features/layers/dialogs"
 */
dialogs.url = (options) => {
    return dialogs.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::dialogs
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:32
 * @route "/features/layers/dialogs"
 */
dialogs.get = (options) => ({
    url: dialogs.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::dialogs
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:32
 * @route "/features/layers/dialogs"
 */
dialogs.head = (options) => ({
    url: dialogs.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::dialogs
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:32
 * @route "/features/layers/dialogs"
 */
var dialogsForm = (options) => ({
    action: dialogs.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::dialogs
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:32
 * @route "/features/layers/dialogs"
 */
dialogsForm.get = (options) => ({
    action: dialogs.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::dialogs
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:32
 * @route "/features/layers/dialogs"
 */
dialogsForm.head = (options) => ({
    action: dialogs.url(formSafeOptions('head', options)),
    method: 'get',
});
dialogs.form = dialogsForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::stacked
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:99
 * @route "/features/layers/stacked"
 */
var stacked = (options) => ({
    url: stacked.url(options),
    method: 'get',
});
stacked.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/stacked',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::stacked
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:99
 * @route "/features/layers/stacked"
 */
stacked.url = (options) => {
    return stacked.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::stacked
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:99
 * @route "/features/layers/stacked"
 */
stacked.get = (options) => ({
    url: stacked.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::stacked
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:99
 * @route "/features/layers/stacked"
 */
stacked.head = (options) => ({
    url: stacked.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::stacked
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:99
 * @route "/features/layers/stacked"
 */
var stackedForm = (options) => ({
    action: stacked.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::stacked
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:99
 * @route "/features/layers/stacked"
 */
stackedForm.get = (options) => ({
    action: stacked.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::stacked
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:99
 * @route "/features/layers/stacked"
 */
stackedForm.head = (options) => ({
    action: stacked.url(formSafeOptions('head', options)),
    method: 'get',
});
stacked.form = stackedForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::organization
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:108
 * @route "/features/layers/stacked/{organization}"
 */
var organization = (args, options) => ({
    url: organization.url(args, options),
    method: 'get',
});
organization.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/stacked/{organization}',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::organization
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:108
 * @route "/features/layers/stacked/{organization}"
 */
organization.url = (args, options) => {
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
        organization.definition.url
            .replace('{organization}', parsedArgs.organization.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::organization
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:108
 * @route "/features/layers/stacked/{organization}"
 */
organization.get = (args, options) => ({
    url: organization.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::organization
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:108
 * @route "/features/layers/stacked/{organization}"
 */
organization.head = (args, options) => ({
    url: organization.url(args, options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::organization
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:108
 * @route "/features/layers/stacked/{organization}"
 */
var organizationForm = (args, options) => ({
    action: organization.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::organization
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:108
 * @route "/features/layers/stacked/{organization}"
 */
organizationForm.get = (args, options) => ({
    action: organization.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::organization
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:108
 * @route "/features/layers/stacked/{organization}"
 */
organizationForm.head = (args, options) => ({
    action: organization.url(args, formSafeOptions('head', options)),
    method: 'get',
});
organization.form = organizationForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::local
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:151
 * @route "/features/layers/local"
 */
var local = (options) => ({
    url: local.url(options),
    method: 'get',
});
local.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/local',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::local
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:151
 * @route "/features/layers/local"
 */
local.url = (options) => {
    return local.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::local
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:151
 * @route "/features/layers/local"
 */
local.get = (options) => ({
    url: local.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::local
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:151
 * @route "/features/layers/local"
 */
local.head = (options) => ({
    url: local.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::local
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:151
 * @route "/features/layers/local"
 */
var localForm = (options) => ({
    action: local.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::local
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:151
 * @route "/features/layers/local"
 */
localForm.get = (options) => ({
    action: local.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::local
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:151
 * @route "/features/layers/local"
 */
localForm.head = (options) => ({
    action: local.url(formSafeOptions('head', options)),
    method: 'get',
});
local.form = localForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::inside
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:167
 * @route "/features/layers/inside"
 */
var inside = (options) => ({
    url: inside.url(options),
    method: 'get',
});
inside.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/inside',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::inside
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:167
 * @route "/features/layers/inside"
 */
inside.url = (options) => {
    return inside.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::inside
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:167
 * @route "/features/layers/inside"
 */
inside.get = (options) => ({
    url: inside.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::inside
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:167
 * @route "/features/layers/inside"
 */
inside.head = (options) => ({
    url: inside.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::inside
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:167
 * @route "/features/layers/inside"
 */
var insideForm = (options) => ({
    action: inside.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::inside
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:167
 * @route "/features/layers/inside"
 */
insideForm.get = (options) => ({
    action: inside.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::inside
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:167
 * @route "/features/layers/inside"
 */
insideForm.head = (options) => ({
    action: inside.url(formSafeOptions('head', options)),
    method: 'get',
});
inside.form = insideForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::features
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:203
 * @route "/features/layers/features"
 */
var features = (options) => ({
    url: features.url(options),
    method: 'get',
});
features.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/features',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::features
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:203
 * @route "/features/layers/features"
 */
features.url = (options) => {
    return features.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::features
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:203
 * @route "/features/layers/features"
 */
features.get = (options) => ({
    url: features.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::features
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:203
 * @route "/features/layers/features"
 */
features.head = (options) => ({
    url: features.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::features
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:203
 * @route "/features/layers/features"
 */
var featuresForm = (options) => ({
    action: features.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::features
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:203
 * @route "/features/layers/features"
 */
featuresForm.get = (options) => ({
    action: features.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::features
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:203
 * @route "/features/layers/features"
 */
featuresForm.head = (options) => ({
    action: features.url(formSafeOptions('head', options)),
    method: 'get',
});
features.form = featuresForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::cold
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:244
 * @route "/features/layers/cold"
 */
var cold = (options) => ({
    url: cold.url(options),
    method: 'get',
});
cold.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/cold',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::cold
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:244
 * @route "/features/layers/cold"
 */
cold.url = (options) => {
    return cold.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::cold
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:244
 * @route "/features/layers/cold"
 */
cold.get = (options) => ({
    url: cold.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::cold
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:244
 * @route "/features/layers/cold"
 */
cold.head = (options) => ({
    url: cold.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::cold
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:244
 * @route "/features/layers/cold"
 */
var coldForm = (options) => ({
    action: cold.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::cold
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:244
 * @route "/features/layers/cold"
 */
coldForm.get = (options) => ({
    action: cold.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::cold
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:244
 * @route "/features/layers/cold"
 */
coldForm.head = (options) => ({
    action: cold.url(formSafeOptions('head', options)),
    method: 'get',
});
cold.form = coldForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:271
 * @route "/features/layers/wizard"
 */
var wizard = (options) => ({
    url: wizard.url(options),
    method: 'get',
});
wizard.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/wizard',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:271
 * @route "/features/layers/wizard"
 */
wizard.url = (options) => {
    return wizard.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:271
 * @route "/features/layers/wizard"
 */
wizard.get = (options) => ({
    url: wizard.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:271
 * @route "/features/layers/wizard"
 */
wizard.head = (options) => ({
    url: wizard.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:271
 * @route "/features/layers/wizard"
 */
var wizardForm = (options) => ({
    action: wizard.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:271
 * @route "/features/layers/wizard"
 */
wizardForm.get = (options) => ({
    action: wizard.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::wizard
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:271
 * @route "/features/layers/wizard"
 */
wizardForm.head = (options) => ({
    action: wizard.url(formSafeOptions('head', options)),
    method: 'get',
});
wizard.form = wizardForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::detours
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:317
 * @route "/features/layers/detours"
 */
var detours = (options) => ({
    url: detours.url(options),
    method: 'get',
});
detours.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/detours',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detours
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:317
 * @route "/features/layers/detours"
 */
detours.url = (options) => {
    return detours.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detours
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:317
 * @route "/features/layers/detours"
 */
detours.get = (options) => ({
    url: detours.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detours
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:317
 * @route "/features/layers/detours"
 */
detours.head = (options) => ({
    url: detours.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detours
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:317
 * @route "/features/layers/detours"
 */
var detoursForm = (options) => ({
    action: detours.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detours
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:317
 * @route "/features/layers/detours"
 */
detoursForm.get = (options) => ({
    action: detours.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detours
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:317
 * @route "/features/layers/detours"
 */
detoursForm.head = (options) => ({
    action: detours.url(formSafeOptions('head', options)),
    method: 'get',
});
detours.form = detoursForm;
/**
 * @see \App\Http\Controllers\Feature\LayerController::detour
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:303
 * @route "/features/layers/detours/secret"
 */
var detour = (options) => ({
    url: detour.url(options),
    method: 'get',
});
detour.definition = {
    methods: ['get', 'head'],
    url: '/features/layers/detours/secret',
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detour
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:303
 * @route "/features/layers/detours/secret"
 */
detour.url = (options) => {
    return detour.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\LayerController::detour
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:303
 * @route "/features/layers/detours/secret"
 */
detour.get = (options) => ({
    url: detour.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detour
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:303
 * @route "/features/layers/detours/secret"
 */
detour.head = (options) => ({
    url: detour.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detour
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:303
 * @route "/features/layers/detours/secret"
 */
var detourForm = (options) => ({
    action: detour.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detour
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:303
 * @route "/features/layers/detours/secret"
 */
detourForm.get = (options) => ({
    action: detour.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\LayerController::detour
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/LayerController.php:303
 * @route "/features/layers/detours/secret"
 */
detourForm.head = (options) => ({
    action: detour.url(formSafeOptions('head', options)),
    method: 'get',
});
detour.form = detourForm;
var layers = {
    stacked,
    detours,
    dialogs: Object.assign(dialogs, dialogs$1),
    organization: Object.assign(organization, organization$1),
    local: Object.assign(local, local$1),
    inside: Object.assign(inside, inside$1),
    features: Object.assign(features, features$1),
    cold: Object.assign(cold, cold$1),
    wizard: Object.assign(wizard, wizard$1),
    detour: Object.assign(detour, detour$1),
};
//#endregion
export { layers as t };
