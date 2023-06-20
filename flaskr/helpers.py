import sqlite3
from datetime import date
from . import db
from flask import g 
"""
#  Configure database
db = sqlite3.connect("instance\inventory.db", check_same_thread=False)
db.row_factory = sqlite3.Row
cur = db.cursor()
"""
class Inventory():
    def __init__(self, inventoryRetriever, completeItemMaker):
        self.inventoryRetriever = inventoryRetriever
        self.completeItemMaker = completeItemMaker

    def getInventory(self):
        """Create a list of the inventory data to be displayed"""
        
        inventoryList = self.inventoryRetriever.returnInventory()
        
        formattedInventoryList = []

        # Read the sqlite3.Row object into a list of nested dictionaries
        for itemRow in inventoryList:

            completeItemDict = self.completeItemMaker.completeItem(itemRow)

            formattedInventoryList.append(completeItemDict)
    
        return formattedInventoryList

class Item():
    def __init__(self, itemViaIdRetriever, completeItemMaker):
        self.itemViaIdRetriever = itemViaIdRetriever
        self.completeItemMaker = completeItemMaker
    
    def getItem(self, itemId):
        
        itemRow = self.itemViaIdRetriever.lookupItemViaID(itemId)
   
        completeItemDict = completeItemMaker.completeItem(itemRow)

        return completeItemDict

# Is this class unnecessary? Have an extra function in Item or Inventory class?
class MultipleItems(Item):
    def __init__(self, itemViaIdRetriever, completeItemMaker):
        super().__init__(itemViaIdRetriever, completeItemMaker)
    
    def getMultipleItems(self, itemIdList):

        selectedRowObjectsTuple = self.itemViaIdRetriever.lookupMultipleItemsViaID(itemIdList)
        
        #print(selectedRowObjectsTuple[0]['itemName'])

        return [completeItemMaker.completeItem(itemRow) for itemRow in selectedRowObjectsTuple]
"""
        for itemRow in selectedRowObjectsTuple:

            completeSelectedItemsList.append(completeItemMaker.completeItem(itemRow))
""" 
        #return completeSelectedItemsList
   
class CompleteItemMaker():
    """Class that takes in a Row object and returns the row data as an item dictionary which contains the days until expiration."""
    def __init__(self, itemDictionaryMaker, daysTilExpirationAdder):
        self.itemDictionaryMaker = itemDictionaryMaker
        self.daysTilExpirationAdder = daysTilExpirationAdder

    def completeItem(self, itemRow):
        """Create a dictionary so item data can be transformed and used in templates"""

        itemDict = self.itemDictionaryMaker.makeItemDict(itemRow)

        completeItemDict = self.daysTilExpirationAdder.addDaysTilExpirationDate(itemDict)

        return completeItemDict

class ItemDictionaryMaker():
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

class ItemViaIdRetriever():
    """Class that uses a database a database connector object to return a single item row"""
    def __init__(self, databaseConnector, placeholderMaker):
        self.databaseConnector = databaseConnector
        self.placeholderMaker = placeholderMaker
    
    def lookupItemViaID(self, itemId):
        """Takes in an item Id as an argument and queries the inventory database, returning an item with the
            matching Id
            lookupItemById(<int>)
        """
        inventoryDb = self.databaseConnector.get_db()

        itemRowObject = inventoryDb.execute("SELECT * FROM inventory WHERE id =(?)", (itemId,)).fetchone()

        inventoryDb = self.databaseConnector.close_db()
        
        return itemRowObject

    def lookupMultipleItemsViaID(self, itemIdList):
        """Takes in a tuple of item Ids as an argument and queries the inventory database, returning row with matching ids
            matching Id
            lookupItemById(<IdTuple>)
        """
        # Create placeholders that can be used to query inventory.db for multiple ids
        placeholders = self.placeholderMaker.makePlaceholder(itemIdList)

        inventoryDb = self.databaseConnector.get_db()

        itemRowObjectTuple = inventoryDb.execute("SELECT * FROM inventory WHERE id IN (" + placeholders + ")", itemIdList).fetchall()

        inventoryDb = self.databaseConnector.close_db()
        
        return itemRowObjectTuple       

class DaysTilExpirationAdder():
    """Class that adds the number of days until expiry to an items dictionary using a calculator"""
    def __init__(self, daysTilExpirationCalculator, expiredChecker):     
        self.daysTilExpirationCalculator = daysTilExpirationCalculator
        self.expiredChecker = expiredChecker
    
    def addDaysTilExpirationDate(self, itemDict):
        """Add the days until expiry and check whether the item is expired"""
        itemDict['daysTilExpiration'] = self.daysTilExpirationCalculator.calculateDaysUntilExpiration(itemDict['expirationDate'])

        # Should this be here or in the CompleteItemDictMaker?
        itemDict['daysTilExpiration'] = self.expiredChecker.checkIfExpired(itemDict['daysTilExpiration'])

        # Should this be its owner Formatter class?
        if itemDict['daysTilExpiration'] != 'Expired':
            
            itemDict['daysTilExpiration'] = str(itemDict['daysTilExpiration']) + ' days'
        
        return itemDict
    
class DaysTilExpirationCalculator():
    """Class that calculates the number of days until an item expires using its expiration date"""

    def calculateDaysUntilExpiration(self,expirationDate):
        """Calculates the number of days remaining for an item in the inventory:
            daysRemainingTilExpiration(<datetime.date object>)
            Requires the date class from the standard library datetime module.
        """
        """expirationDate = expirationDate.split('-', 2)

        year = int(expirationDate[0])
        month = int(expirationDate[1])
        day = int(expirationDate[2])

        expirationDate = date(year, month, day)
        """
        currentDate = date.today()
            
        daysTilExpiration = expirationDate - currentDate
       
        return daysTilExpiration.days

class ExpiredFormatter():
    def formatExpired(self, daysTilExpiration):
        
        if daysTilExpiration < 0:
            
            return 'Expired'
        
        else:

            return daysTilExpiration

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

class ItemRemover():
    """Class that has two functions for removing either an item or items from a database"""
    def __init__(self, databaseConnector, placeholderMaker):
        self.databaseConnector = databaseConnector
        self.placeholderMaker = placeholderMaker
    
    def removeItem(self, itemId):
        """Removes the item with the corresponding argument id from inventory.db"""

        inventoryDb = self.databaseConnector.get_db()
        
        # Delete the row with the matching item Id from the inventory database.
        inventoryDb.execute("DELETE FROM inventory WHERE id =(?)", (itemId,))
        
        inventoryDb.commit()

        inventoryDb = self.databaseConnector.close_db()

        return

    def removeMultipleItems(self, itemIdTuple):
        """Removes multiple items with the corresponding argument id from inventory.db"""
        
        inventoryDb = self.databaseConnector.get_db()
        
        # Create a placeholder stirng with the number of ? equal to that of the number of items in the itemIdTuple.
        placeholders = placeholderMaker.makePlaceholder(itemIdTuple)

        # Remove items from the inventory table using the placeholders string within the query and inserting in the itemIdTuple.
        inventoryDb.executemany("DELETE FROM inventory WHERE id IN (" + placeholders + ")", itemIdTuple )

        inventoryDb.commit()
        
        inventoryDb = self.databaseConnector.close_db()

        return
# Delete
class PlaceholderMaker():
    """Class that makes variable length placeholder strings for sql queries"""
    def makePlaceholder(self, sequence):

        placeholders = ""

        for x in sequence:
            
            # Check if first item or not
            if not placeholders:
                placeholders = placeholders + "?"

            else:
                placeholders = placeholders + ", ?"
                
        return placeholders   


"""
class Spam(ItemEditor, ItemAdder):
    def __init__(self):
        ItemEditor.__init__():
        ItemAdder.__init__():
"""

# Create an instance of the databaseConnector class to access the inventory database.
databaseConnector = db.DatabaseConnector()

# Create an instance of the inventoryRetriever to query the databaseConnector for the user's inventory
inventoryRetriever = InventoryRetriever(databaseConnector)

# Create an instance of the PlaceholderMaker class to use within the itemRemover
placeholderMaker = PlaceholderMaker()

# Create an instance of the ItemViaIdRetriever which takes in the above DatabaseConnector instance.
itemViaIdRetriever = ItemViaIdRetriever(databaseConnector, placeholderMaker)

# Creaet an instance of the itemDictionaryMaker to transform item row objects into dictionaries.
itemDictionaryMaker = ItemDictionaryMaker()

# Create and instance of the DaysTilExpirationCalculator class
daysTilExpirationCalculator = DaysTilExpirationCalculator()

# Create an instance of the ExpiredChecker class to check whether items have expired
expiredFormatter = ExpiredFormatter()

# Create an instance of the DaysTilExpirationAdder class
daysTilExpirationAdder = DaysTilExpirationAdder(daysTilExpirationCalculator, expiredFormatter)

# Create an instance of the ItemDictionaryMaker class
itemDictionaryMaker = ItemDictionaryMaker()

# Create an instance an CompleteItemMaker object that can take in single items and transform them for display.
completeItemMaker = CompleteItemMaker(itemDictionaryMaker, daysTilExpirationAdder)

# Create an instance the Item class that get and transform and complete items.
item = Item(itemViaIdRetriever, completeItemMaker)

# Create an instance of MultipleItems class for retrieving multiple selected items.
multipleItems = MultipleItems(itemViaIdRetriever, completeItemMaker)

# Create an instance of the inventory object to return the user's inventory as a list of item dictionaries
inventory = Inventory( inventoryRetriever, completeItemMaker)

# Create an instance of the itemAdder class
itemAdder = ItemAdder(databaseConnector)

# Create an instance of the itemEditor class
itemEditor = ItemEditor(databaseConnector)

# Create an instance of the itemRemover class
itemRemover = ItemRemover(databaseConnector, placeholderMaker)

