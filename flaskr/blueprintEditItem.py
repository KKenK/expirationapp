from .classmodules import (
    complete_item_maker, 
    item_dictionary_maker, 
    days_til_expiration_adder, 
    days_til_expiration_calculator, 
    expired_formatter,
    item_getter,
    item_via_id_retriever,
    item_editor
)

from . import db

from flask import (
    Blueprint, render_template, request
    )

databaseConnector = db.DatabaseConnector()
daysTilExpirationAdder = days_til_expiration_adder.DaysTilExpirationAdder(days_til_expiration_calculator.DaysTilExpirationCalculator, expired_formatter.ExpiredFormatter)
completeItemMaker = complete_item_maker.CompleteItemMaker(item_dictionary_maker.ItemDictionaryMaker, daysTilExpirationAdder)
itemViaIdRetriever = item_via_id_retriever.ItemViaIdRetriever(databaseConnector)
itemGetter = item_getter.ItemGetter(itemViaIdRetriever, completeItemMaker)
itemEditor = item_editor.ItemEditor(databaseConnector)

bp = Blueprint('blueprintEditItem', __name__, url_prefix='/editItem')

@bp.route('/<int:itemId>')
def editItemPage(itemId):
    """Form for editing an items quantity"""
    
    # Return the item to be displayed
    completeItemDict = itemGetter.getItem(itemId)

    return render_template('editItemForm.html', item=completeItemDict)

@bp.route('/editSuccess', methods=['POST'])
def itemEditSuccess():
    
    itemEditor.editItem(itemId=request.form.get('itemId'),
            itemName=request.form.get('itemName'),
            itemBrand=request.form.get('itemBrand'),
            quantity=request.form.get('quantity'),
            units=request.form.get('units'),
            expirationDate=request.form.get('expirationDate'),
            )
     
    return render_template('editItemSuccessful.html')