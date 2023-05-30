import sqlite3
from datetime import date, datetime
#  Configure database
db = sqlite3.connect("instance\inventory.db", check_same_thread=False)
db.row_factory = sqlite3.Row
cur = db.cursor()


def inventoryDisplay():
    """Create a list of the inventory data to be displayed"""
    
    inventoryList = lookupInventory()
    
    inventoryDisplay = []

    # Read the sqlite3.Row object into a list of nested dictionaries
    for item in inventoryList:

        itemDict = createItemDict(item)
  
        itemDict["daysTilExpiration"] = calculateDaysUntilExpiration(item["expirationDate"])

        inventoryDisplay.append(itemDict)
 
    return inventoryDisplay

def itemDisplay(itemId):
    """Create a dictionary for the item to be display"""
    
    itemRow = lookupItemByID(itemId)

    itemDict = createItemDict(itemRow)

    itemDict["daysTilExpiration"] = calculateDaysUntilExpiration(itemDict["expirationDate"])

    return itemDict


def createItemDict(itemObject):
    """Read a row object into a dictionary"""
    
    itemDict= {"id": itemObject["id"],
                "itemName": itemObject["itemName"],
                "itemBrand": itemObject["itemBrand"] ,
                "quantity": itemObject["quantity"],
                "units": itemObject["units"],
                "expirationDate": itemObject["expirationDate"],
                } 
    
    return itemDict

def lookupInventory():
    """Query the inventory database and return a tuple of Row objects"""
    
    inventoryRowObjectsTuple = cur.execute("SELECT * FROM inventory ORDER BY expirationDate").fetchall() 

    return inventoryRowObjectsTuple

def lookupItemByID(itemId):
    """Takes in an item Id as an argument and queries the inventory database, returning an item with the
        matching Id
        lookupItemById(<int>)
    """
    itemRow = cur.execute("SELECT * FROM inventory WHERE id =(?)", (itemId,)).fetchone()

    return itemRow

def addItem(newItemDict):
    """Takes in a dictionary of values for the new item e.g:
        addItem(dictionary)
    """
    cur.execute("""
    INSERT INTO inventory(itemName, itemBrand, quantity, units, expirationDate) VALUES(?,?,?,?,?)
    """, (newItemDict["itemName"], newItemDict["itemBrand"], newItemDict["quantity"], newItemDict["units"], newItemDict["expirationDate"]))
    db.commit()

    return

def editItem(quantity, expirationDate, itemId):
    """Edit the expiration date or the quantity of an already existing item"""
    cur.execute("""UPDATE inventory SET quantity = (?),
                                        expirationDate= (?)
                                        WHERE id = (?)
                """,(quantity, expirationDate, itemId,))
    db.commit()

    return

def removeItem(itemId):
    """Removes the item with the corresponding argument id from inventory.db"""
    
    cur.execute("DELETE FROM inventory WHERE id =(?)", (itemId,))
    
    db.commit()

    return

def removeMultipleItems(itemIdTuple):
    """Removes multiple items with the corresponding argument id from inventory.db"""
    
    for itemId in itemIdTuple:
        removeItem(itemId)
    
    return
   
def calculateDaysUntilExpiration(expirationDate):
    """Calculates the number of days remaining for an item in the inventory:
        daysRemainingTilExpiration(<int>)
    """
    expirationDate = expirationDate.split("-", 2)

    year = int(expirationDate[0])
    month = int(expirationDate[1])
    day = int(expirationDate[2])

    expirationDate = date(year, month, day)

    currentDate = date.today()
   
    
    daysTilExpiration = expirationDate - currentDate

    return daysTilExpiration.days

