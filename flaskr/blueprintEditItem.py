from .classmodules import (

    inventory_modifier
)

import json

from . import db

from flask import (
    Blueprint, render_template, request
    )

inventoryModifier = inventory_modifier.InventoryModifier(db.DatabaseConnector)

bp = Blueprint('blueprintEditItem', __name__, url_prefix='/editItem')

@bp.route('/json', methods=['POST'])
def itemEditJson():
    
    # Store the data submitted from the form in a variable.
    editedItem = request.get_json()

    print(editedItem)

    inventoryModifier.editItem(
            itemId= editedItem['id'],
            itemName= editedItem['itemName'],
            itemBrand= editedItem['itemBrand'],
            quantity= editedItem['quantity'],
            units= editedItem['units'],
            expirationDate= editedItem['expirationDate']
            )

    return json.JSONEncoder().encode("Edit item request received")