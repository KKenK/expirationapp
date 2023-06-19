
class ItemGetter():
    def __init__(self, itemViaIdRetriever, completeItemMaker):
        self.itemViaIdRetriever = itemViaIdRetriever
        self.completeItemMaker = completeItemMaker
    
    def getItem(self, itemId):
        
        itemRow = self.itemViaIdRetriever.lookupItemViaID(itemId)
   
        completeItemDict = completeItemMaker.completeItem(itemRow)

        return completeItemDict

    def getMultipleItems(self, itemIdList):

        selectedRowObjectsTuple = self.itemViaIdRetriever.lookupMultipleItemsViaID(itemIdList)
        
        #print(selectedRowObjectsTuple[0]['itemName'])

        return [completeItemMaker.completeItem(itemRow) for itemRow in selectedRowObjectsTuple]
