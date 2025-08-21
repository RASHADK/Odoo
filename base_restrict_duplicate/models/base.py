from odoo import models, api

class Base(models.AbstractModel):
    _inherit = 'base'

    def get_copy_values(self, default=None):
        """
        New method to get the values for a copy, without creating the record.
        This is called by the JS override.
        The original 'copy' method is left untouched.
        """
        self.ensure_one()
        vals = self._copy_data(default)[0]
        return vals
