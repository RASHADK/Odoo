{
    'name': 'Custom Spinner',
    'version': '16.0.1.0.0',
    'category': 'Extra Tools',
    'summary': 'Adds a custom loading spinner to Odoo.',
    'author': 'Jules',
    'website': '',
    'license': 'AGPL-3',
    'depends': ['web'],
    'data': [
        'views/views.xml',
    ],
    'assets': {
        'web.assets_backend': [
            'custom_spinner/static/src/css/spinner.css',
            'custom_spinner/static/src/js/spinner.js',
            'custom_spinner/static/src/js/main.js',
            'custom_spinner/static/src/js/spinner_test_action.js',
        ],
        'web.assets_qweb': [
            'custom_spinner/static/src/xml/spinner.xml',
            'custom_spinner/static/src/xml/spinner_test_action.xml',
        ],
    },
    'installable': True,
    'application': False,
}
