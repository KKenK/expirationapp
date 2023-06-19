
class DaysTilExpirationAdder():
    """Class that adds the number of days until expiry to an items dictionary using a calculator"""
    def __init__(self, daysTilExpirationCalculator, expiredFormatter):     
        self.daysTilExpirationCalculator = daysTilExpirationCalculator
        self.expiredFormatter = expiredFormatter
    
    def addDaysTilExpirationDate(self, itemDict):
        """Add the days until expiry and check whether the item is expired"""
        itemDict['daysTilExpiration'] = self.daysTilExpirationCalculator.calculateDaysUntilExpiration(itemDict['expirationDate'])

        # Should this be here or in the CompleteItemDictMaker?
        itemDict['daysTilExpiration'] = self.expiredFormatter.checkIfExpired(itemDict['daysTilExpiration'])

        # Should this be its owner Formatter class?
        if itemDict['daysTilExpiration'] != 'Expired':
            
            itemDict['daysTilExpiration'] = str(itemDict['daysTilExpiration']) + ' days'
        
        return itemDict
    