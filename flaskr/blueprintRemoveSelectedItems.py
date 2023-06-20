
from .classmodules import (
    complete_item_maker, 
    item_dictionary_maker, 
    days_til_expiration_adder, 
    days_til_expiration_calculator, 
    expired_formatter,
    item_getter,
    item_via_id_retriever,
    item_remover,
    placeholder_maker
)

from . import db

from flask import (
    Blueprint, render_template, request
    )

databaseConnector = db.DatabaseConnector()
daysTilExpirationAdder = days_til_expiration_adder.DaysTilExpirationAdder(days_til_expiration_calculator.DaysTilExpirationCalculator, expired_formatter.ExpiredFormatter)
completeItemMaker = complete_item_maker.CompleteItemMaker(item_dictionary_maker.ItemDictionaryMaker, daysTilExpirationAdder)
itemViaIdRetriever = item_via_id_retriever.ItemViaIdRetriever(databaseConnector)
itemGetter = item_getter.ItemGetter(itemViaIdRetriever, completeItemMaker)
itemRemover  = item_remover.ItemRemover(databaseConnector)


# Create the removeItems blueprint
bp = Blueprint('blueprintRemoveSelectedItems', __name__, url_prefix='/removeSelected')

@bp.route("/", methods=["POST"])
def removeSelecteItemsPage():
    
    selectedItemIdList = [itemId for itemId in request.form.values()]
        
    selectedItemsList = itemGetter.getMultipleItems(selectedItemIdList, placeholder_maker.PlaceholderMaker)
    
    """ Second attempt, succeeded, returning the entire inventory and performing a membership test
    selectedItemList = []   
    
    inventoryList = helpers.inventory.getInventory()

    for itemDict in inventoryList:
        
        if str(itemDict['id']) in selectedItemIdList:

            selectedItemList.append(itemDict) 
        
        else:        
        
            pass
    """

    #First attempt, failed. getItem closed database after first item.
    """for itemId in selectedItemIdList:
        
        completeItemDict = helpers.item.getItem(itemId)

        print(completeItemDict)       

        selectedItemList.append(completeItemDict)"""

    return render_template("removeSelectedConfirmation.html", selectedItemsList=selectedItemsList)

@bp.route("/success", methods=["POST"])
def selectedItemsRemovedSuccessPage():
    """Remove selected items from the database and display the success page"""

    selectedItemIds = [(itemId,) for itemId in request.form.values()]

    itemRemover.removeMultipleItems(selectedItemIds)

    return render_template("removeItemSuccessful.html")

@bp.route("/<int:itemId>")
def removeSingleItemPage(itemId):
    # Remove item via its delete link
    
    completeItemDict = itemGetter.getItem(itemId)
    
    return render_template("removeSingleItem.html", item=completeItemDict)

@bp.route("/itemRemovedSuccessfully", methods=["POST"])
def itemRemovalSuccessPage():
    """Remove item and display removal success page"""
    
    # Remove the item selected from the database
    itemRemover.removeItem(request.form.get("itemId"))
    
    return render_template("removeItemSuccessful.html")
"""
@bp.route("/<int:itemId>")
def removeSingleItemPage(itemId):
    # Remove item via its delete link
    item = itemDisplay(itemId)

    return render_template("removeSingleItem.html", item=item)
"""
