from .classmodules import inventory_modifier

from . import db

from flask import (
    Blueprint, render_template, request
)

import json

bp = Blueprint('blueprintAddItem', __name__, url_prefix='/addItem')

@bp.route('/json', methods=['POST'])
def addItemjson():

    # Store the data submitted from the form in a variable.
    newItem = request.get_json()

    # Instantiate classes for altering the inventory database.
    inventoryModifier = inventory_modifier.InventoryModifier(db.DatabaseConnector)
    
    # Add the new item to the database.
    inventoryModifier.addItem(newItem)

    return json.JSONEncoder().encode("Item successfully added to the database.")