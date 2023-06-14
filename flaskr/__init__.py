import os
from flask import Flask, request, render_template
from markupsafe import escape
#from helpers import inventoryDisplay, itemDisplay, addItem, editItem, removeItem, removeMultipleItems

# The application factory function.
def create_app(test_config=None):
    """Create and configure the app"""
    app = Flask(__name__, instance_relative_config=True)
    app.config.from_mapping(
        SECRET_KEY='dev',
        DATABASE=os.path.join(app.instance_path, 'flaskr.sqlite'),
    )

    if test_config is None:
        # Load the instance config file in the instance folder, if it exists, when not testing
        app.config.from_pyfile('config.py', silent=True)
    else:
        # Load the test config if passed in
        app.config.from_mapping(test_config)
    
    # ensure the instance folder exists
    if not os.path.exists(app.instance_path):
        os.makedirs(app.instance_path) 
   
    from . import db
    db.init_app(app)
    
    # Import and register the inventory blueprint
    from . import blueprintInventory
    app.register_blueprint(blueprintInventory.bp)

    # Import and register the addItem blueprint
    from . import blueprintAddItem
    app.register_blueprint(blueprintAddItem.bp)

    # Import and register the removeSelected blueprint
    from . import blueprintRemoveSelectedItems
    app.register_blueprint(blueprintRemoveSelectedItems.bp)

    # Import and register the editItem blueprint
    from . import blueprintEditItem
    app.register_blueprint(blueprintEditItem.bp)
    
    return app