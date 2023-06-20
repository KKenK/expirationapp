
class ItemRemover():
    """Class that has two functions for removing either an item or items from a database"""
    def __init__(self, databaseConnector):
        self.databaseConnector = databaseConnector

    def removeItem(self, itemId):
        """Removes the item with the corresponding argument id from inventory.db"""

        inventoryDb = self.databaseConnector.get_db()
        
        # Delete the row with the matching item Id from the inventory database.
        inventoryDb.execute("DELETE FROM inventory WHERE id = (?)", (itemId,))
        
        inventoryDb.commit()

        inventoryDb = self.databaseConnector.close_db()

        return

    def removeMultipleItems(self, itemIdTupleList):
        """Removes multiple items with the corresponding argument id from inventory.db"""
        print(itemIdTupleList)
        inventoryDb = self.databaseConnector.get_db()
        
        # Remove items from the inventory table using the placeholders string within the query and inserting in the itemIdTuple.
        inventoryDb.executemany("DELETE FROM inventory WHERE id = (?)", itemIdTupleList)

        inventoryDb.commit()
        
        inventoryDb = self.databaseConnector.close_db()

        return