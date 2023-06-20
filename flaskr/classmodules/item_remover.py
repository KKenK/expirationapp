
class ItemRemover():
    """Class that has two functions for removing either an item or items from a database"""
    def __init__(self, DatabaseConnector):
        self.DatabaseConnector = DatabaseConnector

    def removeItem(self, itemId):
        """Removes the item with the corresponding argument id from inventory.db"""

        with self.DatabaseConnector() as inventoryDb:
        
            # Delete the row with the matching item Id from the inventory database.
            inventoryDb.execute("DELETE FROM inventory WHERE id = (?)", (itemId,))
            
            inventoryDb.commit()

        return

    def removeMultipleItems(self, itemIdTupleList):
        """Removes multiple items with the corresponding argument id from inventory.db"""

        with self.DatabaseConnector() as inventoryDb:
            
            # Remove items from the inventory table using the placeholders string within the query and inserting in the itemIdTuple.
            inventoryDb.executemany("DELETE FROM inventory WHERE id = (?)", itemIdTupleList)

            inventoryDb.commit()

        return