from .classmodules import inventory_modifier


from .classmodules import (
    complete_item_maker, 
    item_dictionary_maker, 
    days_til_expiration_adder, 
    days_til_expiration_calculator, 
    expired_formatter,
    item_getter,
    item_via_id_retriever,
    inventory_modifier,
    placeholder_maker
)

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

    return json.JSONEncoder().encode("Request successfully received.")   

    #Todo make new route to request the last item added to the database.
    daysTilExpirationAdder = days_til_expiration_adder.DaysTilExpirationAdder(days_til_expiration_calculator.DaysTilExpirationCalculator, expired_formatter.ExpiredFormatter)
    completeItemMaker = complete_item_maker.CompleteItemMaker(item_dictionary_maker.ItemDictionaryMaker, daysTilExpirationAdder)
    itemViaIdRetriever = item_via_id_retriever.ItemViaIdRetriever(db.DatabaseConnector)
    
        # Get the last item added from the database
    lastItem = itemViaIdRetriever.lookupLastItemAdded()