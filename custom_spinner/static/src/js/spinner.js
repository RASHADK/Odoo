odoo.define('custom_spinner.Spinner', function (require) {
    'use_strict';

    const { Component } = owl;
    const { xml } = owl.tags;

    class Spinner extends Component {
        static template = 'custom_spinner.Spinner';
        static props = {
            size: { type: String, optional: true }, // e.g., 'fa-2x', 'fa-3x'
            color: { type: String, optional: true }, // e.g., 'text-primary', 'text-danger'
        };

        get spinnerClass() {
            let classes = 'fa fa-spinner fa-spin';
            if (this.props.size) {
                classes += ` ${this.props.size}`;
            }
            if (this.props.color) {
                classes += ` ${this.props.color}`;
            } else {
                classes += ' text-primary'; // Default color
            }
            return classes;
        }
    }

    return Spinner;
});
