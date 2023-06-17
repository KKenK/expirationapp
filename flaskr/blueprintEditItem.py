from . import helpers

from flask import (
    Blueprint, render_template, request
    )

bp = Blueprint('blueprintEditItem', __name__, url_prefix='/editItem')

@bp.route('/<int:itemId>')
def editItemPage(itemId):
    """Form for editing an items quantity"""
    
    # Return the item to be displayed
    completeItemDict = helpers.item.getItem(itemId)

    return render_template('editItemForm.html', item=completeItemDict)

@bp.route('/editSuccess', methods=['POST'])
def itemEditSuccess():
    
    helpers.itemEditor.editItem(itemId=request.form.get('itemId'),
            itemName=request.form.get('itemName'),
            itemBrand=request.form.get('itemBrand'),
            quantity=request.form.get('quantity'),
            units=request.form.get('units'),
            expirationDate=request.form.get('expirationDate'),
            )
     
    return render_template('editItemSuccessful.html')