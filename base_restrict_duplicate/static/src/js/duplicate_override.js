odoo.define('base_restrict_duplicate.BasicModel', function (require) {
"use strict";

var BasicModel = require('web.BasicModel');

BasicModel.include({
    /**
     * @override
     */
    duplicateRecord: function (recordId) {
        var self = this;
        return this._rpc({
            model: this.modelName,
            method: 'get_copy_values',
            args: [[recordId]],
            context: this.getContext(),
        }).then(function (result) {
            var context = self.getContext();
            _.each(result, function (value, key) {
                context['default_' + key] = value;
            });

            return self.do_action({
                type: 'ir.actions.act_window',
                res_model: self.modelName,
                views: [[false, 'form']],
                target: 'current',
                context: context,
            });
        });
    },
});

});
