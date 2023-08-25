class ItemViaIdRetriever():
    """Class that uses a database connector object to return a single item row"""
    def __init__(self, DatabaseConnector):
        self.DatabaseConnector = DatabaseConnector
            
    def lookupItemViaID(self, itemId):
        """Takes in an item Id as an argument and queries the inventory database, returning an item with the
            matching Id
            lookupItemById(<int>)
        """
        with self.DatabaseConnector() as inventoryDb:

            itemRowObject = inventoryDb.execute("SELECT * FROM inventory WHERE id =(?)", (itemId,)).fetchone()
            
            return itemRowObject

    def lookupMultipleItemsViaID(self, itemIdList, PlaceholderMaker):
        """Takes in a tuple of item Ids as an argument and queries the inventory database, returning row with matching ids
            matching Id
            lookupItemById(<IdTuple>)
        """
        # Create placeholders that can be used to query inventory.db for multiple ids
        placeholders = PlaceholderMaker.makePlaceholder(itemIdList)

        with self.DatabaseConnector() as inventoryDb:
            
            itemRowObjectTuple = inventoryDb.execute("SELECT * FROM inventory WHERE id IN (" + placeholders + ") ORDER BY expirationDate", itemIdList).fetchall()
            
            return itemRowObjectTuple
        
    def lookupLastItemAdded(self):
        """Queries the database for the item with the largest id and returns that row."""
        with self.DatabaseConnector() as inventoryDb:

            lastItemAdded = inventoryDb.execute("SELECT * FROM inventoryTable Order BY id DESC LIMIT 1").fetchone()

            return lastItemAdded
