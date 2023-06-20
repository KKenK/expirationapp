   
class CompleteItemMaker():
    """Class that takes in a Row object and returns the row data as an item dictionary which contains the days until expiration."""
    def __init__(self, ItemDictionaryMaker, daysTilExpirationAdder):
        self.ItemDictionaryMaker = ItemDictionaryMaker
        self.daysTilExpirationAdder = daysTilExpirationAdder

    def completeItem(self, itemRowObject):
        """Create a dictionary so item data can be transformed and used in templates"""

        itemDict = self.ItemDictionaryMaker.makeItemDict(itemRowObject)

        completeItemDict = self.daysTilExpirationAdder.addDaysTilExpirationDate(itemDict)

        return completeItemDict
