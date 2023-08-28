from .classmodules import (
    complete_item_maker, 
    item_dictionary_maker, 
    days_til_expiration_adder, 
    days_til_expiration_calculator, 
    expired_formatter,
    item_getter,
    item_via_id_retriever,
    inventory_modifier
)

import json

from . import db

from flask import (
    Blueprint, render_template, request
    )

daysTilExpirationAdder = days_til_expiration_adder.DaysTilExpirationAdder(days_til_expiration_calculator.DaysTilExpirationCalculator, expired_formatter.ExpiredFormatter)
completeItemMaker = complete_item_maker.CompleteItemMaker(item_dictionary_maker.ItemDictionaryMaker, daysTilExpirationAdder)
itemViaIdRetriever = item_via_id_retriever.ItemViaIdRetriever(db.DatabaseConnector)
itemGetter = item_getter.ItemGetter(itemViaIdRetriever, completeItemMaker)
inventoryModifier = inventory_modifier.InventoryModifier(db.DatabaseConnector)

bp = Blueprint('blueprintEditItem', __name__, url_prefix='/editItem')

@bp.route('/<int:itemId>')
def editItemPage(itemId):
    """Form for editing an items quantity"""
    
    # Return the item to be displayed
    completeItemDict = itemGetter.getItem(itemId)

    return render_template('editItemForm.html', item=completeItemDict)

@bp.route('/editSuccess', methods=['POST'])
def itemEditSuccess():
    
    inventoryModifier.editItem(itemId=request.form.get('itemId'),
            itemName=request.form.get('itemName'),
            itemBrand=request.form.get('itemBrand'),
            quantity=request.form.get('quantity'),
            units=request.form.get('units'),
            expirationDate=request.form.get('expirationDate'),
            )
     
    return render_template('editItemSuccessful.html')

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