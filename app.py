from flask import Flask, request, render_template
from markupsafe import escape
from flaskr.helpers import inventory, addItem

# Configure application
app = Flask(__name__)


@app.route("/", methods=["GET", "POST"])
def inventoryPage():
    
    # Query the database to return the user's inventory.
    inventoryList = inventory()
    
    if request.method=="POST":
        """Item has successfully been removed"""
        return render_template("inventoryPage.html", inventoryList = inventoryList)

    else:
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

    return render_template("successPage.html")

@app.route("/removeItem", methods=["GET"])
def removeItemPage():
    
    # Query the database to return the user's inventory.
    inventoryList = inventory()
    
    return render_template("removeItemPage.html", inventoryList= inventoryList)