class ItemViaIdRetriever():
    """Class that uses a database a database connector object to return a single item row"""
    def __init__(self, databaseConnector):
        self.databaseConnector = databaseConnector
            
    def lookupItemViaID(self, itemId):
        """Takes in an item Id as an argument and queries the inventory database, returning an item with the
            matching Id
            lookupItemById(<int>)
        """
        inventoryDb = self.databaseConnector.get_db()

        itemRowObject = inventoryDb.execute("SELECT * FROM inventory WHERE id =(?)", (itemId,)).fetchone()

        inventoryDb = self.databaseConnector.close_db()
        
        return itemRowObject

    def lookupMultipleItemsViaID(self, itemIdList, PlaceholderMaker):
        """Takes in a tuple of item Ids as an argument and queries the inventory database, returning row with matching ids
            matching Id
            lookupItemById(<IdTuple>)
        """
        # Create placeholders that can be used to query inventory.db for multiple ids
        placeholders = PlaceholderMaker.makePlaceholder(itemIdList)

        inventoryDb = self.databaseConnector.get_db()

        itemRowObjectTuple = inventoryDb.execute("SELECT * FROM inventory WHERE id IN (" + placeholders + ") ORDER BY expirationDate", itemIdList).fetchall()

        inventoryDb = self.databaseConnector.close_db()
        
        return itemRowObjectTuple   