from .helpers import inventoryDisplay

from flask import (
    Blueprint, flash, g, redirect, render_template, request, url_for
)

bp = Blueprint('blueprintInventory', __name__)

@bp.route('/', endpoint="index", methods=['GET'])
def inventoryPage():
    
    # Return the users inventory
    inventoryList = inventoryDisplay()
    
    return render_template('inventoryPage.html', inventoryList = inventoryList)