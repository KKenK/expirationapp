from flask import Flask, request, render_template
from markupsafe import escape
from flaskr.helpers import inventory, addItem

# Configure application
app = Flask(__name__)


@app.route("/", methods=["GET"])
def inventoryPage():

    # Query the database to return the user's inventory.
    inventoryList = inventory()
    
    return render_template("inventoryPage.html", inventoryList = inventoryList)
    
@app.route("/addItem", methods=["GET"])
def addItemPage():

    return render_template("addItemForm.html")

@app.route("/success", methods=['POST'])
def successPage():
    
    # Store the data submitted from the form in a variable.
    newItem = {
        "itemName":request.args.get("itemName"),
        "itemBrand":request.args.get("itemBrand"),
        "quantity":request.args.get("quantity"),
        "units":request.args.get("units"),
        "expirationDate":request.args.get("expirationDate"),
        }
    
    # Add the new item to the database.
    addItem(newItem)

    return render_template("successPage.html")

