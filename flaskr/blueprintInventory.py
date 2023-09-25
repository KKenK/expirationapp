from .classmodules import (
    inventory_getter, 
    inventory_retriever, 
    complete_item_maker, 
    item_dictionary_maker, 
    days_til_expiration_adder, 
    days_til_expiration_calculator, 
    expired_formatter,
    item_via_id_retriever
)

from flask import (
    Blueprint, render_template, session
)

from . import db
import json

def initialiseInventoryGetter():
    
    inventoryRetriever = inventory_retriever.InventoryRetriever(db.DatabaseConnector)
    daysTilExpirationAdder = days_til_expiration_adder.DaysTilExpirationAdder(days_til_expiration_calculator.DaysTilExpirationCalculator, expired_formatter.ExpiredFormatter)
    completeItemMaker = complete_item_maker.CompleteItemMaker(item_dictionary_maker.ItemDictionaryMaker, daysTilExpirationAdder)
    inventoryGetter = inventory_getter.InventoryGetter( inventoryRetriever, completeItemMaker)

    return inventoryGetter

bp = Blueprint('blueprintInventory', __name__)

@bp.route('/', endpoint="index", methods=['GET'])
def inventoryPage():
   
    return render_template('inventoryPage.html')

@bp.route('/inventoryJSON', methods=['GET'])
def jsonInventoryrequest():
 
    inventoryGetter = initialiseInventoryGetter()
    
    # Return the users inventory
    inventoryList = inventoryGetter.getInventory()   

    for item in inventoryList:
        item['expirationDate'] = str(item['expirationDate'])

    # Check if the page has been visited in this session.
    if 'hasVisited' not in session:

        session['hasVisited'] = False
    else:
        session['hasVisited'] = True

    jsonInventoryObject = json.JSONEncoder().encode({'hasVisited': session['hasVisited'], 'inventoryList': inventoryList})

    return jsonInventoryObject 

@bp.route('/lastItemJSON', methods=['GET'])
def lastItemRequest():
    print('Entering route')
    itemViaIdRetriever =  item_via_id_retriever.ItemViaIdRetriever(db.DatabaseConnector)
    daysTilExpirationAdder = days_til_expiration_adder.DaysTilExpirationAdder(days_til_expiration_calculator.DaysTilExpirationCalculator, expired_formatter.ExpiredFormatter)
    completeItemMaker = complete_item_maker.CompleteItemMaker(item_dictionary_maker.ItemDictionaryMaker, daysTilExpirationAdder)

    lastItem = itemViaIdRetriever.lookupLastItemAdded()

    lastItemDict = completeItemMaker.completeItem(lastItem)

    lastItemDict['expirationDate'] = str(lastItemDict['expirationDate'])

    return json.JSONEncoder().encode(lastItemDict)