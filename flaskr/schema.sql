sDROP TABLE IF EXISTS inventory;

CREATE TABLE inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    itemName TEXT NOT NULL,
    itemBrand TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    units TEXT NOT NULL,
    expirationDate DATE NOT NULL
);

--INSERT INTO inventory (itemName, itemBrand, quantity, units, expirationDate);
--VALUES ('Butter', 'Tesco', 250, 'gram', '2023-06-01');