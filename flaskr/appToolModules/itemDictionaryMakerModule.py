
class ItemDictionaryMaker():
    """Class that reads a Row object into a dictionary"""
    def makeItemDict(self, itemObject):
        """Read a row object into a dictionary"""
        
        itemDict= {'id': itemObject['id'],
                    'itemName': itemObject['itemName'],
                    'itemBrand': itemObject['itemBrand'] ,
                    'quantity': itemObject['quantity'],
                    'units': itemObject['units'],
                    'expirationDate': itemObject['expirationDate'],
                    } 
        
        return itemDict

