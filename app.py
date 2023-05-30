from flask import Flask, request, render_template
from markupsafe import escape
from flaskr.helpers import inventoryDisplay, itemDisplay, addItem, editItem, removeItem, removeMultipleItems

# Configure application
app = Flask(__name__)


@app.route("/", methods=["GET"])
def inventoryPage():
    
    # Return the users inventory
    inventoryList = inventoryDisplay()
       
    return render_template("inventoryPage.html", inventoryList = inventoryList)

@app.route("/", methods=["POST"])
def itemRemovedInventoryPage():
        """Item has successfully been removed"""
        
        inventoryList = inventoryDisplay()
        
        # Remove the item selected from the database
        removeItem(request.form.get("itemId"))

        # Requery the database for the amended inventory
        inventoryList = inventoryDisplay()

        return render_template("inventoryPage.html", inventoryList = inventoryList)
 
@app.route("/addItem", methods=["GET"])
def addItemPage():

    return render_template("addItemForm.html")

@app.route("/success", methods=['POST'])
def successPage():
    
    # Store the data submitted from the form in a variable.
    newItem = {
        "itemName":request.form.get("itemName"),
        "itemBrand":request.form.get("itemBrand"),
        "quantity":request.form.get("quantity"),
        "units":request.form.get("units"),
        "expirationDate":request.form.get("expirationDate"),
        }

    # Add the new item to the database.
    addItem(newItem)

    return render_template("addItemSuccessful.html")
"""
@app.route("/removeItem", methods=["GET"])
def removeItemPage():
    
    # Return the users inventory.
    inventoryList = inventoryDisplay()
       
    return render_template("removeItemForm.html", inventoryList= inventoryList)
"""
@app.route("/removeSelected", methods=["POST"])
def removeSelecteItemsPage():
    
    selectedItemIdList = [itemId for itemId in request.form.values()]
        
    selectedItemList = []    
    
    for item in selectedItemIdList:
        selectedItemList.append(itemDisplay(item))

    return render_template("removeSelectedConfirmation.html", selectedItemsList=selectedItemList)

@app.route("/selectedItemsRemovedSuccessfully", methods=["POST"])
def selectedItemsRemovedSuccessPage():
    """Remove selected items from the database and display the success page"""
    selectedItemIds = (itemId for itemId in request.form.values())

    print(selectedItemIds)

    removeMultipleItems(selectedItemIds)

    return render_template("removeItemSuccessful.html")


@app.route("/removeSingleItem/<int:itemId>")
def removeSingleItemPage(itemId):
    # Remove item via its delete link
    item = itemDisplay(itemId)

    return render_template("removeSingleItem.html", item=item)

@app.route("/itemRemovedSuccessfully", methods=["POST"])
def itemRemovalSuccessPage():
    """Remove item and display removal success page"""
    
    # Remove the item selected from the database
    removeItem(request.form.get("itemId"))
    
    return render_template("removeItemSuccessful.html")

@app.route("/editItem/<int:itemId>")
def editItemPage(itemId):
    """Form for editing an items quantity"""
    
    # Return the item to be displayed
    item = itemDisplay(itemId)

    return render_template("editItemForm.html", item=item)

@app.route("/editSuccess", methods=["POST"])
def itemEditSuccess():
    
    editItem(itemId=request.form.get("itemId"),
            expirationDate=request.form.get("expirationDate"),
            quantity=request.form.get("quantity"))
     
    return render_template("editItemSuccessful.html")
