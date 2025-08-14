# -*- coding: utf-8 -*-
{
    'name': "Crm customization",
    'summary': "Custom CRM access for HODs",
    'description': "Allows Sales HOD to view CRM and employee data based on department structure.",
    'author': "My Company",
    'category': 'Sales/CRM',
    'version': '18.0',

    'depends': ['base', 'crm', 'hr'],

    'data': [
        'security/security.xml',
        'views/crm_team.xml',
    ],

}

