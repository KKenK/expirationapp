import functools

from . import helpers

from flask import (
    Blueprint, flash, g, redirect, render_template, request, url_for
)

bp = Blueprint('inventory', __name__, url_prefix='/')

@bp.route("/", methods=["GET"])
def inventoryPage():
    
    # Return the users inventory
    inventoryList = helpers.inventoryDisplay()
    
    return render_template("inventoryPage.html", inventoryList = inventoryList)