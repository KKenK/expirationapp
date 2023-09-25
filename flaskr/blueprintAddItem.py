from .classmodules import inventory_modifier

from . import db

from flask import (
    Blueprint, render_template, request
)

import json

bp = Blueprint('blueprintAddItem', __name__, url_prefix='/addItem')

@bp.route('/', methods=['GET'])
def addItemFormPage():

    return render_template('addItemForm.html')

@bp.route('/success', methods=['POST'])
def successPage():
    
    # Store the data submitted from the form in a variable.
    newItem = {
        'itemName':request.form.get('itemName'),
        'itemBrand':request.form.get('itemBrand'),
        'quantity':request.form.get('quantity'),
        'units':request.form.get('units'),
        'expirationDate':request.form.get('expirationDate'),
        }

    # Instantiate classes for altering the inventory database.
    inventoryModifier = inventory_modifier.InventoryModifier(db.DatabaseConnector)
    
    # Add the new item to the database.
    inventoryModifier.addItem(newItem)

    return render_template('addItemSuccessful.html')

@bp.route('/json', methods=['POST'])
def addItemjson():

    # Store the data submitted from the form in a variable.
    newItem = request.get_json()

    # Instantiate classes for altering the inventory database.
    inventoryModifier = inventory_modifier.InventoryModifier(db.DatabaseConnector)
    
    # Add the new item to the database.
    inventoryModifier.addItem(newItem)

    return json.JSONEncoder().encode("Item successfully added to the database.")   

