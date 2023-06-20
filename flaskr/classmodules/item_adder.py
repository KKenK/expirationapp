
class ItemAdder():
    def __init__(self, DatabaseConnector):
        self.DatabaseConnector = DatabaseConnector

    def addItem(self, newItemDict):
        """Takes in a dictionary of values for the new item e.g:
            addItem(dictionary)
        """
        with self.DatabaseConnector() as inventoryDb:

            inventoryDb.execute("""
            INSERT INTO inventory(itemName, itemBrand, quantity, units, expirationDate) VALUES(?,?,?,?,?)
            """, (newItemDict["itemName"], newItemDict["itemBrand"], newItemDict["quantity"], newItemDict["units"], newItemDict["expirationDate"]))
            
            inventoryDb.commit()
            
        return
    