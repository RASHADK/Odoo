# -*- coding: utf-8 -*-

from odoo import models, fields, api
from odoo.exceptions import UserError
import time

import logging # Optional: for logging
_logger = logging.getLogger(__name__) # Optional: for logging

class SpinnerTestModel(models.Model):
    _name = 'spinner.test.model'
    _description = 'Spinner Test Model'

    name = fields.Char(default="Spinner Test Record")

    @api.model
    def do_something(self, delay_ms=2000):
        """
        Simulates a long-running task by sleeping for the specified number of milliseconds.
        """
        _logger.info(f"RPC 'do_something' called with delay_ms: {delay_ms}")
        time.sleep(delay_ms / 1000.0) # time.sleep takes seconds
        return {'status': 'success', 'message': f'Task completed after {delay_ms}ms'}

    @api.model
    def do_something_that_fails(self, delay_ms=2000):
        """
        Simulates a long-running task that eventually fails.
        """
        _logger.info(f"RPC 'do_something_that_fails' called with delay_ms: {delay_ms}")
        time.sleep(delay_ms / 1000.0) # time.sleep takes seconds
        raise UserError(f"Simulated failure after {delay_ms}ms!")
