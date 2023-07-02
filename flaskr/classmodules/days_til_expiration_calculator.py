from datetime import date

class DaysTilExpirationCalculator():
    """Class that calculates the number of days until an item expires using its expiration date"""
    @staticmethod
    def calculateDaysUntilExpiration(expirationDate):
        """Calculates the number of days remaining for an item in the inventory:
            daysRemainingTilExpiration(<datetime.date object>)
            Requires the date class from the standard library datetime module.
        """
        currentDate = date.today()
            
        daysTilExpiration = expirationDate - currentDate
       
        return daysTilExpiration.days