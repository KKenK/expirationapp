
class ItemGetter():
    def __init__(self, itemViaIdRetriever, completeItemMaker):
        self.itemViaIdRetriever = itemViaIdRetriever
        self.completeItemMaker = completeItemMaker
    
    def getItem(self, itemId):
        
        itemRow = self.itemViaIdRetriever.lookupItemViaID(itemId)
   
        completeItemDict = self.completeItemMaker.completeItem(itemRow)

        return completeItemDict

    def getMultipleItems(self, itemIdList, PlaceholderMaker):

        selectedRowObjectsTuple = self.itemViaIdRetriever.lookupMultipleItemsViaID(itemIdList, PlaceholderMaker)
        
        return [self.completeItemMaker.completeItem(itemRow) for itemRow in selectedRowObjectsTuple]
