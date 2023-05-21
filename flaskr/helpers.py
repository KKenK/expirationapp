import sqlite3
from datetime import date, datetime
#  Configure database
db = sqlite3.connect("instance\inventory.db", check_same_thread=False)
db.row_factory = sqlite3.Row
cur = db.cursor()


def inventory():
    """Return a list of items in the users inventory"""
    inventoryList = cur.execute("SELECT * FROM inventory ORDER BY expirationDate").fetchall()

    return inventoryList

def addItem(newItemDict):
    """Takes in a dictionary of values for the new item e.g:
        addItem(dictionary)
    """
    cur.execute("""
    INSERT INTO inventory(itemName, itemBrand, quantity, units, expirationDate) VALUES(?,?,?,?,?)
    """, (newItemDict["itemName"], newItemDict["itemBrand"], newItemDict["quantity"], newItemDict["units"], newItemDict["expirationDate"]))
    db.commit()

def removeItem(itemId):
    """Removes the item with the corresponding argument id from inventory.db"""
    cur.execute("DELETE FROM inventory WHERE id =(?)", itemId)
    db.commit()

def daysTilExpiration(itemId):
    """Calculates the number of days remaining for an item in the inventory:
        daysRemainingTilExpiration(<int>)
    """
    expirationDate= cur.execute("SELECT expirationDate FROM inventory WHERE id = ?", str(itemId)).fetchone()[0]

    expirationDate = expirationDate.split("-", 2)

    year = int(expirationDate[0])
    month = int(expirationDate[1])
    day = int(expirationDate[2])

    expirationDate = date(year, month, day)

    currentDate = date.today()
   
    
    daysTilExpiration = expirationDate - currentDate

    return daysTilExpiration.days

def addDaysTilExpiration(inventoryList):
    """Read the sqlite3.Row object into a dictionary,
    addDaysTilExpiration(<sqlite3.Row object>)"""
    
    newInventoryList = []

    # Read the sqlite3.Row object into a list of nested dictionaries
    for item in range(0,len(inventoryList)):
        newInventoryList.append({"id": inventoryList[item]["id"],
                        "itemName": inventoryList[item]["itemName"],
                        "itemBrand": inventoryList[item]["itemBrand"] ,
                        "quantity": inventoryList[item]["quantity"],
                        "units": inventoryList[item]["units"],
                        "expirationDate": inventoryList[item]["expirationDate"]}) 
    
    # Loop through each item adding remaining until expiration
    for item in newInventoryList:
        item["daysTilExpiration"] = daysTilExpiration(item["id"])
    
    return newInventoryList


