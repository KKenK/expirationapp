
class ItemAdder():
    def __init__(self, databaseConnector):
        self.databaseConnector = databaseConnector

    def addItem(self, newItemDict):
        """Takes in a dictionary of values for the new item e.g:
            addItem(dictionary)
        """
        inventoryDb = self.databaseConnector.get_db()

        inventoryDb.execute("""
        INSERT INTO inventory(itemName, itemBrand, quantity, units, expirationDate) VALUES(?,?,?,?,?)
        """, (newItemDict["itemName"], newItemDict["itemBrand"], newItemDict["quantity"], newItemDict["units"], newItemDict["expirationDate"]))
        
        inventoryDb.commit()

        inventoryDb = self.databaseConnector.close_db()
        
        return
    