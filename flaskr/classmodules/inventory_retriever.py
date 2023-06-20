
class InventoryRetriever():
    """Class that queries the database. Takes in an object with a get_db() and close_db() method"""
    def __init__(self, DatabaseConnector):
        self.DatabaseConnector = DatabaseConnector
    
    def returnInventory(self):
        """Query the inventory database and return a tuple of Row objects"""
        
        with self.DatabaseConnector() as inventoryDb:

            inventoryRowObjectsTuple = inventoryDb.execute("SELECT * FROM inventory ORDER BY expirationDate").fetchall() 

            return inventoryRowObjectsTuple
