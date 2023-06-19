
class InventoryGetter():
    """Class that retrieves the users inventory from a database, transforms it into a dict and manipulates it"""
    def __init__(self, inventoryRetriever, completeItemMaker):
        self.inventoryRetriever = inventoryRetriever
        self.completeItemMaker = completeItemMaker

    def getInventory(self):
        """Create a list of the inventory data to be displayed"""
        
        inventoryList = self.inventoryRetriever.returnInventory()
        
        formattedInventoryList = []

        # Read the sqlite3.Row object into a list of nested dictionaries
        for itemRow in inventoryList:

            completeItemDict = self.completeItemMaker.completeItem(itemRow)

            formattedInventoryList.append(completeItemDict)
    
        return formattedInventoryList