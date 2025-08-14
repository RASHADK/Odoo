# -*- coding: utf-8 -*-

from odoo import models, fields, api

class CrmTeam(models.Model):
    _inherit = 'crm.team'

    department_id = fields.Many2one(
        'hr.department',
        string='Department'
    )

    @api.onchange('department_id')
    def _onchange_department_id(self):
        """When a department is selected, load its employees as sales team members"""
        if self.department_id:
            # Get all users linked to employees in this department
            users = self.env['hr.employee'].search([
                ('department_id', '=', self.department_id.id),
                ('user_id', '!=', False)
            ]).mapped('user_id')

            # Replace member_ids with these users
            self.member_ids = [(6, 0, users.ids)]
        else:
            self.member_ids = [(5, 0, 0)]  # Clear members
