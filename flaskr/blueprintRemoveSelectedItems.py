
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

def initialise_itemGetter():

    daysTilExpirationAdder = days_til_expiration_adder.DaysTilExpirationAdder(days_til_expiration_calculator.DaysTilExpirationCalculator, expired_formatter.ExpiredFormatter)
    completeItemMaker = complete_item_maker.CompleteItemMaker(item_dictionary_maker.ItemDictionaryMaker, daysTilExpirationAdder)
    itemViaIdRetriever = item_via_id_retriever.ItemViaIdRetriever(db.DatabaseConnector)
    itemGetter = item_getter.ItemGetter(itemViaIdRetriever, completeItemMaker)

    return itemGetter

# Create the removeItems blueprint
bp = Blueprint('blueprintRemoveSelectedItems', __name__, url_prefix='/removeSelected')

@bp.route("/json", methods=["DELETE"])
def removeSelectedItemsJSON():
    print(removeSelectedItemsJSON)
    selectedItemIdList = [(itemId,) for itemId in request.get_json()]

    print(selectedItemIdList)

    inventoryModifier  = inventory_modifier.InventoryModifier(db.DatabaseConnector)
    
    inventoryModifier.removeMultipleItems(selectedItemIdList)

    return json.JSONEncoder().encode("Item/items successfully removed from inventory")

@bp.route("/singleJson", methods=["DELETE"])

def removeSingleItemJSON():
    
    selectedItemId = request.get_json()

    print(selectedItemId)

    inventoryModifier  = inventory_modifier.InventoryModifier(db.DatabaseConnector)
    
    # Remove the item selected from the database
    inventoryModifier.removeItem(selectedItemId)

    return json.JSONEncoder().encode("Item %s successfully removed from inventory" % selectedItemId)