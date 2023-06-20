
class ItemEditor():
    def __init__(self, DatabaseConnector):
        self.DatabaseConnector = DatabaseConnector

    def editItem(self, itemName, itemBrand, quantity, units, expirationDate, itemId):
        """Edit the expiration date or the quantity of an already existing item"""
        
        with self.DatabaseConnector() as inventoryDb:
            
            inventoryDb.execute("""UPDATE inventory SET itemName = (?),
                                                itemBrand = (?),
                                                quantity = (?),
                                                units = (?),
                                                expirationDate= (?)
                                                WHERE id = (?)
                        """,(itemName, itemBrand, quantity, units, expirationDate, itemId,))
        
            inventoryDb.commit()
       
        return
