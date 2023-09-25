
class DaysTilExpirationAdder():
    """Class that adds the number of days until expiry to an items dictionary using a calculator"""
    def __init__(self, DaysTilExpirationCalculator, ExpiredFormatter):     
        self.DaysTilExpirationCalculator = DaysTilExpirationCalculator
        self.ExpiredFormatter = ExpiredFormatter
    
    def addDaysTilExpirationDate(self, itemDict):
        """Add the days until expiry and check whether the item is expired"""
        itemDict['daysTilExpiration'] = self.DaysTilExpirationCalculator.calculateDaysUntilExpiration(itemDict['expirationDate'])
        """
        # Should this be here or in the CompleteItemDictMaker?
        itemDict['daysTilExpiration'] = self.ExpiredFormatter.formatExpired(itemDict['daysTilExpiration'])

        # Should this be its owner Formatter class?
        if itemDict['daysTilExpiration'] != 'Expired':
            
            itemDict['daysTilExpiration'] = str(itemDict['daysTilExpiration']) + ' days'
        """
        return itemDict
    