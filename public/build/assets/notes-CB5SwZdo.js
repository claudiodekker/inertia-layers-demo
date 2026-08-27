import {
    r as queryParams,
    t as applyUrlDefaults,
} from './wayfinder-D1bvHMqw.js';
//#region resources/js/wayfinder/routes/contacts/notes/index.ts
/**
 * @see \App\Http\Controllers\Crm\NoteController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/NoteController.php:12
 * @route "/contacts/{contact}/notes"
 */
var store = (args, options) => ({
    url: store.url(args, options),
    method: 'post',
});
store.definition = {
    methods: ['post'],
    url: '/contacts/{contact}/notes',
};
/**
 * @see \App\Http\Controllers\Crm\NoteController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/NoteController.php:12
 * @route "/contacts/{contact}/notes"
 */
store.url = (args, options) => {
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
        store.definition.url
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Crm\NoteController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/NoteController.php:12
 * @route "/contacts/{contact}/notes"
 */
store.post = (args, options) => ({
    url: store.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\NoteController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/NoteController.php:12
 * @route "/contacts/{contact}/notes"
 */
var storeForm = (args, options) => ({
    action: store.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Crm\NoteController::store
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Crm/NoteController.php:12
 * @route "/contacts/{contact}/notes"
 */
storeForm.post = (args, options) => ({
    action: store.url(args, options),
    method: 'post',
});
store.form = storeForm;
var notes = { store };
//#endregion
export { notes as t };
