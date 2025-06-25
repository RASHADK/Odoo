odoo.define('custom_spinner.main', function (require) {
    'use_strict';

    const { Component, mount, utils, App } = owl;
    const { xml } = owl.tags;
    const Spinner = require('custom_spinner.Spinner');
    const AbstractService = require('web.AbstractService');
    const core = require('web.core');
    const rpc = require('web.rpc'); // Ensure rpc is imported

    let spinnerInstance = null;
    let spinnerRefCount = 0;

    // Define a simple service to manage the global spinner
    const SpinnerService = AbstractService.extend({
        name: 'spinner_service',

        // Function to show the global spinner
        show() {
            spinnerRefCount++;
            if (!spinnerInstance) {
                const spinnerApp = new App(SpinnerWrapper, {
                    // Props for SpinnerWrapper if any, or directly for Spinner
                    props: {
                        size: 'fa-3x', // Example size
                        color: 'text-light' // Example color
                    },
                    env: odoo.loader.modules.get('@web/env').env // Get the global env
                });
                const target = document.createElement('div');
                document.body.appendChild(target);
                mount(OverlaySpinner, { target: target, props: {} }); // Mount OverlaySpinner
                spinnerInstance = target; // Keep track of the mounted element
            }
        },

        // Function to hide the global spinner
        hide() {
            spinnerRefCount--;
            if (spinnerRefCount <= 0) {
                if (spinnerInstance) {
                    // Assuming spinnerInstance is the OWL component instance or its root DOM element
                    // If spinnerInstance is the root DOM element:
                    spinnerInstance.remove(); // Or document.body.removeChild(spinnerInstance) if it was appended to body
                    spinnerInstance = null;
                }
                spinnerRefCount = 0; // Reset ref count
            }
        },
    });

    // Register the service
    core.serviceRegistry.add('spinner_service', SpinnerService);

    // --- Define OverlaySpinner Component ---
    class OverlaySpinner extends Component {
        static template = 'custom_spinner.OverlaySpinner';
        static components = { Spinner };
    }
    // --- End OverlaySpinner Component ---


    // Example of how to use the service with RPC
    // We can patch the rpc.query to automatically show/hide the spinner
    const originalRpcQuery = rpc.query.bind(rpc);
    rpc.query = function (params, options) {
        const spinnerService = odoo.__WOWL_DEBUG__.root.env.services.spinner_service;
        if (!options || options.silent !== true) {
            spinnerService.show();
        }
        return originalRpcQuery(params, options).finally(() => {
            if (!options || options.silent !== true) {
                spinnerService.hide();
            }
        });
    };

    return {
        SpinnerService,
        // Export the spinner component if it needs to be used directly in other OWL components
        Spinner,
        OverlaySpinner,
    };
});
