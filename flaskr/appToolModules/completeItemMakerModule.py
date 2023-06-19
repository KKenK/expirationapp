   
class CompleteItemMaker():
    """Class that takes in a Row object and returns the row data as an item dictionary which contains the days until expiration."""
    def __init__(self, itemDictionaryMaker, daysTilExpirationAdder):
        self.itemDictionaryMaker = itemDictionaryMaker
        self.daysTilExpirationAdder = daysTilExpirationAdder

    def completeItem(self, itemRow):
        """Create a dictionary so item data can be transformed and used in templates"""

        itemDict = self.itemDictionaryMaker.makeItemDict(itemRow)

        completeItemDict = self.daysTilExpirationAdder.addDaysTilExpirationDate(itemDict)

        return completeItemDict
