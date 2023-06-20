
class PlaceholderMaker():
    """Class that makes variable length placeholder strings for sql queries"""
    @staticmethod
    def makePlaceholder(sequence):

        placeholders = ""

        for x in sequence:
            
            # Check if first item or not
            if not placeholders:
                placeholders = placeholders + "?"

            else:
                placeholders = placeholders + ", ?"
                
        return placeholders
