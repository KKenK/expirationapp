
class ItemDictionaryMaker():
    """Class that reads a Row object into a dictionary"""
    @staticmethod
    def makeItemDict(itemRowObject):
        """Read a row object into a dictionary"""
        
        itemDict= {'id': itemRowObject['id'],
                    'itemName': itemRowObject['itemName'],
                    'itemBrand': itemRowObject['itemBrand'] ,
                    'quantity': itemRowObject['quantity'],
                    'units': itemRowObject['units'],
                    'expirationDate': itemRowObject['expirationDate'],
                    } 
        
        return itemDict

