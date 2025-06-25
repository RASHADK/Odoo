odoo.define('custom_spinner.SpinnerTestClientAction', function (require) {
    'use strict';

    const AbstractAction = require('web.AbstractAction');
    const core = require('web.core');
    const rpc = require('web.rpc');
    const { Component, hooks } = owl;
    const { xml } = owl.tags;
    const { useRef, useState } = hooks;

    class SpinnerTestClientAction extends Component {
        static template = xml`
            <div class="o_spinner_test_action p-4">
                <h1>Spinner Test Action</h1>
                <p>This client action demonstrates the global RPC spinner.</p>
                <button class="btn btn-primary mr-2" t-on-click="performSuccessfulRpc">
                    Perform Successful RPC (2s delay)
                </button>
                <button class="btn btn-danger" t-on-click="performFailingRpc">
                    Perform Failing RPC (2s delay)
                </button>
                <div t-if="state.rpcResult" class="mt-3">
                    <strong>RPC Result:</strong>
                    <pre><t t-esc="state.rpcResult"/></pre>
                </div>
                <div t-if="state.rpcError" class="mt-3 text-danger">
                    <strong>RPC Error:</strong>
                    <pre><t t-esc="state.rpcError"/></pre>
                </div>
            </div>`;

        setup() {
            this.state = useState({
                rpcResult: null,
                rpcError: null,
            });
        }

        async performSuccessfulRpc() {
            this.state.rpcResult = null;
            this.state.rpcError = null;
            try {
                // We need a simple Python model and method for this RPC call.
                // Let's assume we have a model 'spinner.test.model' and method 'do_something'
                const result = await rpc.query({
                    model: 'spinner.test.model',
                    method: 'do_something',
                    args: [2000], // Pass delay_ms as argument
                });
                this.state.rpcResult = JSON.stringify(result, null, 2);
                console.log("Successful RPC complete", result);

            } catch (error) {
                this.state.rpcError = error.message && error.message.data && error.message.data.message ? error.message.data.message : (error.message || 'An unknown error occurred.');
                console.error("RPC Error:", error);
            }
        }

        async performFailingRpc() {
            this.state.rpcResult = null;
            this.state.rpcError = null;
            try {
                // Simulate a failing RPC call
                const result = await rpc.query({
                    model: 'spinner.test.model',
                    method: 'do_something_that_fails',
                    args: [2000], // Pass delay_ms as argument
                });
                // This line should not be reached if the RPC fails as expected
                this.state.rpcResult = JSON.stringify(result, null, 2);

            } catch (error) {
                 this.state.rpcError = error.message && error.message.data && error.message.data.message ? error.message.data.message : (error.message || 'An unknown error occurred during failing RPC.');
                 console.error("RPC Error (expected):", error);
            }
        }
    }

    core.action_registry.add('custom_spinner.SpinnerTestClientAction', SpinnerTestClientAction);

    return SpinnerTestClientAction;
});
