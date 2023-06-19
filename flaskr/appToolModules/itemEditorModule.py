
class ItemEditor():
    def __init__(self, databaseConnector):
        self.databaseConnector = databaseConnector

    def editItem(self, itemName, itemBrand, quantity, units, expirationDate, itemId):
        """Edit the expiration date or the quantity of an already existing item"""
        
        inventoryDb = self.databaseConnector.get_db()
        
        inventoryDb.execute("""UPDATE inventory SET itemName = (?),
                                            itemBrand = (?),
                                            quantity = (?),
                                            units = (?),
                                            expirationDate= (?)
                                            WHERE id = (?)
                    """,(itemName, itemBrand, quantity, units, expirationDate, itemId,))
       
        inventoryDb.commit()

        inventoryDb = self.databaseConnector.close_db()
       
        return
