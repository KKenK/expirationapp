
class ExpiredFormatter():
    """Class that checks whether the days until expiration is negative and print Expired if true"""
    @staticmethod
    def formatExpired(daysTilExpiration):
        
        if daysTilExpiration < 0:
            
            return 'Expired'
        
        else:

            return daysTilExpiration
