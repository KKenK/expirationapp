import sqlite3

import click
from flask import current_app, g

class DatabaseConnector():
    def get_db(self):
    #def __enter__(self): 
        if 'db' not in g:
            g.db = sqlite3.connect(
                current_app.config['DATABASE'],
                detect_types=sqlite3.PARSE_DECLTYPES
            )
            g.db.row_factory = sqlite3.Row

        return g.db

    def close_db(self, e=None):
    #def __exit__(self, exc_type, exc_value, exc_tb):
        #if exc_type is None:
         #   print('excited normally')
            
        if 'db' in g:
            g.db.close()
        #else:
        #    print('raise an exception! ' + str(exc_type))
            
        #    return False
        
class DatabaseInitialisor():
    def __init__(self, databaseConnector):
        self.databaseConnector = databaseConnector

    def init_db(self):
        db = self.databaseConnector.get_db()

        with current_app.open_resource('schema.sql') as f:
            db.executescript(f.read().decode('utf8'))

# Create an instance of the database connection class
databaseConnector = DatabaseConnector()

# Create an instance of the database initialisor class
databaseInitialisor = DatabaseInitialisor(databaseConnector)

@click.command('init-db')
def init_db_command():
    """Clear the existing data and create new tables."""
    databaseInitialisor.init_db()
    click.echo('Initialized the database.')
    
def init_app(app):

    app.teardown_appcontext(databaseConnector.close_db)
    app.cli.add_command(init_db_command)