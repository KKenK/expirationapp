from .item_adder import ItemAdder
from .item_editor import ItemEditor
from .item_remover import ItemRemover

class InventoryModifier(ItemAdder, ItemEditor, ItemRemover):
    def __init__(self, databaseConnector):
        self.databaseConnector = databaseConnector