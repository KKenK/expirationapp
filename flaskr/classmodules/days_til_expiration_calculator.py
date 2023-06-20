
from datetime import date

class DaysTilExpirationCalculator():
    """Class that calculates the number of days until an item expires using its expiration date"""
    @staticmethod
    def calculateDaysUntilExpiration(expirationDate):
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