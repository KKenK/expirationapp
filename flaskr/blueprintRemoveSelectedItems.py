
from . import helpers

from flask import (
    Blueprint, render_template, request
    )

# Create the removeItems blueprint
bp = Blueprint('blueprintRemoveSelectedItems', __name__, url_prefix='/removeSelected')

@bp.route("/", methods=["POST"])
def removeSelecteItemsPage():
    
    selectedItemIdList = [itemId for itemId in request.form.values()]
        
    selectedItemsList = helpers.multipleItems.getMultipleItems(selectedItemIdList)
    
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

    selectedItemIds = [itemId for itemId in request.form.values()]

    helpers.itemRemover.removeMultipleItems(selectedItemIds)

    return render_template("removeItemSuccessful.html")

@bp.route("/<int:itemId>")
def removeSingleItemPage(itemId):
    # Remove item via its delete link
    
    completeItemDict = helpers.item.getItem(itemId)
    
    return render_template("removeSingleItem.html", item=completeItemDict)

@bp.route("/itemRemovedSuccessfully", methods=["POST"])
def itemRemovalSuccessPage():
    """Remove item and display removal success page"""
    
    # Remove the item selected from the database
    helpers.itemRemover.removeItem(request.form.get("itemId"))
    
    return render_template("removeItemSuccessful.html")
"""
@bp.route("/<int:itemId>")
def removeSingleItemPage(itemId):
    # Remove item via its delete link
    item = itemDisplay(itemId)

    return render_template("removeSingleItem.html", item=item)
"""
