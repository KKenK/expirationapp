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
    checkboxRelationshipController;
    tableManipulator;

    constructor(checkboxRelationshipController, tableManipulator) {
                
        this.tableBodyElement = document.getElementById("inventorytbody");

        this.checkboxRelationshipController = checkboxRelationshipController;
        
        this.tableManipulator = tableManipulator

    }
}

class CheckboxRelationshipController {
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
        // Reset the state of the CheckboxRelationshipController attributes when it was initialised.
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
        // Remove all table row elements from the inventoryTableBodyElement and reset the checkboxRelationshipController.
        this.tableBodyElement.querySelectorAll("tr").forEach(tableRowElement => {
            tableRowElement.remove();
        });
    }
}

class InventoryTableController extends TableController {
    // A class modelling a table containing the user's inventory.
    tableBodyElement;
    tableManipulator;
    checkboxRelationshipController;

    constructor(checkboxRelationshipController, tableManipulator) {
        super();
        this.tableBodyElement = document.getElementById("inventorytbody");
        this.tableManipulator = tableManipulator;
        this.checkboxRelationshipController = checkboxRelationshipController;
        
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
        
        this.checkboxRelationshipController.checkBoxNo++;
        this.checkboxRelationshipController.itemCheckboxeArray.push(checkbox);

        // Add event listener to checkbox element to trigger masterSelectBox's indeterminate state
        checkbox.addChangeEventListener(this.checkboxRelationshipController.updateMasterCheckboxState);
        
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
    // A class for managing the removeDialog's table element.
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
        // Clear the table dialog's table and hide the dialog element.
        this.clearTable()

        this.removeItemDialogElementRepr.hideDialog();
    }

}

class DialogElementRepr extends ElementRepr {
    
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

class RemoveItemDialogElementRepr extends DialogElementRepr {
    // A class representing the removeItemDialog HTML element.
    element;
    confirmRemoveSelectedDialogBtn;
    closeRemoveSelectedDialogBtn;

    constructor() {
        super();
        this.element = document.getElementById("removeSelectedDialog");
        this.closeRemoveSelectedDialogBtn = document.getElementById("closeRemoveSelectedDialogBtn");
        this.confirmRemoveSelectedDialogBtn = document.getElementById("confirmRemoveSelectedDialogBtn");
    }

    addConfirmRemoveEventListener(removeItems) {
        this.confirmRemoveSelectedDialogBtn.addEventListener("click", removeItems)
    }

    addCancelRemoveEventListener(closeDialog) {
        this.closeRemoveSelectedDialogBtn.addEventListener("click", closeDialog)
    }

    onClose(closeDialog, removeItems) {
        this.element.addEventListener("close", event=> {
            this.closeRemoveSelectedDialogBtn.removeEventListener("click", closeDialog);
            this.confirmRemoveSelectedDialogBtn.removeEventListener("click", removeItems);
        });
    }
}

class RemoveItemController {
    // A class for removing items from the user's inventory and managing the other classes required to perform this.
    removeDialogTableController;
    selectedItemArray;

    constructor(removeDialogTableController, inventoryList) {
        this.removeDialogTableController = removeDialogTableController;
        
        this.selectedItemArray = this.getSelectedItems(inventoryList);

        this.removeItems = this.removeItems.bind(this);
        this.closeDialog = this.closeDialog.bind(this);

        // Pass in the functions to be called when the dialog control buttons are clicked.
        this.removeDialogTableController.removeItemDialogElementRepr.addCancelRemoveEventListener(this.closeDialog);
        this.removeDialogTableController.removeItemDialogElementRepr.addConfirmRemoveEventListener(this.removeItems);       
        
        // Add the eventListener to be called when the dialogElement is closed.
        this.removeDialogTableController.removeItemDialogElementRepr.onClose(this.closeDialog, this.removeItems);
    }

    openDialog() {
        // Get list of the items selected, then populate and open the dialog.
        this.removeDialogTableController.populateTableAndShowDialog(this.selectedItemArray);
    }

    closeDialog() {
        // Renmove the removeDialogControl button eventListeners and close the dialog.
        this.removeDialogTableController.clearTableAndHideDialog();
    }

    getSelectedItems(inventoryList) {
        // Collected the selected row ids and store the corresponding inventory item in a dictionary.
        const selectedItemList = [];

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

    removeItems() {
        // Send a delete fetch request to the application.
        const selectedItemIdList = []

        this.selectedItemArray.forEach(item => {
            selectedItemIdList.push(item["id"]);
        });
        
        deleteDataRequest("http://127.0.0.1:5000/removeSelected/json", selectedItemIdList).then(response => {
            this.closeDialog();
        });
    }
}

class AddItemController {
    // // A class for adding items from the user's inventory and managing the other classes required to perform this.
    itemFormDialogElementRepr;

    constructor(itemFormDialogElementRepr) {

            this.itemFormDialogElementRepr= itemFormDialogElementRepr;
            
            this.addItem = this.addItem.bind(this);
            this.closeDialog = this.closeDialog.bind(this);

            this.itemFormDialogElementRepr.addReturnEvenetListener(this.closeDialog);
            // Should this submit event be on the Form class????
            this.itemFormDialogElementRepr.itemFormElementRepr.addSubmitEventListener(this.addItem);
            
            // Add the addEventListener to that should occur when the dialog closes.
            this.itemFormDialogElementRepr.addOnCloseEventListener(this.closeDialog, this.addItem);
    }

    openDialog() {
        // Call the showDialog method on the composited dialog to make the dialog visible to the user. 
        this.itemFormDialogElementRepr.showDialog();
    }

    closeDialog() {
        // Call the hideDialog method on the composited dialog to hide and clear the dialog.
        this.itemFormDialogElementRepr.hideDialog()
    }

    addItem(submitEvent) {
            
        // Prevent the form from submitting.
        submitEvent.preventDefault();
        
        // Get the form data in an object.
        const itemFormDialogFormElementData = this.itemFormDialogElementRepr.itemFormElementRepr.getFormData();

        // Convert the FormData object to a JavaScript object which can be converted to a json object
        const  addItemJsObject = Object.fromEntries(itemFormDialogFormElementData);

        // Send the data to the server.
        itemPostRequest("http://127.0.0.1:5000/addItem/json", addItemJsObject, "Item addition successful: ").then(response => {
            this.closeDialog();
        });          
                
    }
   
}

class ItemFormDialogElementRepr {
    element = document.getElementById("itemFormDialog");
    itemFormElementRepr;
    itemFormDialogReturnBtn;

    constructor(itemFormElementRepr) {
        this.itemFormElementRepr = itemFormElementRepr;
        this.itemFormDialogReturnBtn = document.getElementById("itemFormDialogReturnBtn");

    }

    showDialog() {
        // Show the dialog element to the user.
        this.element.showModal();
    }

    hideDialog() {
        this.element.close();
    }

    addOnCloseEventListener(closeDialog, addItem) {
        this.element.addEventListener("close", event=> {
            this.itemFormDialogReturnBtn.removeEventListener("click", closeDialog);
            this.itemFormElementRepr.removeSubmitEventListener(addItem);
        });
    }

    addReturnEvenetListener(returnEvent) {
        this.itemFormDialogReturnBtn.addEventListener("click", returnEvent)
    }
}

class ItemFormElementRepr {
    element = document.getElementById("itemForm");

    
    constructor () {

        this.itemFormDialogReturnBtn= document.getElementById("itemFormDialogReturnBtn");
    }

    addSubmitEventListener(addItemFunction) {
        this.element.addEventListener('submit', addItemFunction);

    }

    removeSubmitEventListener(addItemFunction) {
        // Remove the eventListener associated with the form sunbmission
        this.element.removeEventListener("submit", addItemFunction);           
    }

    getFormData() {
        // Collect the form data in an object.
        const formData = new FormData(this.element);

        return formData;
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

async function deleteDataRequest(route, data) {
    // Send a DELETE fetch request to the application.
    try {
        const response = await fetch(route, {
               
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        console.log("Deletion successful:", result);
    
    } catch (error) {
        console.error("Error:", error);

        }
}  

async function itemPostRequest(route, data, consoleMsg) {

    try {
        const response = await fetch(route, {           
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        console.log(consoleMsg, result);

        } catch (error) {
            console.error("Error:", error);
        }

}

addEventListener("load", (event) => {
    
    const request = {};

    requestInventoryList().then(response => {
        Object.keys(response).forEach(key => {
            request[key] = response[key];
        })

        let inventoryList = request["inventoryList"];
        
        let masterCheckboxTh;
        
        let checkboxRelationshipController;

        // Create the event listener for when the master select box is ticked.
        if(document.getElementById("masterCheckboxTh") != undefined) {

            masterCheckboxTh = document.getElementById("masterCheckboxTh");
            
            var masterCheckboxThChildren = masterCheckboxTh.children;
    
            Array.from(masterCheckboxThChildren).forEach(element => {
                element.remove();
            })
            
            masterCheckboxTh = new MasterCheckboxThRepr(masterCheckboxTh);

            checkboxRelationshipController = new CheckboxRelationshipController(masterCheckboxTh.masterCheckbox);
            
            masterCheckboxTh.masterCheckbox.addChangeEventListener(checkboxRelationshipController.masterCheckboxToggle);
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
        const inventoryTable = new InventoryTableController(checkboxRelationshipController, tableManipulator);

        inventoryTable.populateTable(inventoryList);

        const removeSelectedBtn = document.getElementById("removeSelectedDialogBtn");

        removeSelectedBtn.addEventListener("click", event => {
            // Eventlistener for the remove selected item functionality.
            const removeItemDialogElementRepr = new RemoveItemDialogElementRepr()
            const removeDialogTableController = new RemoveDialogTableController(removeItemDialogElementRepr)
            const removeItemController = new RemoveItemController(removeDialogTableController, inventoryList)

            removeItemController.openDialog();
        });

        // Add functionality to the add item button
        const addItemBtn = document.getElementById("addItemBtn");

        addItemBtn.addEventListener("click", event => {
            
            const itemFormElementRepr = new ItemFormElementRepr();
            const itemFormDialogElementRepr = new ItemFormDialogElementRepr(itemFormElementRepr);
            const addItemController = new AddItemController(itemFormDialogElementRepr);

            addItemController.openDialog();
        });

    });
})