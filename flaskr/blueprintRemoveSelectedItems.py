from .helpers import itemDisplay, removeItem ,removeMultipleItems

from flask import (
    Blueprint, render_template, request
    )

# Create the removeItems blueprint
bp = Blueprint('blueprintRemoveSelectedItems', __name__, url_prefix='/removeSelected')

@bp.route("/", methods=["POST"])
def removeSelecteItemsPage():
    
    selectedItemIdList = [itemId for itemId in request.form.values()]
        
    selectedItemList = []    
    
    for item in selectedItemIdList:
        selectedItemList.append(itemDisplay(item))

    return render_template("removeSelectedConfirmation.html", selectedItemsList=selectedItemList)

@bp.route("/success", methods=["POST"])
def selectedItemsRemovedSuccessPage():
    """Remove selected items from the database and display the success page"""
    selectedItemIds = (itemId for itemId in request.form.values())

    removeMultipleItems(selectedItemIds)

    return render_template("removeItemSuccessful.html")

@bp.route("/<int:itemId>")
def removeSingleItemPage(itemId):
    # Remove item via its delete link
    item = itemDisplay(itemId)

    return render_template("removeSingleItem.html", item=item)

@bp.route("/itemRemovedSuccessfully", methods=["POST"])
def itemRemovalSuccessPage():
    """Remove item and display removal success page"""
    
    # Remove the item selected from the database
    removeItem(request.form.get("itemId"))
    
    return render_template("removeItemSuccessful.html")
"""
@bp.route("/<int:itemId>")
def removeSingleItemPage(itemId):
    # Remove item via its delete link
    item = itemDisplay(itemId)

    return render_template("removeSingleItem.html", item=item)
"""
