import {
    n as formSafeOptions,
    r as queryParams,
    t as applyUrlDefaults,
} from './wayfinder-D1bvHMqw.js';
//#region resources/js/wayfinder/App/Http/Controllers/Feature/FormController.ts
/**
 * @see \App\Http\Controllers\Feature\FormController::useForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:22
 * @route "/features/forms/use-form"
 */
var useForm = (options) => ({
    url: useForm.url(options),
    method: 'get',
});
useForm.definition = {
    methods: ['get', 'head'],
    url: '/features/forms/use-form',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::useForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:22
 * @route "/features/forms/use-form"
 */
useForm.url = (options) => {
    return useForm.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::useForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:22
 * @route "/features/forms/use-form"
 */
useForm.get = (options) => ({
    url: useForm.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::useForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:22
 * @route "/features/forms/use-form"
 */
useForm.head = (options) => ({
    url: useForm.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::useForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:22
 * @route "/features/forms/use-form"
 */
var useFormForm = (options) => ({
    action: useForm.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::useForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:22
 * @route "/features/forms/use-form"
 */
useFormForm.get = (options) => ({
    action: useForm.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::useForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:22
 * @route "/features/forms/use-form"
 */
useFormForm.head = (options) => ({
    action: useForm.url(formSafeOptions('head', options)),
    method: 'get',
});
useForm.form = useFormForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::submitUseForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:27
 * @route "/features/forms/use-form"
 */
var submitUseForm = (options) => ({
    url: submitUseForm.url(options),
    method: 'post',
});
submitUseForm.definition = {
    methods: ['post'],
    url: '/features/forms/use-form',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitUseForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:27
 * @route "/features/forms/use-form"
 */
submitUseForm.url = (options) => {
    return submitUseForm.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitUseForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:27
 * @route "/features/forms/use-form"
 */
submitUseForm.post = (options) => ({
    url: submitUseForm.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitUseForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:27
 * @route "/features/forms/use-form"
 */
var submitUseFormForm = (options) => ({
    action: submitUseForm.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitUseForm
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:27
 * @route "/features/forms/use-form"
 */
submitUseFormForm.post = (options) => ({
    action: submitUseForm.url(options),
    method: 'post',
});
submitUseForm.form = submitUseFormForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::formComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:32
 * @route "/features/forms/form-component"
 */
var formComponent = (options) => ({
    url: formComponent.url(options),
    method: 'get',
});
formComponent.definition = {
    methods: ['get', 'head'],
    url: '/features/forms/form-component',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::formComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:32
 * @route "/features/forms/form-component"
 */
formComponent.url = (options) => {
    return formComponent.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::formComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:32
 * @route "/features/forms/form-component"
 */
formComponent.get = (options) => ({
    url: formComponent.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::formComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:32
 * @route "/features/forms/form-component"
 */
formComponent.head = (options) => ({
    url: formComponent.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::formComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:32
 * @route "/features/forms/form-component"
 */
var formComponentForm = (options) => ({
    action: formComponent.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::formComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:32
 * @route "/features/forms/form-component"
 */
formComponentForm.get = (options) => ({
    action: formComponent.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::formComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:32
 * @route "/features/forms/form-component"
 */
formComponentForm.head = (options) => ({
    action: formComponent.url(formSafeOptions('head', options)),
    method: 'get',
});
formComponent.form = formComponentForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFormComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:37
 * @route "/features/forms/form-component"
 */
var submitFormComponent = (options) => ({
    url: submitFormComponent.url(options),
    method: 'post',
});
submitFormComponent.definition = {
    methods: ['post'],
    url: '/features/forms/form-component',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFormComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:37
 * @route "/features/forms/form-component"
 */
submitFormComponent.url = (options) => {
    return submitFormComponent.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFormComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:37
 * @route "/features/forms/form-component"
 */
submitFormComponent.post = (options) => ({
    url: submitFormComponent.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFormComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:37
 * @route "/features/forms/form-component"
 */
var submitFormComponentForm = (options) => ({
    action: submitFormComponent.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFormComponent
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:37
 * @route "/features/forms/form-component"
 */
submitFormComponentForm.post = (options) => ({
    action: submitFormComponent.url(options),
    method: 'post',
});
submitFormComponent.form = submitFormComponentForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::fileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:42
 * @route "/features/forms/file-uploads"
 */
var fileUploads = (options) => ({
    url: fileUploads.url(options),
    method: 'get',
});
fileUploads.definition = {
    methods: ['get', 'head'],
    url: '/features/forms/file-uploads',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::fileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:42
 * @route "/features/forms/file-uploads"
 */
fileUploads.url = (options) => {
    return fileUploads.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::fileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:42
 * @route "/features/forms/file-uploads"
 */
fileUploads.get = (options) => ({
    url: fileUploads.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::fileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:42
 * @route "/features/forms/file-uploads"
 */
fileUploads.head = (options) => ({
    url: fileUploads.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::fileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:42
 * @route "/features/forms/file-uploads"
 */
var fileUploadsForm = (options) => ({
    action: fileUploads.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::fileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:42
 * @route "/features/forms/file-uploads"
 */
fileUploadsForm.get = (options) => ({
    action: fileUploads.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::fileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:42
 * @route "/features/forms/file-uploads"
 */
fileUploadsForm.head = (options) => ({
    action: fileUploads.url(formSafeOptions('head', options)),
    method: 'get',
});
fileUploads.form = fileUploadsForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:47
 * @route "/features/forms/file-uploads"
 */
var submitFileUploads = (options) => ({
    url: submitFileUploads.url(options),
    method: 'post',
});
submitFileUploads.definition = {
    methods: ['post'],
    url: '/features/forms/file-uploads',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:47
 * @route "/features/forms/file-uploads"
 */
submitFileUploads.url = (options) => {
    return submitFileUploads.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:47
 * @route "/features/forms/file-uploads"
 */
submitFileUploads.post = (options) => ({
    url: submitFileUploads.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:47
 * @route "/features/forms/file-uploads"
 */
var submitFileUploadsForm = (options) => ({
    action: submitFileUploads.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitFileUploads
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:47
 * @route "/features/forms/file-uploads"
 */
submitFileUploadsForm.post = (options) => ({
    action: submitFileUploads.url(options),
    method: 'post',
});
submitFileUploads.form = submitFileUploadsForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::validation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:56
 * @route "/features/forms/validation"
 */
var validation = (options) => ({
    url: validation.url(options),
    method: 'get',
});
validation.definition = {
    methods: ['get', 'head'],
    url: '/features/forms/validation',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::validation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:56
 * @route "/features/forms/validation"
 */
validation.url = (options) => {
    return validation.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::validation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:56
 * @route "/features/forms/validation"
 */
validation.get = (options) => ({
    url: validation.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::validation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:56
 * @route "/features/forms/validation"
 */
validation.head = (options) => ({
    url: validation.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::validation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:56
 * @route "/features/forms/validation"
 */
var validationForm = (options) => ({
    action: validation.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::validation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:56
 * @route "/features/forms/validation"
 */
validationForm.get = (options) => ({
    action: validation.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::validation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:56
 * @route "/features/forms/validation"
 */
validationForm.head = (options) => ({
    action: validation.url(formSafeOptions('head', options)),
    method: 'get',
});
validation.form = validationForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:61
 * @route "/features/forms/validation"
 */
var submitValidation = (options) => ({
    url: submitValidation.url(options),
    method: 'post',
});
submitValidation.definition = {
    methods: ['post'],
    url: '/features/forms/validation',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:61
 * @route "/features/forms/validation"
 */
submitValidation.url = (options) => {
    return submitValidation.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:61
 * @route "/features/forms/validation"
 */
submitValidation.post = (options) => ({
    url: submitValidation.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:61
 * @route "/features/forms/validation"
 */
var submitValidationForm = (options) => ({
    action: submitValidation.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidation
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:61
 * @route "/features/forms/validation"
 */
submitValidationForm.post = (options) => ({
    action: submitValidation.url(options),
    method: 'post',
});
submitValidation.form = submitValidationForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidationSecondary
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:66
 * @route "/features/forms/validation/secondary"
 */
var submitValidationSecondary = (options) => ({
    url: submitValidationSecondary.url(options),
    method: 'post',
});
submitValidationSecondary.definition = {
    methods: ['post'],
    url: '/features/forms/validation/secondary',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidationSecondary
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:66
 * @route "/features/forms/validation/secondary"
 */
submitValidationSecondary.url = (options) => {
    return submitValidationSecondary.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidationSecondary
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:66
 * @route "/features/forms/validation/secondary"
 */
submitValidationSecondary.post = (options) => ({
    url: submitValidationSecondary.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidationSecondary
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:66
 * @route "/features/forms/validation/secondary"
 */
var submitValidationSecondaryForm = (options) => ({
    action: submitValidationSecondary.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitValidationSecondary
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:66
 * @route "/features/forms/validation/secondary"
 */
submitValidationSecondaryForm.post = (options) => ({
    action: submitValidationSecondary.url(options),
    method: 'post',
});
submitValidationSecondary.form = submitValidationSecondaryForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::precognition
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:71
 * @route "/features/forms/precognition"
 */
var precognition = (options) => ({
    url: precognition.url(options),
    method: 'get',
});
precognition.definition = {
    methods: ['get', 'head'],
    url: '/features/forms/precognition',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::precognition
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:71
 * @route "/features/forms/precognition"
 */
precognition.url = (options) => {
    return precognition.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::precognition
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:71
 * @route "/features/forms/precognition"
 */
precognition.get = (options) => ({
    url: precognition.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::precognition
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:71
 * @route "/features/forms/precognition"
 */
precognition.head = (options) => ({
    url: precognition.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::precognition
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:71
 * @route "/features/forms/precognition"
 */
var precognitionForm = (options) => ({
    action: precognition.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::precognition
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:71
 * @route "/features/forms/precognition"
 */
precognitionForm.get = (options) => ({
    action: precognition.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::precognition
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:71
 * @route "/features/forms/precognition"
 */
precognitionForm.head = (options) => ({
    action: precognition.url(formSafeOptions('head', options)),
    method: 'get',
});
precognition.form = precognitionForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::storeAccount
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:76
 * @route "/features/forms/precognition"
 */
var storeAccount = (options) => ({
    url: storeAccount.url(options),
    method: 'post',
});
storeAccount.definition = {
    methods: ['post'],
    url: '/features/forms/precognition',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::storeAccount
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:76
 * @route "/features/forms/precognition"
 */
storeAccount.url = (options) => {
    return storeAccount.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::storeAccount
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:76
 * @route "/features/forms/precognition"
 */
storeAccount.post = (options) => ({
    url: storeAccount.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::storeAccount
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:76
 * @route "/features/forms/precognition"
 */
var storeAccountForm = (options) => ({
    action: storeAccount.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::storeAccount
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:76
 * @route "/features/forms/precognition"
 */
storeAccountForm.post = (options) => ({
    action: storeAccount.url(options),
    method: 'post',
});
storeAccount.form = storeAccountForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::optimisticUpdates
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:81
 * @route "/features/forms/optimistic-updates"
 */
var optimisticUpdates = (options) => ({
    url: optimisticUpdates.url(options),
    method: 'get',
});
optimisticUpdates.definition = {
    methods: ['get', 'head'],
    url: '/features/forms/optimistic-updates',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::optimisticUpdates
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:81
 * @route "/features/forms/optimistic-updates"
 */
optimisticUpdates.url = (options) => {
    return optimisticUpdates.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::optimisticUpdates
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:81
 * @route "/features/forms/optimistic-updates"
 */
optimisticUpdates.get = (options) => ({
    url: optimisticUpdates.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::optimisticUpdates
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:81
 * @route "/features/forms/optimistic-updates"
 */
optimisticUpdates.head = (options) => ({
    url: optimisticUpdates.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::optimisticUpdates
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:81
 * @route "/features/forms/optimistic-updates"
 */
var optimisticUpdatesForm = (options) => ({
    action: optimisticUpdates.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::optimisticUpdates
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:81
 * @route "/features/forms/optimistic-updates"
 */
optimisticUpdatesForm.get = (options) => ({
    action: optimisticUpdates.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::optimisticUpdates
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:81
 * @route "/features/forms/optimistic-updates"
 */
optimisticUpdatesForm.head = (options) => ({
    action: optimisticUpdates.url(formSafeOptions('head', options)),
    method: 'get',
});
optimisticUpdates.form = optimisticUpdatesForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:116
 * @route "/features/forms/optimistic-toggle/{contact}"
 */
var toggleFavorite = (args, options) => ({
    url: toggleFavorite.url(args, options),
    method: 'post',
});
toggleFavorite.definition = {
    methods: ['post'],
    url: '/features/forms/optimistic-toggle/{contact}',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:116
 * @route "/features/forms/optimistic-toggle/{contact}"
 */
toggleFavorite.url = (args, options) => {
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
        toggleFavorite.definition.url
            .replace('{contact}', parsedArgs.contact.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};
/**
 * @see \App\Http\Controllers\Feature\FormController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:116
 * @route "/features/forms/optimistic-toggle/{contact}"
 */
toggleFavorite.post = (args, options) => ({
    url: toggleFavorite.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:116
 * @route "/features/forms/optimistic-toggle/{contact}"
 */
var toggleFavoriteForm = (args, options) => ({
    action: toggleFavorite.url(args, options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::toggleFavorite
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:116
 * @route "/features/forms/optimistic-toggle/{contact}"
 */
toggleFavoriteForm.post = (args, options) => ({
    action: toggleFavorite.url(args, options),
    method: 'post',
});
toggleFavorite.form = toggleFavoriteForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::useFormContext
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:90
 * @route "/features/forms/use-form-context"
 */
var useFormContext = (options) => ({
    url: useFormContext.url(options),
    method: 'get',
});
useFormContext.definition = {
    methods: ['get', 'head'],
    url: '/features/forms/use-form-context',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::useFormContext
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:90
 * @route "/features/forms/use-form-context"
 */
useFormContext.url = (options) => {
    return useFormContext.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::useFormContext
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:90
 * @route "/features/forms/use-form-context"
 */
useFormContext.get = (options) => ({
    url: useFormContext.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::useFormContext
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:90
 * @route "/features/forms/use-form-context"
 */
useFormContext.head = (options) => ({
    url: useFormContext.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::useFormContext
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:90
 * @route "/features/forms/use-form-context"
 */
var useFormContextForm = (options) => ({
    action: useFormContext.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::useFormContext
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:90
 * @route "/features/forms/use-form-context"
 */
useFormContextForm.get = (options) => ({
    action: useFormContext.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::useFormContext
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:90
 * @route "/features/forms/use-form-context"
 */
useFormContextForm.head = (options) => ({
    action: useFormContext.url(formSafeOptions('head', options)),
    method: 'get',
});
useFormContext.form = useFormContextForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::dottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:95
 * @route "/features/forms/dotted-keys"
 */
var dottedKeys = (options) => ({
    url: dottedKeys.url(options),
    method: 'get',
});
dottedKeys.definition = {
    methods: ['get', 'head'],
    url: '/features/forms/dotted-keys',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::dottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:95
 * @route "/features/forms/dotted-keys"
 */
dottedKeys.url = (options) => {
    return dottedKeys.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::dottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:95
 * @route "/features/forms/dotted-keys"
 */
dottedKeys.get = (options) => ({
    url: dottedKeys.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::dottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:95
 * @route "/features/forms/dotted-keys"
 */
dottedKeys.head = (options) => ({
    url: dottedKeys.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::dottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:95
 * @route "/features/forms/dotted-keys"
 */
var dottedKeysForm = (options) => ({
    action: dottedKeys.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::dottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:95
 * @route "/features/forms/dotted-keys"
 */
dottedKeysForm.get = (options) => ({
    action: dottedKeys.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::dottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:95
 * @route "/features/forms/dotted-keys"
 */
dottedKeysForm.head = (options) => ({
    action: dottedKeys.url(formSafeOptions('head', options)),
    method: 'get',
});
dottedKeys.form = dottedKeysForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::submitDottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:100
 * @route "/features/forms/dotted-keys"
 */
var submitDottedKeys = (options) => ({
    url: submitDottedKeys.url(options),
    method: 'post',
});
submitDottedKeys.definition = {
    methods: ['post'],
    url: '/features/forms/dotted-keys',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitDottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:100
 * @route "/features/forms/dotted-keys"
 */
submitDottedKeys.url = (options) => {
    return submitDottedKeys.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::submitDottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:100
 * @route "/features/forms/dotted-keys"
 */
submitDottedKeys.post = (options) => ({
    url: submitDottedKeys.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitDottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:100
 * @route "/features/forms/dotted-keys"
 */
var submitDottedKeysForm = (options) => ({
    action: submitDottedKeys.url(options),
    method: 'post',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::submitDottedKeys
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:100
 * @route "/features/forms/dotted-keys"
 */
submitDottedKeysForm.post = (options) => ({
    action: submitDottedKeys.url(options),
    method: 'post',
});
submitDottedKeys.form = submitDottedKeysForm;
/**
 * @see \App\Http\Controllers\Feature\FormController::wayfinder
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:109
 * @route "/features/forms/wayfinder"
 */
var wayfinder = (options) => ({
    url: wayfinder.url(options),
    method: 'get',
});
wayfinder.definition = {
    methods: ['get', 'head'],
    url: '/features/forms/wayfinder',
};
/**
 * @see \App\Http\Controllers\Feature\FormController::wayfinder
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:109
 * @route "/features/forms/wayfinder"
 */
wayfinder.url = (options) => {
    return wayfinder.definition.url + queryParams(options);
};
/**
 * @see \App\Http\Controllers\Feature\FormController::wayfinder
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:109
 * @route "/features/forms/wayfinder"
 */
wayfinder.get = (options) => ({
    url: wayfinder.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::wayfinder
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:109
 * @route "/features/forms/wayfinder"
 */
wayfinder.head = (options) => ({
    url: wayfinder.url(options),
    method: 'head',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::wayfinder
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:109
 * @route "/features/forms/wayfinder"
 */
var wayfinderForm = (options) => ({
    action: wayfinder.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::wayfinder
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:109
 * @route "/features/forms/wayfinder"
 */
wayfinderForm.get = (options) => ({
    action: wayfinder.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\Feature\FormController::wayfinder
 * @see /Users/claudiodekker/Code/inertia-layers-demo/app/Http/Controllers/Feature/FormController.php:109
 * @route "/features/forms/wayfinder"
 */
wayfinderForm.head = (options) => ({
    action: wayfinder.url(formSafeOptions('head', options)),
    method: 'get',
});
wayfinder.form = wayfinderForm;
//#endregion
export {
    submitUseForm as a,
    toggleFavorite as c,
    submitFormComponent as i,
    wayfinder as l,
    submitDottedKeys as n,
    submitValidation as o,
    submitFileUploads as r,
    submitValidationSecondary as s,
    storeAccount as t,
};
