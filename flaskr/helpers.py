import sqlite3

#  Configure database
db = sqlite3.connect("instance\inventory.db", check_same_thread=False)
db.row_factory = sqlite3.Row
cur = db.cursor()


def inventory():
    """Return a list of items in the users inventory"""
    inventoryList = cur.execute("SELECT * FROM inventory ORDER BY expirationDate")

    return inventoryList

def addItem(newItemDict):
    """Takes in a dictionary of values for the new item e.g:
        addItem(dictionary)
    """
    cur.execute("""
    INSERT INTO inventory(itemName, itemBrand, quantity, units, expirationDate) VALUES(?,?,?,?,?)
    """, (newItemDict["itemName"], newItemDict["itemBrand"], newItemDict["quantity"], newItemDict["units"], newItemDict["expirationDate"]))
    db.commit()
