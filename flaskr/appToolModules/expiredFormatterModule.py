
class ExpiredFormatter():
    def formatExpired(self, daysTilExpiration):
        
        if daysTilExpiration < 0:
            
            return 'Expired'
        
        else:

            return daysTilExpiration
