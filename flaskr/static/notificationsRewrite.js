class ElementRepr {
    // A class for representing instances of HTML objects.
    element;

    makeElement(elementTag) {
        // Create the an HTML element using a string argument representing an element tag.
        this.element = document.createElement(elementTag)
    }

    setElementAttributes(elementAttributeDict) {
        // Set the attributes of this objects HTML element using a dictionary of attribute and value pairs.            
        Object.keys(elementAttributeDict).forEach(key => {
            this.element.setAttribute(key, elementAttributeDict[key])
        });
    }

    setTextContents(string) {
        this.element.innerHTML = string; 
    }

    getElement(){
        // Return the instances element member so it can be appended to other elements.
        return this.element;
    }

}

class TableElement extends ElementRepr {
    // Class representing HTML table elements.

    appendSubElements(subElements) {
        // Appends a list of sub-elements to the td element. Takes in a single tuple argument.
        subElements.forEach(subElement => {
            this.element.appendChild(subElement)     
        });  

    }

}

class TableRowElement extends TableElement {
    // A class for generating HTML "tr" elements.
    element = document.createElement("tr");

    setChildTdInnerHTML(nameAttributeValue, innerHTMLString) {
        // Select a child "td" element in the table row using its name attribute and set its innerHTML.

        this.element.querySelector(`td[name=${nameAttributeValue}`).innerHTML = innerHTMLString;
    }
}

class TableDataCellElement extends TableElement {
    // A class for generating HTML "td" elements.
    element = document.createElement("td");

}

class CheckboxTableData extends ElementRepr {
    // A class for generating and configuring row select checkbox elements.
    element = document.createElement("input");

    constructor() {
        super();
        this.setElementAttributes({"type": "checkbox","class": "form-check-input"});
    };

    addChangeEventListener(response) {
        // Add the event that should occur when the checkbox is toggled.
        this.element.addEventListener("change", event => {
            response(this.getCheckedState()); 
        });
    }
    getCheckedState() {
        // Return a boolean value for the checkboxes current state.
        return this.element.checked
    }
    updateCheckedState(state) {
        // Update the checkbox's checked property.
        this.element.checked = state;
    }

}

class MasterCheckboxElementRepr extends CheckboxTableData {
    // A class for representing the checkbox that can toggle all of the row checkboxes.

    constructor() {
        super();
        this.setElementAttributes({"id":"masterChecktbox"});
    }
    
    updateIntermediateState(state) {
        // Update the checkbox's intermediate property.
        this.element.indeterminate = state;
    }

}

class MasterCheckboxThRepr extends TableElement{
    // A class for representing the masterCheckbox table header to contain the masterCheckbox element.
    masterCheckbox;

    constructor(masterCheckboxTh) {
        // Construct the masterCheckbox and its corresponding label and append to the table head.
        
        super();

        this.masterCheckbox = new MasterCheckboxElementRepr();
    
        const masterCheckboxLabel = new ElementRepr();
    
        masterCheckboxTh.appendChild(this.masterCheckbox.getElement());
    
        masterCheckboxLabel.makeElement("label");
    
        masterCheckboxLabel.setElementAttributes({"for":"masterCheckbox"});
    
        masterCheckboxLabel.setTextContents("Select");
    
        masterCheckboxTh.appendChild(masterCheckboxLabel.getElement());

    }

}


class ButtonTableDataCell extends ElementRepr {
    element = document.createElement("button");

    addClickEventListener(response) {
        // Add the event that should occur when the button is clicked.
        this.element.addEventListener("click", response);
    }
    
}

class InventoryTableElement {
    // Class representing the inventory
    tableBodyElement;
    checkboxController;
    tableManipulator;

    constructor(checkboxController, tableManipulator) {
                
        this.tableBodyElement = document.getElementById("inventorytbody");

        this.checkboxController = checkboxController;
        
        this.tableManipulator = tableManipulator

    }
}

class CheckboxController {
    // Object for managing the interactions between the masterCheckbox object and tableRow checkbox elements.
    masterCheckbox;
    itemCheckboxeArray;
    checkBoxNo;
    checkedCheckboxCounter;

    constructor(masterCheckbox) {

        this.masterCheckbox = masterCheckbox;
        this.checkBoxNo = 0;
        this.itemCheckboxeArray = [];
        this.checkedCheckboxCounter = 0;
        this.masterCheckboxToggle = this.masterCheckboxToggle.bind(this);
        this.updateMasterCheckboxState = this.updateMasterCheckboxState.bind(this);
    }
    
    reset() {
        // Reset the state of the CheckboxController attributes when it was initialised.
        this.checkBoxNo = 0;
        this.itemCheckboxeArray = [];
        this.checkedCheckboxCounter = 0;
    }

    masterCheckboxToggle(checkedValue) {
        // Call toggleAllCheckboxes to check/uncheck all table row checkboxes the mastercheckbox is checked/unchecked.
        if (checkedValue == true) {
            this.toggleAllCheckboxes(true);
            this.checkedCheckboxCounter = this.checkBoxNo;           
        
        } else if (checkedValue == false) {
            this.toggleAllCheckboxes(false) ;
            this.checkedCheckboxCounter = 0;
        }
    
    }

    toggleAllCheckboxes(checkedValue) {
        // Toggle all inventory item checkboxes based on whether the masterCheckbox is checked or unchecked.
        this.itemCheckboxeArray.forEach( itemCheckbox => {
            itemCheckbox.updateCheckedState(checkedValue);
        });
   
    }

    updateMasterCheckboxState (checkboxCheckedValue) {
        // Update the master checkbox state depeending on whether table row checkboxes are manually checked/unchecked.

        if (checkboxCheckedValue == true) {
            this.checkedCheckboxCounter++;
            this.masterCheckbox.getElement().indeterminate = true;   
        
        } else if (checkboxCheckedValue == false) {
            this.checkedCheckboxCounter--;
        };

        if (checkboxCheckedValue == false && this.checkedCheckboxCounter != 0) {
            this.masterCheckbox.updateIntermediateState(true);
            this.masterCheckbox.updateCheckedState(false);
        
        } else if (this.checkedCheckboxCounter == this.checkBoxNo) {
            this.masterCheckbox.updateIntermediateState(false);
            this.masterCheckbox.updateCheckedState(true);
        
        } else if (this.checkedCheckboxCounter == 0) {
            this.masterCheckbox.updateIntermediateState(false);
            this.masterCheckbox.updateCheckedState(false);
        };
    
    }

}

class TableManipulator {
    //Takes in a table row array and iterates over each row performing functions.

    rowManipulatorArray;

    constructor(rowManipulatorArray) {

        this.rowManipulatorArray = rowManipulatorArray;

    }

    manipulateRow(inventoryItem, tableRow) {

        this.rowManipulatorArray.forEach( rowManipulator =>{

            rowManipulator(inventoryItem, tableRow);

        });       
    }
}

function expirationHandlerFactory(expiredActionArray, expirationWarningActionArray) {
    //Factory function to retain the state of the arrays inputted
    function checkExpiration(inventoryItem, tableRow) {
        //Determines the item is expiring/expired and determines which functions should be called on it.
        if(inventoryItem["daysTilExpiration"] < 35) {

            const expirationStatusActionArray = (inventoryItem["daysTilExpiration"] <= 0 ? expiredActionArray : expirationWarningActionArray);

            expirationStatusActionArray.forEach(expirationAction => {
        
                expirationAction(tableRow)
        
            });

        } 
    
    }
    
    return checkExpiration;
    
}

function formatExpiredInnerHTML(tableRowObject) {
    // Replaces the innerHTML of the daysTilExpiration td column with the string "Expired".
    
    tableRowObject.setChildTdInnerHTML("daysTilExpiration", "Expired");

}

function addWarningClassName(tableRowObject) {
    // Adds "table-warning" Bootstrap class to a table row object's element to colour the row yellow.

    tableRowObject.setElementAttributes({"class":"table-warning"});

}

function addDangerClassName(tableRowObject) {
    // Adds "table-warning" c class to a table row object's element to colour the row red.   
    
    tableRowObject.setElementAttributes({"class":"table-danger"});

}

class TableController {
    // Abstract class for manipulating HTML table body elements.
    populateTable(inventoryList) {
        // Populate the inventoryTableBodyElement using an array of dictionaries.
        inventoryList.forEach(inventoryItem => {
                                    
                this.tableBodyElement.appendChild(this.makeRow(inventoryItem));
        });
    }

    clearTable() {
        // Remove all table row elements from the inventoryTableBodyElement and reset the checkboxController.
        this.tableBodyElement.querySelectorAll("tr").forEach(tableRowElement => {
            tableRowElement.remove();
        });
    }
}

class InventoryTableController extends TableController {
    // A class modelling a table containing the user's inventory.
    tableBodyElement;
    tableManipulator;
    checkboxController;

    constructor(checkboxController, tableManipulator) {
        super();
        this.tableBodyElement = document.getElementById("inventorytbody");
        this.tableManipulator = tableManipulator;
        this.checkboxController = checkboxController;
        
    }

    makeRow(inventoryItem) {
        // Create an inventoryTable row using the data from a dictionary containing an itemId, itemName, itemBrand, quantity, expirationDate and daysTilExpiration key:values.
        const tableRowElement = new TableRowElement();
        
        const checkboxTdDataCell = new TableDataCellElement();
        
        const checkbox = new CheckboxTableData();
        checkbox.setElementAttributes({"name":`item${inventoryItem["id"]}`, "id": inventoryItem["id"], "value": inventoryItem["id"]});

        const checkboxLabel = new ElementRepr();
        checkboxLabel.makeElement("label");
        checkboxLabel.setTextContents("Select");
        checkboxLabel.setElementAttributes({"for": `item${inventoryItem["id"]}`});
        
        this.checkboxController.checkBoxNo++;
        this.checkboxController.itemCheckboxeArray.push(checkbox);

        // Add event listener to checkbox element to trigger masterSelectBox's indeterminate state
        checkbox.addChangeEventListener(this.checkboxController.updateMasterCheckboxState);
        
        checkboxTdDataCell.appendSubElements([checkbox.getElement(), checkboxLabel.getElement()]);
        tableRowElement.appendSubElements([checkboxTdDataCell.getElement()]);

        const itemName = new TableDataCellElement();
        itemName.setTextContents(inventoryItem["itemName"]);
        itemName.setElementAttributes({"name":"itemName"});

        tableRowElement.appendSubElements([itemName.getElement()]);

        const itemBrand = new TableDataCellElement();
        itemBrand.setTextContents(inventoryItem["itemBrand"]);
        itemBrand.setElementAttributes({"name":"itemBrand"});

        tableRowElement.appendSubElements([itemBrand.getElement()]);    
        
        const itemQuantity = new TableDataCellElement();
        itemQuantity.setTextContents(inventoryItem["quantity"]);
        itemQuantity.setElementAttributes({"name":"quantity"});

        tableRowElement.appendSubElements([itemQuantity.getElement()]);    

        const itemExpirationDate = new TableDataCellElement();
        itemExpirationDate.setTextContents(inventoryItem["expirationDate"]);
        itemExpirationDate.setElementAttributes({"name":"expirationDate"});

        tableRowElement.appendSubElements([itemExpirationDate.getElement()]);   

        const itemDaysTilExpiration = new TableDataCellElement();
        itemDaysTilExpiration.setTextContents(`${inventoryItem["daysTilExpiration"]} days`);
        itemDaysTilExpiration.setElementAttributes( {"name":"daysTilExpiration", "value": inventoryItem["daysTilExpiration"]});

        tableRowElement.appendSubElements([itemDaysTilExpiration.getElement()]); 

        const rowEditBtnTd =  new TableDataCellElement();
        
        const editButton = new ButtonTableDataCell();
        editButton.setTextContents("edit");
        editButton.setElementAttributes({"name":"editBtn", "value": inventoryItem["id"]})
        
        // Add the edit button functionality.      
        editButton.addClickEventListener(addRowEditButtonFunctionality());

        rowEditBtnTd.appendSubElements([editButton.getElement()]);

        tableRowElement.appendSubElements([rowEditBtnTd.getElement()]);

        const rowDeleteBtnTd = new TableDataCellElement();

        const deleteButton = new ButtonTableDataCell();
        deleteButton.setTextContents("delete");
        deleteButton.setElementAttributes({"name":"deleteBtn", "value": inventoryItem["id"]});

        // Add the delete button functionality.
        deleteButton.addClickEventListener(addRowDeleteButtonFunctionality());

        rowDeleteBtnTd.appendSubElements([deleteButton.getElement()]);

        tableRowElement.appendSubElements([rowDeleteBtnTd.getElement()]);
        
        // Format the row using the tableManipulator.
        this.tableManipulator.manipulateRow(inventoryItem, tableRowElement);
        
        return tableRowElement.getElement();
    }

}

class RemoveDialogTableController extends TableController {
    tableBodyElement;
    removeItemDialogElementRepr;

    constructor(removeItemDialogElementRepr) {
        super();
        this.tableBodyElement = document.getElementById("removeSelectedTableBody");     
        this.removeItemDialogElementRepr = removeItemDialogElementRepr;
    }
    
    makeRow(selectedItem){
        // Create an inventoryTable row using the data from a dictionary containing an itemId, itemName, itemBrand, quantity, expirationDate and daysTilExpiration key:values.
        const tableRowElement = new TableRowElement();

        const itemName = new TableDataCellElement();
        itemName.setTextContents(selectedItem["itemName"]);
        itemName.setElementAttributes({"name":"itemName"});

        tableRowElement.appendSubElements([itemName.getElement()]);
        
        const itemQuantity = new TableDataCellElement();
        itemQuantity.setTextContents(selectedItem["quantity"]);
        itemQuantity.setElementAttributes({"name":"quantity"});

        tableRowElement.appendSubElements([itemQuantity.getElement()]);    

        const itemExpirationDate = new TableDataCellElement();
        itemExpirationDate.setTextContents(selectedItem["expirationDate"]);
        itemExpirationDate.setElementAttributes({"name":"expirationDate"});

        tableRowElement.appendSubElements([itemExpirationDate.getElement()]);   

        const itemDaysTilExpiration = new TableDataCellElement();
        itemDaysTilExpiration.setTextContents(`${selectedItem["daysTilExpiration"]} days`);
        itemDaysTilExpiration.setElementAttributes( {"name":"daysTilExpiration", "value": selectedItem["daysTilExpiration"]});

        tableRowElement.appendSubElements([itemDaysTilExpiration.getElement()]); 
        
        return tableRowElement.getElement();
    }
    
    populateTableAndShowDialog(selectedItemList) {
        // Populate the RemoveItemDialog Table and show the dialog
        this.populateTable(selectedItemList);

        this.removeItemDialogElementRepr.showDialog();

    }

    clearTableAndHideDialog() {

        this.clearTable()

        this.removeItemDialogElementRepr.hideDialog();
    }

}

class RemoveItemDialogElementRepr extends ElementRepr {
    element = document.getElementById("removeSelectedDialog");

    constructor() {
        super();
    }

    showDialog() {
        this.element.showModal();
    }

    hideDialog() {
        this.element.close();
    }
}

class RemoveItemController {
    deleteSelectedBtnRepr = document.getElementById("removeSelectedDialogBtn");
    confirmDeletionButtonRepr;
    removeDialogTableController;

    constructor(removeDialogTableController) {
        this.removeDialogTableController = removeDialogTableController;
        
        document.getElementById("closeRemoveSelectedDialogBtn").addEventListener("click", event =>{
            this.removeDialogTableController.clearTableAndHideDialog()
        });
    }

    openDialog(inventoryList) {
        // Get list of the items selected, then populate and open the dialog.
        const selectedItemList = this.getSelectedItems(inventoryList);

        this.removeDialogTableController.populateTableAndShowDialog(selectedItemList);
    }

    closeDialog() {

        this.removeDialogTableController.clearTableAndHideDialog();
    }
    getSelectedItems(inventoryList) {
        // Collected the selected row ids and store the corresponding inventory item in a dictionary.
        let selectedItemList = [];

        const inventoryTableCheckboxArray = document.querySelectorAll("#inventorytbody tr td input")
        
        // Loop through each checkbox and check the value of its checked property.
        inventoryTableCheckboxArray.forEach(checkbox => {
            
            if (checkbox.checked == true) {
                // If its checked value is true then loop through the inventoryList and store the corresponding dictionary in the selectedItemList.
                inventoryList.forEach(item => {

                    if (checkbox.value == item['id']) {                      
                        
                        selectedItemList.push(item);
                    }

                });

            }
        });

        return selectedItemList;

    }
}

function addRowEditButtonFunctionality() {
    //TODO
}

function addRowDeleteButtonFunctionality() {
    //TODO
}

async function requestInventoryList() {
    // Function for returning the user's inventory from the server as an array.
    const requestURL = 'http://127.0.0.1:5000/inventoryJSON';

    const request = new Request(requestURL);

    const response = await fetch(request);
    const inventoryList = await response.json();
    
    return inventoryList;

}

addEventListener("load", (event) => {
    
    const request = {};

    requestInventoryList().then(response => {
        Object.keys(response).forEach(key => {
            request[key] = response[key];
        })

        let inventoryList = request["inventoryList"];
        
        let masterCheckboxTh;
        
        let checkboxController;

        // Create the event listener for when the master select box is ticked.
        if(document.getElementById("masterCheckboxTh") != undefined) {

            masterCheckboxTh = document.getElementById("masterCheckboxTh");
            
            var masterCheckboxThChildren = masterCheckboxTh.children;
    
            Array.from(masterCheckboxThChildren).forEach(element => {
                element.remove();
            })
            
            masterCheckboxTh = new MasterCheckboxThRepr(masterCheckboxTh);

            checkboxController = new CheckboxController(masterCheckboxTh.masterCheckbox);
            
            masterCheckboxTh.masterCheckbox.addChangeEventListener(checkboxController.masterCheckboxToggle);
        }

        // Initialise the arrays for functions perform actions based upon the item expiration date.
        let expiredActionArray = [addDangerClassName, formatExpiredInnerHTML];
        let expirationWarningActionArray = [addWarningClassName];

        var rowManipulatorArray = [];
        
        // Create the expiration handler for choosing which action array is used to format the row based on its daysTilExpiration.
        const expirationHandler = expirationHandlerFactory(expiredActionArray, expirationWarningActionArray);
        
        rowManipulatorArray.push(expirationHandler);

        const tableManipulator= new TableManipulator(rowManipulatorArray);
        
        // Initialise the instance of the inventoryTable
        const inventoryTable = new InventoryTableController(checkboxController, tableManipulator);

        inventoryTable.populateTable(inventoryList);

        const removeSelectedBtn = document.getElementById("removeSelectedDialogBtn");

        removeSelectedBtn.addEventListener("click", event => {

            const removeItemDialogElementRepr = new RemoveItemDialogElementRepr()
            const removeDialogTableController = new RemoveDialogTableController(removeItemDialogElementRepr)
            const removeItemController = new RemoveItemController(removeDialogTableController)

            removeItemController.openDialog(inventoryList);
        });

    });
})