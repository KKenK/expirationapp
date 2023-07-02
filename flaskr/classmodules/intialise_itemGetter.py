from . import (
    item_getter, 
    item_via_id_retriever,
    complete_item_maker, 
    item_dictionary_maker, 
    days_til_expiration_adder, 
    days_til_expiration_calculator, 
    expired_formatter
)

from .. import db

def initialise_itemGetter():

    daysTilExpirationAdder = days_til_expiration_adder.DaysTilExpirationAdder(days_til_expiration_calculator.DaysTilExpirationCalculator, expired_formatter.ExpiredFormatter)
    completeItemMaker = complete_item_maker.CompleteItemMaker(item_dictionary_maker.ItemDictionaryMaker, daysTilExpirationAdder)
    itemViaIdRetriever = item_via_id_retriever.ItemViaIdRetriever(db.DatabaseConnector)
    itemGetter = item_getter.ItemGetter(itemViaIdRetriever, completeItemMaker)

    return itemGetter