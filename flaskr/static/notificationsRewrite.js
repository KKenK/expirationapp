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
    
    insertButtonValue() {
        // Return the buttons value.
        return this.element.value;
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
    removeSelectedBtn;
    itemCheckboxeArray;
    checkBoxNo;
    checkedCheckboxCounter;

    constructor(masterCheckbox, removeSelectedBtn) {

        this.masterCheckbox = masterCheckbox;
        this.removeSelectedBtn = removeSelectedBtn
        this.removeSelectedBtn.disabled = true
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
        this.masterCheckbox.updateIntermediateState(false);
    }

    masterCheckboxToggle(checkedValue) {
        // Call toggleAllCheckboxes to check/uncheck all table row checkboxes the mastercheckbox is checked/unchecked.
        if (checkedValue == true) {
            this.toggleAllCheckboxes(true);
            this.checkedCheckboxCounter = this.checkBoxNo;
            this.removeSelectedBtn.disabled = false;
        
        } else if (checkedValue == false) {
            this.toggleAllCheckboxes(false) ;
            this.checkedCheckboxCounter = 0;
            this.removeSelectedBtn.disabled = true;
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
          	this.removeSelectedBtn.disabled = false;
        
        } else if (this.checkedCheckboxCounter == this.checkBoxNo) {
            this.masterCheckbox.updateIntermediateState(false);
            this.masterCheckbox.updateCheckedState(true);
          	this.removeSelectedBtn.disabled = false;
        
        } else if (this.checkedCheckboxCounter == 0) {
            this.masterCheckbox.updateIntermediateState(false);
            this.masterCheckbox.updateCheckedState(false);
          	this.removeSelectedBtn.disabled = true;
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
        editButton.addClickEventListener(event => {
            
            const editFormDialogElementRepr = new EditFormElementRepr(inventoryItem, this);           
        });

        rowEditBtnTd.appendSubElements([editButton.getElement()]);

        tableRowElement.appendSubElements([rowEditBtnTd.getElement()]);

        const rowDeleteBtnTd = new TableDataCellElement();

        const deleteButton = new ButtonTableDataCell();
        deleteButton.setTextContents("delete");
        deleteButton.setElementAttributes({"name":"deleteBtn", "value": inventoryItem["id"]});

        // Add the delete button functionality.
        deleteButton.addClickEventListener(event => {

            const removeDialogTableController = new RemoveDialogTableController([inventoryItem], this);          
        });

        rowDeleteBtnTd.appendSubElements([deleteButton.getElement()]);

        tableRowElement.appendSubElements([rowDeleteBtnTd.getElement()]);
        
        // Format the row using the tableManipulator.
        this.tableManipulator.manipulateRow(inventoryItem, tableRowElement);
        
        return tableRowElement.getElement();
    }
        
    updateTable(updatedInventoryList) {

        this.clearTable()
        this.checkboxRelationshipController.reset();
        this.populateTable(updatedInventoryList);
    }
}

class SelectedItemGetter {
    // A class for removing items from the user's inventory and managing the other classes required to perform this.
    removeDialogTableController;
    selectedItemArray;
    itemViaIdGetter;

    constructor(inventoryList, inventoryTable) {

        this.itemViaIdGetter = new ItemViaIdGetter(inventoryList);
        
        this.selectedItemArray = this.getSelectedItems(inventoryList);

        this.removeDialogTableController = new RemoveDialogTableController(this.getSelectedItems(), inventoryTable)
    }

    getSelectedItems() {
        // Collected the selected row ids and store the corresponding inventory item in a dictionary.
        const selectedItemList = [];

        const inventoryTableCheckboxArray = document.querySelectorAll("#inventorytbody tr td input")
        
        // Loop through each checkbox and check the value of its checked property.
        inventoryTableCheckboxArray.forEach(checkbox => {
            
            if (checkbox.checked == true) {
                // If its checked value is true then loop through the inventoryList and store the corresponding dictionary in the selectedItemList.
                selectedItemList.push(this.itemViaIdGetter.getItemViaId(checkbox.value));
            }
        });

        return selectedItemList;
    }
}

class ItemViaIdGetter {
    // Abstract class containing the method to retrieve items via their id.
    inventoryList;

    constructor(inventoryList) {
        this.inventoryList = inventoryList;

        this.getItemViaId = this.getItemViaId.bind(this);
    }

    getItemViaId(itemId) {
        // Return the item dictionary containing a given id from an array of dictionaries.
        
        for(let i = 0; i < this.inventoryList.length ; i++) {

            if (this.inventoryList[i]['id'] == itemId) {                      
                
                return this.inventoryList[i];                
            }
        };
    	console.log(itemId, this.inventoryList);
    }   
}

class RemoveDialogTableController extends TableController {
    // A class for managing the removeDialog's table element.
    tableBodyElement;
    selectedItemArray;
    removeItemDialogElementRepr;

    constructor(selectedItemArray, inventoryTable) {
        super();

        this.tableBodyElement = document.getElementById("removeSelectedTableBody");
        
        this.clearTable();

        this.populateTable(selectedItemArray);

        this.removeItemDialogElementRepr = new RemoveItemDialogElementRepr(selectedItemArray, inventoryTable);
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
}

class DialogElementRepr extends ElementRepr {
    
    constructor() {
        super();

    }

    showDialog() {
        this.element.showModal();
    }

    hideDialog() {
        console.log("HideDialog closed")
        this.element.close();
    }
    removeDialogBtnEventListeners
}

class RemoveItemDialogElementRepr extends DialogElementRepr {
    // A class representing the removeItemDialog HTML element.
    element;
    confirmRemoveSelectedDialogBtn;
    closeRemoveSelectedDialogBtn;
    selectedItemArray;

    constructor(selectedItemArray, inventoryTable) {
        
        super();
        
        this.element = document.getElementById("removeSelectedDialog");
        
        this.closeRemoveSelectedDialogBtn = document.getElementById("closeRemoveSelectedDialogBtn");
        
        this.confirmRemoveSelectedDialogBtn = document.getElementById("confirmRemoveSelectedDialogBtn");
        
        this.selectedItemArray = selectedItemArray;
        
        this.inventoryTable = inventoryTable;

        this.removeItems = this.removeItems.bind(this);
        this.hideDialog = this.hideDialog.bind(this);

        this.addConfirmRemoveEventListener();
        this.addCancelRemoveEventListener();
        this.onClose();
		this.showDialog();

    }

    addConfirmRemoveEventListener() {
        this.confirmRemoveSelectedDialogBtn.addEventListener("click", this.removeItems)
    }

    addCancelRemoveEventListener() {
        this.closeRemoveSelectedDialogBtn.addEventListener("click", this.hideDialog);
    }

    onClose() {
        function removeThisDialogsEventListeners() {
            console.log("onclose called")
            this.closeRemoveSelectedDialogBtn.removeEventListener("click", this.hideDialog);
            this.confirmRemoveSelectedDialogBtn.removeEventListener("click", this.removeItems);
            this.element.removeEventListener("close", removeThisDialogsEventListeners);
        }
      	removeThisDialogsEventListeners = removeThisDialogsEventListeners.bind(this);
      	this.element.addEventListener("close", removeThisDialogsEventListeners);
    
    }

    removeItems() {
        // Send a delete fetch request to the application.
        const selectedItemIdList = []

        this.selectedItemArray.forEach(item => {
            selectedItemIdList.push(item["id"]);
        });
        
        deleteDataRequest("http://127.0.0.1:5000/removeSelected/json", selectedItemIdList).then(response => {
            this.hideDialog();
        }).then( event => {
                        
            // Request the updated inventory list and update the inventoryTable
            requestInventoryList().then(response => {
            
                const request = {};
    
                Object.keys(response).forEach(key => {
                    request[key] = response[key];
                });            
                
                this.inventoryTable.updateTable(request["inventoryList"]);
            });
        });
    }
}

class ItemFormDialogElementRepr {
    element = document.getElementById("itemFormDialog");
    itemFormDialogReturnBtn;
    dialogConfirmBtn;

    constructor(buttonText) {

        this.itemFormDialogReturnBtn = document.getElementById("itemFormDialogReturnBtn");
        
        this.dialogConfirmBtn = document.getElementById("submitItemFormDialogBtn");

        this.dialogConfirmBtn.innerHTML = buttonText;

        this.hideDialog = this.hideDialog.bind(this);

        this.addRemoveEventOnCloseEventListener = this.addRemoveEventOnCloseEventListener.bind(this);

        this.addReturnEvenetListener();

        this.addCloseViaSubmitEventListner();

        this.addRemoveEventOnCloseEventListener([{"element": this.itemFormDialogReturnBtn, "eventType": "click", "eventFunction": this.hideDialog},
                                                {"element": this.dialogConfirmBtn, "eventType": "click", "eventFunction": this.hideDialog}
                                                ]);

        this.showDialog(); 
    }

    showDialog() {
        // Show the dialog element to the user.
        this.element.showModal();
    }

    hideDialog() {
        this.element.close();
    }

    addReturnEvenetListener() {
        this.itemFormDialogReturnBtn.addEventListener("click", this.hideDialog)
    }

    addCloseViaSubmitEventListner() {
        this.dialogConfirmBtn.addEventListener("click", this.hideDialog);
    }

    /*removeClickEvent() {
        this.element.addEventListener("close", event=> {
            this.itemFormDialogReturnBtn.removeEventListener("click", this.hideDialog);
            this.dialogConfirmBtn.removeEventListener("click", this.hideDialog);
            this.itemFormElementRepr.element.removeListner("submit", editItem);
        });

    }*/

    addRemoveEventOnCloseEventListener(eventListenerArray) {
        
        this.element.addEventListener("close", function removeEvents() {

            eventListenerArray.push({"element": this, "eventType": "close", "eventFunction": removeEvents});
        
            eventListenerArray.forEach(event => {

                event["element"].removeEventListener(event["eventType"], event["eventFunction"]);
                
            });
            
        });

    }
  
}

// Add Item Submit is currently broken!
class ItemFormElementRepr extends ElementRepr {
    element;
    nameInput;
    brandInput;
    quantityInput;
    unitSelect;
    expirationDate;
    
    constructor () {
        super();
        this.itemFormDialogReturnBtn= document.getElementById("itemFormDialogReturnBtn");
        this.element = document.getElementById("itemForm");
        this.nameInput = this.element.querySelector("input[name=itemName]");
        this.brandInput = this.element.querySelector("input[name=itemBrand]");
        this.quantityInput = this.element.querySelector("input[name=quantity]");
        this.unitSelect = this.element.querySelector("select[name=units]");
        this.expirationDate = this.element.querySelector("input[name=expirationDate]"); 
       
        this.clearForm();
        
    }

    addSubmitEventListener(submitFunction) {
        this.element.addEventListener('submit', submitFunction);

    }

    removeSubmitEventListener(submitFunction) {
        // Remove the eventListener associated with the form sunbmission
        this.element.removeEventListener("submit", submitFunction);           
    }

    getFormData() {
        // Collect the form data in an object.
        const formData = new FormData(this.element);

        return formData;
    }

    clearForm() {
        // Return the form inputs to an empty state.
        this.nameInput.removeAttribute("value");
        this.nameInput.value = "";
        this.brandInput.removeAttribute("value");
        this.brandInput.value = "";
        this.quantityInput.removeAttribute("value");
        this.quantityInput.value = "";
        this.unitSelect.removeAttribute("value");
        this.expirationDate.removeAttribute("value");
        this.expirationDate.value= "";
    
    }

}

class AddFormElementRepr extends ItemFormElementRepr {
    
    constructor(inventoryTable) {
        
        super();

        this.addItem = this.addItem.bind(this);

        this.addSubmitEventListener(this.addItem);

        this.itemFormDialogElementRepr = new ItemFormDialogElementRepr("Add Item");

        this.itemFormDialogElementRepr.addRemoveEventOnCloseEventListener([{"element": this.element, 
                                                                            "eventType" : "submit", 
                                                                            "eventFunction" : this.addItem}]);
        this.inventoryTable = inventoryTable
    }

    addItem(submitEvent) {
            
        // Prevent the form from submitting.
        submitEvent.preventDefault();
        
        // Get the form data in an object.
        const itemFormDialogFormElementData = this.getFormData();

        // Convert the FormData object to a JavaScript object which can be converted to a json object
        const  addItemJsObject = Object.fromEntries(itemFormDialogFormElementData);

        // Send the data to the server.
        itemPostRequest("http://127.0.0.1:5000/addItem/json", addItemJsObject, "Item addition successful: ").then(response => {
            this.removeSubmitEventListener(this.addItem);
        }).then( event => {
                        
            // Request the updated inventory list and update the inventoryTable
            requestInventoryList().then(response => {
            
                const request = {};
    
                Object.keys(response).forEach(key => {
                    request[key] = response[key];
                });            
                
                this.inventoryTable.updateTable(request["inventoryList"]);
            });
        });

    }
}

class EditFormElementRepr extends ItemFormElementRepr {
    itemId;
    
    constructor(inventoryItem, inventoryTable) {
        
        super();   

        this.itemId = inventoryItem["id"];
        
        this.inventoryTable = inventoryTable

        // EventListener is not removed without this line??????
        this.editItem = this.editItem.bind(this);

        this.populateForm(inventoryItem);

        this.addSubmitEventListener(this.editItem);

        this.itemFormDialogElementRepr = new ItemFormDialogElementRepr("Edit Item"); 

        this.itemFormDialogElementRepr.addRemoveEventOnCloseEventListener([{"element": this.element, 
                                                                            "eventType" : "submit", 
                                                                            "eventFunction" : this.editItem}]);
    }

    populateForm(inventoryItem) {       
        // Populate the form input fields with the argument inserted.

        this.nameInput.setAttribute("value", inventoryItem["itemName"]);
        this.nameInput.value = inventoryItem["itemName"];
        this.brandInput.setAttribute("value", inventoryItem["itemBrand"]);
        this.brandInput.value = inventoryItem["itemBrand"];
        this.quantityInput.setAttribute("value", inventoryItem["quantity"]);
        this.quantityInput.value = inventoryItem["quantity"];
        this.unitSelect.setAttribute("value", inventoryItem["units"]);
        this.unitSelect.value = inventoryItem["units"];
        this.expirationDate.setAttribute("value", inventoryItem["expirationDate"]);
        this.expirationDate.value = inventoryItem["expirationDate"];  
    }

    editItem(submitEvent) {
        
        submitEvent.preventDefault();
     
        // Collect the form data in an object.
        const editItemFormObject = this.getFormData();

        // Convert the FormData object to a JavaScript object which can be converted to a json object
        const editItemJsObject = Object.fromEntries(editItemFormObject);

        editItemJsObject["id"] = this.itemId;

        // Post the data to the editItemJson route.
        itemPostRequest("http://127.0.0.1:5000/editItem/json", editItemJsObject, "Item edit successful: ").then(response => {
         
            this.removeSubmitEventListener(this.editItem);
        
        }).then( event => {
                        
            // Request the updated inventory list and update the inventoryTable
            requestInventoryList().then(response => {
            
                const request = {};
    
                Object.keys(response).forEach(key => {
                    request[key] = response[key];
                });            
                
                this.inventoryTable.updateTable(request["inventoryList"]);
            });
        });
        
    }
 
}

// Should this be composited in the EditFormElementRepr???????
class EditItemRequester {
    route;

    constructor(route) {
        this.route = route;
    }

    async itemPostRequest(route, data, consoleMsg) {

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
}


function requestInventoryList() {
    // Function for returning the user's inventory from the server as an array.
    const requestURL = 'http://127.0.0.1:5000/inventoryJSON';

    const request = new Request(requestURL);


    return fetch(request).then((response) => {

        return response.json().then((inventoryList) => {
            
            return inventoryList;
        
        }).catch(error =>{
            console.error("Error:");
        });
    });
}

function deleteDataRequest(route, data) {
    // Send a DELETE fetch request to the application.
    
    return fetch(route, {
               
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    }).then((response) => {

        return response.json().then((result) => {
            
            console.log("Deletion successful:", result);
        
        }).catch((error) => {
            
            console.error("Error:", error);     
        });
    });        
}  

function itemPostRequest(route, data, consoleMsg) {
    // Send the item UPDATE fetch request to the application.
    return fetch(route, {           
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data),

    }).then((response) => {

        return response.json().then((result) => {

            console.log(consoleMsg, result)
        
        }).catch((error) => {

            console.error("Error:", error);
        });
    });
}

function intialiseTable(inventoryList){

    let masterCheckboxTh;
    
    let checkboxRelationshipController;

    const removeSelectedBtn = document.getElementById("removeSelectedDialogBtn");
  
    // Create the event listener for when the master select box is ticked.
    if(document.getElementById("masterCheckboxTh") != undefined) {

        masterCheckboxTh = document.getElementById("masterCheckboxTh");
        
        var masterCheckboxThChildren = masterCheckboxTh.children;

        Array.from(masterCheckboxThChildren).forEach(element => {
            element.remove();
        })
        
        masterCheckboxTh = new MasterCheckboxThRepr(masterCheckboxTh);

        checkboxRelationshipController = new CheckboxRelationshipController(masterCheckboxTh.masterCheckbox, removeSelectedBtn);
        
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

    removeSelectedBtn.addEventListener("click", event => {
        // Eventlistener for the remove selected item functionality.
        const request = {};
        
        requestInventoryList().then(response => {

            Object.keys(response).forEach(key => {
                request[key] = response[key];
            });   

            const selectedItemGetter = new SelectedItemGetter(request["inventoryList"], inventoryTable) 
        });

    });

    // Add functionality to the add item button
    const addItemBtn = document.getElementById("addItemBtn");

    addItemBtn.addEventListener("click", event => {
        
        const addFormDialogElementRepr = new AddFormElementRepr(inventoryTable);   
        
    });
}

addEventListener("load", (event) => {
    
    const request = {};
    
    requestInventoryList().then(response => {

        Object.keys(response).forEach(key => {
            request[key] = response[key];
        });   

        intialiseTable(request["inventoryList"]);
    });
})