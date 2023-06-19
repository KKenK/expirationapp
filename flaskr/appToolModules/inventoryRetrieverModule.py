
class InventoryRetriever():
    """Class that queries the database. Takes in an object with a get_db() and close_db() method"""
    def __init__(self, databaseConnector):
        self.databaseConnector = databaseConnector
    
    def returnInventory(self):
        """Query the inventory database and return a tuple of Row objects"""
        
        inventoryDb = self.databaseConnector.get_db()

        inventoryRowObjectsTuple = inventoryDb.execute("SELECT * FROM inventory ORDER BY expirationDate").fetchall() 

        inventoryDb = self.databaseConnector.close_db()

        return inventoryRowObjectsTuple
