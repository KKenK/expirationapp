from . import helpers

from flask import (
    Blueprint, render_template
)

bp = Blueprint('blueprintInventory', __name__)

@bp.route('/', endpoint="index", methods=['GET'])
def inventoryPage():
    
    # Return the users inventory
    inventoryList = helpers.inventory.getInventory()
    
    return render_template('inventoryPage.html', inventoryList = inventoryList)