import sqlite3

import click
from flask import current_app, g

class DatabaseConnection():
    def get_db():
        if 'db' not in g:
            g.db = sqlite3.connect(
                current_app.config['DATABASE'],
                detect_types=sqlite3.PARSE_DECLTYPES
            )
            g.db.row_factory = sqlite3.Row

        return g.db

    def close_db(e=None):

        if 'db' in g:
            g.db.close()

    def init_db():
        db = get_db()

        with current_app.open_resource('schema.sql') as f:
            db.executescript(f.read().decode('utf8'))

# Create an instance of the database connection class
databaseConnection = DatabaseConnection()

@click.command('databaseConnection.init-db')
def init_db_command():
    """Clear the existing data and create new tables."""
    databaseConnection.init_db()
    click.echo('Initialized the database.')
    
def init_app(app):

    app.teardown_appcontext(databaseConnection.close_db)
    app.cli.add_command(init_db_command)