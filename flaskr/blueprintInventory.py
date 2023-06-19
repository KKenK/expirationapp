from flask import (
    Blueprint, render_template
)

bp = Blueprint('blueprintInventory', __name__)

@bp.route('/', endpoint="index", methods=['GET'])
def inventoryPage():
    
    # Create an instance of the InventoryGetter class
    inventoryGetter = InventoryGetter()
    # Return the users inventory
    inventoryList = inventoryGetter.getInventory()
    
    return render_template('inventoryPage.html', inventoryList = inventoryList)