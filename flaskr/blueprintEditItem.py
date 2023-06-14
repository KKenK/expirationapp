from .helpers import itemDisplay, editItem

from flask import (
    Blueprint, render_template, request
    )

bp = Blueprint('blueprintEditItem', __name__, url_prefix='/editItem')

@bp.route("/<int:itemId>")
def editItemPage(itemId):
    """Form for editing an items quantity"""
    
    # Return the item to be displayed
    item = itemDisplay(itemId)

    return render_template("editItemForm.html", item=item)

@bp.route("/editSuccess", methods=["POST"])
def itemEditSuccess():
    
    editItem(itemId=request.form.get("itemId"),
            expirationDate=request.form.get("expirationDate"),
            quantity=request.form.get("quantity"))
     
    return render_template("editItemSuccessful.html")