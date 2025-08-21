{
    'name': 'Smarter Duplicate',
    'version': '15.0.1.0.0',
    'summary': "Changes the duplicate action to not save the record immediately.",
    'description': """
This module changes the core behavior of the "Duplicate" action in Odoo.
Instead of creating and saving a new record immediately, it opens a new record form pre-filled with the copied data. The new record is only created in the database when the user explicitly clicks "Save".
This prevents creating unwanted records if the user discards the duplicated record's form.
    """,
    'author': 'Jules',
    'category': 'Extra Tools',
    'depends': ['web'],
    'data': [],
    'assets': {
        'web.assets_backend': [
            'base_restrict_duplicate/static/src/js/duplicate_override.js',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
    'license': 'LGPL-3',
}
