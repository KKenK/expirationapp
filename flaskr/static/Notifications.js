
class TableManipulator {
    //Takes in a table row array and iterates over each row performing functions.
    tableRows;
    rowManipulatorArray;

    constructor(tableRows, rowManipulatorArray) {
        this.tableRows = tableRows;
        this.rowManipulatorArray = rowManipulatorArray;

    }
    
    iterateOverRows() {

        this.tableRows.forEach(row => {

            this.manipulateRow(row);

        });

    }
    manipulateRow(row) {

        const currentRowObject = rowObjectCreator(row);

        this.rowManipulatorArray.forEach( rowManipulator =>{

            rowManipulator(currentRowObject);

        });       
    }
}


class RowObject {
    
    constructor(row, daysTilExpiration, expirationDate, itemName) {
        
        this.row = row; 
        
        this.daysTilExpiration = daysTilExpiration;
        
        this.expirationDate = expirationDate;
        
        this.itemName = itemName;
  
    }

}

function rowObjectCreator (row) {
    //Encapsulating parsing logic.

    row = row;

    daysTilExpiration = Number(row.children[5].getAttribute('value'));

    expirationDate = row.children[4].innerHTML;

    itemName = row.children[1].innerHTML;

    const rowObject = new RowObject(row, daysTilExpiration, expirationDate, itemName);

    return rowObject;
} 

class tableData {
    elementTag;
    elementdataName;
    itemAttributeDict;
    tableDataElement;

    constructor(elementTag, elementdataName, itemAttributeDict) {
        this.elementTag = elementTag;
        this.elementdataName = elementdataName;
        this.itemAttributeDict = itemAttributeDict;
        this.tableDataElement = document.createElement(this.elementTag);
    }
    
    makeElement() {
    // Configure the HTML element to represent the tableData object.            
        Object.keys(this.itemAttributeDict).forEach(key => {
            this.tableDataElement.setAttribute(key, this.itemAttributeDict[key])
        });
        
        this.tableDataElement.innerHTML = this.elementdataName;

        return this.tableDataElement;
    }
}


class ItemFormDialog {
    itemFormDialogElement;
    itemFormDialogFormElement;
    nameInput;
    brandInput;
    quantityInput;
    unitSelect;
    expirationDate;
    itemFormDialogSubmitBtn;

    constructor(itemFormDialogElement) {
        this.itemFormDialogElement = itemFormDialogElement;
        this.itemFormDialogFormElement = itemFormDialogElement.querySelector("form");
        this.nameInput = itemFormDialogElement.querySelector("input[name=itemName]");
        this.brandInput = itemFormDialogElement.querySelector("input[name=itemBrand]");
        this.quantityInput = itemFormDialogElement.querySelector("input[name=quantity]");
        this.unitSelect = itemFormDialogElement.querySelector("select[name=units]");
        this.expirationDate = itemFormDialogElement.querySelector("input[name=expirationDate]");  
        this.itemFormDialogSubmitBtn = "";     
    }

    populateFormData(item) {       
        // Populate the form input fields with the argument inserted.
        this.nameInput.setAttribute("value", item["itemName"]);
        this.brandInput.setAttribute("value", item["itemBrand"]);
        this.quantityInput.setAttribute("value", item["quantity"]);
        this.unitSelect.setAttribute("value", item["units"]);
        this.expirationDate.setAttribute("value", item["expirationDate"]);
    }

    clearForm() {
        // Return the form inputs to an empty state.
        this.nameInput.removeAttribute("value");
        this.brandInput.removeAttribute("value");
        this.quantityInput.removeAttribute("value");
        this.unitSelect.removeAttribute("value");
        this.expirationDate.removeAttribute("value");
    }
}

function itemFormDialogFactory(submitBtnInnerHtml) {

    const itemFormDialogElement = document.createElement("dialog");
    itemFormDialogElement.setAttribute("id", "addNewItemDialog");

    let itemFormDialogFormElement = document.createElement("form");
    itemFormDialogFormElement.setAttribute("method", "POST");
    itemFormDialogFormElement.setAttribute("id", "itemFormDialogFormElement");

    const itemName = new FormInputElement("itemName", "Name:", {"type": "text", "name":"itemName", "id":"itemName", "placeholder":"e.g. Butter", "required":"true"});
    itemFormDialogFormElement.appendChild(itemName.makeInput());

    const itemBrand = new FormInputElement("itemBrand", "Brand:", {"type": "text", "name":"itemBrand", "id":"itemBrand", "placeholder":"e.g. Tesco", "required":"true"});
    itemFormDialogFormElement.appendChild(itemBrand.makeInput());
    
    const quantity = new FormInputElement("quantity", "Quantity:", {"type": "number", "name":"quantity", "id":"quantity", "placeholder":"Enter numerical value", "min":"1","required":"true"});
    itemFormDialogFormElement.appendChild(quantity.makeInput());

    const unitsDivElement = document.createElement("div");
    const unitSelectLabel = document.createElement("label");
    unitSelectLabel.setAttribute("for", "units");
    unitSelectLabel.innerHTML = "Units:";
    unitsDivElement.appendChild(unitSelectLabel)
    const unitSelectElement = document.createElement("select");
    unitSelectElement.setAttribute("name", "units");
    unitSelectElement.setAttribute("id", "units");

    gramOptionElement = document.createElement("option");
    gramOptionElement.setAttribute("value", "grams");
    gramOptionElement.innerHTML = "grams";
    unitSelectElement.appendChild(gramOptionElement);

    millilitresOptionElement = document.createElement("option");
    millilitresOptionElement.setAttribute("value", "millilitress");
    millilitresOptionElement.innerHTML = "millilitres";
    unitSelectElement.appendChild(millilitresOptionElement);

    unitsDivElement.appendChild(unitSelectElement);
    itemFormDialogFormElement.appendChild(unitsDivElement);

    const expirationDate = new FormInputElement("expirationDate", "Expiration Date", {"type": "date", "name":"expirationDate", "id":"expirationDate", "required":"true"});
    itemFormDialogFormElement.appendChild(expirationDate.makeInput());

    const itemFormDialogFormControlDiv = document.createElement("div");

    const itemFormDialogSubmitBtn = document.createElement("button");
    itemFormDialogSubmitBtn.setAttribute("type", "submit")       
    itemFormDialogSubmitBtn.innerHTML = submitBtnInnerHtml; 
    itemFormDialogFormControlDiv.appendChild(itemFormDialogSubmitBtn);
    
    
    const itemFormDialogResetBtn = document.createElement("button");
    itemFormDialogResetBtn.setAttribute("type", "reset");
    itemFormDialogResetBtn.innerHTML = "Reset";
    itemFormDialogFormControlDiv.appendChild(itemFormDialogResetBtn);
    itemFormDialogFormElement.appendChild(itemFormDialogFormControlDiv); 
    
    // Append the form to the dialog element.          
    itemFormDialogElement.appendChild(itemFormDialogFormElement);

    const itemFormDialogReturnBtn = document.createElement("button");  
    itemFormDialogReturnBtn.innerHTML = "Return";
    itemFormDialogElement.appendChild(itemFormDialogReturnBtn);  
    itemFormDialogReturnBtn.addEventListener("click", (event) => {
        itemFormDialogElement.close();
    });

    const itemFormDialog = new ItemFormDialog(itemFormDialogElement, itemFormDialogFormElement, itemName, itemBrand, quantity, unitSelectElement, expirationDate, itemFormDialogSubmitBtn);

    return itemFormDialog
}

function populateInventoryTable(tableBodyElement, inventoryList, checkboxController) {
    // Create the table row elements using a list of item dictionaries.

    inventoryList.forEach(item => {
        
        const rowItemElement = createRowTableElement(item, checkboxController)
        
        tableBodyElement.appendChild(rowItemElement);
    });
}

function  createRowTableElement(item, checkboxController) {
    // Take in item dictionary and construct a row element.
    let row = document.createElement("tr");
    
    const itemCheckboxTd = document.createElement("td");
    const itemCheckbox = new tableData("input", "", {"type": "checkbox", "class": "form-check-input","name":`item${item["id"]}`, "id": item["id"], "value": item["id"]}); 
    const itemCheckboxLabel = new tableData("label", "Select", {"for": `item${item["id"]}`});       
    
    
    const itemCheckboxElement = itemCheckbox.makeElement();
    
    checkboxController.checkBoxNo++;
    checkboxController.itemCheckboxeArray.push(itemCheckboxElement)

    // Add event listener to checkbox element to trigger masterSelectBox's indeterminate state
    itemCheckboxElement.addEventListener("change", (event) =>{

        checkboxController.updateMasterCheckboxState(itemCheckboxElement.checked);
    });
    
    itemCheckboxTd.appendChild(itemCheckboxElement);
    itemCheckboxTd.appendChild(itemCheckboxLabel.makeElement());

    row.appendChild(itemCheckboxTd);


    const itemName = new tableData("td", item["itemName"], {"name":"itemName"});
    row.appendChild(itemName.makeElement());

    const itemBrand = new tableData("td", item["itemBrand"], {"name":"itemBrand"});
    row.appendChild(itemBrand.makeElement());    
    
    const itemQuantity = new tableData("td", item["quantity"], {"name":"quantity"});
    row.appendChild(itemQuantity.makeElement());    

    const itemExpirationDate = new tableData("td", item["expirationDate"], {"name":"expirationDate"});
    row.appendChild(itemExpirationDate.makeElement());   

    const itemDaysTilExpiration = new tableData("td", `${item["daysTilExpiration"]} days`, {"name":"daysTilExpiration", "value": item["daysTilExpiration"]});
    row.appendChild(itemDaysTilExpiration.makeElement()); 

    const itemEditBtnTd = document.createElement("td");
    const itemEditBtn = new tableData("button", "edit", {"name":"editBtn", "value": item["id"]});
    itemEditBtnTd.appendChild(itemEditBtn.makeElement());
            
    row.appendChild(itemEditBtnTd);

    const itemDeleteBtnTd = document.createElement("td");
    const itemDeleteBtn = new tableData("button", "delete", {"name":"deleteBtn", "value": item["id"]});
    itemDeleteBtnTd.appendChild(itemDeleteBtn.makeElement());
    row.appendChild(itemDeleteBtnTd);

    return row;
}

// To be removed
class ExpirationHandler {
    expiredActionArray;
    expirationWarningActionArray; 
    
    constructor(expiredActionArray, expirationWarningActionArray) {
        this.expiredActionArray = expiredActionArray;
        this.expirationWarningActionArray = expirationWarningActionArray;
    }
    
    checkExpiration(currentRowObject) {
        //Determines the item is expiring/expired and determines which functions should be called on it.
        if(currentRowObject.daysTilExpiration != NaN || currentRowObject.daysTilExpiration < 35) {

            const expirationStatusActionArray = (isNaN(currentRowObject.daysTilExpiration) ? this.expiredActionArray : this.expirationWarningActionArray);

            expirationStatusActionArray.forEach(expirationAction => {
        
                expirationAction(currentRowObject)
        
            });

        } 
    
    }

}

function expirationHandlerFactory(expiredActionArray, expirationWarningActionArray) {
//Factory function to retain the state of the arrays inputted
    function checkExpiration(currentRowObject) {
        //Determines the item is expiring/expired and determines which functions should be called on it.
        if(currentRowObject.daysTilExpiration < 35) {

            const expirationStatusActionArray = (currentRowObject.daysTilExpiration <= 0 ? expiredActionArray : expirationWarningActionArray);

            expirationStatusActionArray.forEach(expirationAction => {
        
                expirationAction(currentRowObject)
        
            });

        } 
    
    }
    return checkExpiration;
}

function formatExpiredInnerHTML(currentRowObject) {
    currentRowObject.row.children[5].innerHTML = "Expired"
}

function addWarningClassName(currentRowObject) {
    currentRowObject.row.className="table-warning";
}


function addDangerClassName(currentRowObject) {
    currentRowObject.row.className="table-danger";
}


function notificationFactory(title, text) {

    return new Notification(title, { body:text })
}

function generateExpiredNotification(currentRowObject) {
    // Create the notification when required.
    const title ="Item Expired!!!";

    const text = `${currentRowObject.itemName} expired ${currentRowObject.daysTilExpiration} days ago.`;
    
    const notification = notificationFactory(title, text);

    return notification;
}

function generateWarningNotification(currentRowObject) {
    
    const title = "Expiration Date Approaching!!!";
    
    const text = `${currentRowObject.itemName} due to expire in ${currentRowObject.daysTilExpiration} days on the ${currentRowObject.expirationDate}.`;
    
    const notification = notificationFactory(title, text);

    return notification;
}

class CheckboxController {
    masterCheckbox;
    itemCheckboxeArray;
    checkBoxNo;

    constructor(masterCheckbox) {
        this.masterCheckbox = masterCheckbox;
        this.checkBoxNo = 0;
        this.itemCheckboxeArray = [];
        this.checkedCheckboxCounter = 0;

    }

    masterCheckboxToggle () {
        if (this.masterCheckbox.checked == true) {
            this.toggleAllCheckboxes(true);
            this.checkedCheckboxCounter = this.checkBoxNo;

        } else if (this.masterCheckbox.checked == false) {
            this.toggleAllCheckboxes(false) ;
            this.checkedCheckboxCounter = 0;

        }
    }

    updateMasterCheckboxState (checkboxCheckedValue) {
        if (checkboxCheckedValue == true) {
            this.checkedCheckboxCounter++;
            this.masterCheckbox.indeterminate = true;
            
        } else if (checkboxCheckedValue == false) {
            this.checkedCheckboxCounter--;

        };

        if (checkboxCheckedValue == false && this.checkedCheckboxCounter != 0) {
            this.masterCheckbox.indeterminate = true;
            this.masterCheckbox.checked = false;
        
        } else if (this.checkedCheckboxCounter == this.checkBoxNo) {
            this.masterCheckbox.indeterminate = false;
            this.masterCheckbox.checked = true;

        } else if (this.checkedCheckboxCounter == 0) {
            this.masterCheckbox.indeterminate = false;
            this.masterCheckbox.checked = false;
        };
    }

    toggleAllCheckboxes(checkedValue) {
        // Toggle all inventory item checkboxes based on whether the masterCheckbox is checked or unchecked.
        this.itemCheckboxeArray.forEach( itemCheckbox => {
            itemCheckbox.checked = checkedValue;
        });
    }
}

async function requestInventoryList() {
    const requestURL = 'http://127.0.0.1:5000/inventoryJSON';

    const request = new Request(requestURL);

    const response = await fetch(request);
    const inventoryList = await response.json();
    
    return inventoryList;
}

function populateRemoveSelectedDialog(tableRows, removeSelectedDialog, inventoryList) {
    
    let selectedRowIds = [];

    let removeSelectedDialogTable =  removeSelectedDialog.querySelector("tbody");

    tableRows.forEach(row => {
        
        if (row.querySelector("input").checked == true) {
            
            const removeSelectedDialogTableRow = createRemoveDialogTrElement(row,  inventoryList);

            // Add the item's id to the list of selectedRowIds to be sent via fetch.
            selectedRowIds.push(row.querySelector("input").value);
                       
            removeSelectedDialogTable.appendChild(removeSelectedDialogTableRow);

        }

    });

}

function createRemoveDialogTrElement(rowElement,  inventoryList) {

    const rowItemData = getCurrentItemData(rowElement, inventoryList);

    let removeSelectedDialogRow = document.createElement("tr");
    
    const itemName = new tableData("td", rowItemData["itemName"], {"name":"itemName"});
    removeSelectedDialogRow.appendChild(itemName.makeElement());
    
    const itemQuantity = new tableData("td", rowItemData["quantity"], {"name":"quantity"});
    removeSelectedDialogRow.appendChild(itemQuantity.makeElement());    

    const itemExpirationDate = new tableData("td", rowItemData["expirationDate"], {"name":"expirationDate"});
    removeSelectedDialogRow.appendChild(itemExpirationDate.makeElement()); 

    const itemDaysTilExpiration = new tableData("td", rowElement.querySelector("td[name= daysTilExpiration]").innerHTML, {"name":"daysTilExpiration", "value": rowItemData["daysTilExpiration"]});
    removeSelectedDialogRow.appendChild(itemDaysTilExpiration.makeElement()); 

    return removeSelectedDialogRow;
}

function clearDialogTable(dialog) {
    
    dialogTableRows = dialog.querySelectorAll("table tbody tr");

    dialogTableRows.forEach(row => {
        row.remove();
    });

}

function getSelectedIds() {
    let selectedItemIdList = [];
    const inventoryInputs = document.querySelectorAll("#inventorytbody tr td input")
    
    inventoryInputs.forEach(input => {
        if (input.checked == true) {
            selectedItemIdList.push(input.value)
        }
    });
    return selectedItemIdList;
}

async function deleteDataRequest(route, data) {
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

async function requestLastItem(route) {
    // Request the last item added to the database.
        try {
            const response = await fetch(route, {           
                method: "GET",
            });
    
            const result = await response.json();
            
            console.log("Last item retrieved:", result);
                
            return result;
    
            } catch (error) {
                console.error("Error:", error);
            }
    
}

function removeSelectedItemsFromInventoryTable(selectedItemIdList, tableRows) {
    tableRows.forEach(row => {
        if (selectedItemIdList.includes(row.querySelector("input").value))
            row.remove();
    });
    
    return tableRows;

}
class FormInputElement {
    inputName;
    labelInnerHTML;
    inputAttributeDict;

    constructor(inputName, labelInnerHTML, inputAttributeDict) {
        this.inputName = inputName;
        this.labelInnerHTML = labelInnerHTML;
        this.inputAttributeDict = inputAttributeDict;
    }
    
    makeInput() {
        const inputDiv = document.createElement("div");
        
        let itemInputLabel = document.createElement("label");
        itemInputLabel.setAttribute("for", this.inputName);
        itemInputLabel.innerHTML = this.labelInnerHTML;    
        inputDiv.appendChild(itemInputLabel);   

        const inputElement = document.createElement("input");

        Object.keys(this.inputAttributeDict).forEach(key => {
            inputElement.setAttribute(key, this.inputAttributeDict[key]);
        });

        inputDiv.appendChild(inputElement);

        return inputDiv;
    }

}


function findProceedingRowByTargetColumn(tableRows, targetColumn, lastItemAdded) {
    // Function that loops through table rows and determines where the row in question should be placed based on the column in question.
    let itemToPreceed = 1;

    // Obtain the daysTilExpiration element value of the last item added.
    const lastItemAddedColumnValue =  Number(lastItemAdded.querySelector(`td[name=${targetColumn}]`).getAttribute("value"));

    for (let i = 0; i < tableRows.length; i++) {

        const currentColumnValue = Number(tableRows[i].querySelector(`td[name=${targetColumn}]`).getAttribute("value"));

        if (currentColumnValue > lastItemAddedColumnValue) {

            break;
        
        }

        itemToPreceed++;
    
    }

    return itemToPreceed;

}

function getCurrentItemData(rowElement, inventoryList) {
    // Take in a row and an array containing the data for that row and return that dictionary. 
    const rowId = rowElement.querySelector("input[type = checkbox]").getAttribute("value");

    const currentRowData = inventoryList.find((item) => item["id"] == rowId);

    return currentRowData;
}

function addRowEditButtonFunctionality(row, inventoryList, itemFormDialog, tableBody, tableManipulator) {
   
    // Select the row in the inventory list.
    const currentRowData = getCurrentItemData(row, inventoryList);

    // Create the edit item Dialog
    const editItemDialog = itemFormDialog;

    
    // Fill the edit item dialog form with the items data.
    editItemDialog.populateFormData(currentRowData);

    // Add and configure the form's submit button
    editItemDialog.itemFormDialogSubmitBtn = document.createElement("button");
    editItemDialog.itemFormDialogSubmitBtn.setAttribute("type","submit");
    editItemDialog.itemFormDialogSubmitBtn.innerHTML = "Edit Item";
    editItemDialog.itemFormDialogFormElement.querySelector("div[id=formControlBtnGroup]").append(editItemDialog.itemFormDialogSubmitBtn);
    
    editItemDialog.itemFormDialogSubmitBtn.addEventListener("click", event => {
        
        // WHY DOES THIS WORK!!!!!
        editItemDialog.itemFormDialogFormElement.addEventListener("submit", function editDialogFormSubmit(submitEvent) {
        
            submitEvent.preventDefault(); 

            // Remove the eventListener associated with the itemDialogForm Submission.
            this.removeEventListener("submit", editDialogFormSubmit);
    
            // Collect the form data in an object.
            const editItemFormObject = new FormData(editItemDialog.itemFormDialogFormElement);
    
            // Convert the FormData object to a JavaScript object which can be converted to a json object
            const editItemJsObject = Object.fromEntries(editItemFormObject);
            console.log(editItemJsObject);
            editItemJsObject["id"] = currentRowData["id"];
    
            // Post the data to the editItemJson route.
            itemPostRequest("http://127.0.0.1:5000/editItem/json", editItemJsObject, "Item edit successful: ").then(response => {
                
                // Replace the innerHtml of the current row with the new data. 
                row.querySelector(["td[name=itemName"]).innerHTML = editItemJsObject["itemName"];
                row.querySelector(["td[name=itemBrand"]).innerHTML = editItemJsObject["itemBrand"];
                row.querySelector(["td[name=quantity"]).innerHTML = editItemJsObject["quantity"];
                row.querySelector(["td[name=expirationDate"]).innerHTML = editItemJsObject["expirationDate"];
                
                // Calculate the new days tilExpiration.
                const expirationDateObject = Date.parse(editItemJsObject["expirationDate"]);
                const currentDate = new Date(Date.now());
                
                // Set the time on the currentDate object to 00:00.
                currentDate.setHours(0,0,0,0);
                const daysTilExpirationElement = row.querySelector(["td[name=daysTilExpiration"]);
                const daysTilExpiration = Math.floor((expirationDateObject - currentDate) / 86400000);
     
                // Update the daysTilExpiration column.
                daysTilExpirationElement.innerHTML = `${daysTilExpiration} days`;
                daysTilExpirationElement.setAttribute("value", daysTilExpiration);
    
                editItemJsObject["daysTilExpiration"] = daysTilExpiration; 
    
                // Update the inventoryList array.
                const currentItemIndex = inventoryList.indexOf(currentRowData);
                if (currentItemIndex > -1) {
                    inventoryList.splice(currentItemIndex, 1);
                    inventoryList.push(editItemJsObject);
                }
    
                // Restore the rows bootstrap class to neutral.
                row.className = "";
    
                // Re-format the edited row.
                tableManipulator.manipulateRow(row);
    
                // Move the new row element to the correct position within the inventory table.
                const itemNodeNumberToPreceed = findProceedingRowByTargetColumn(tableBody.querySelectorAll("tr"), "daysTilExpiration", row);
                const itemNodeToPreceed = tableBody.querySelector(`tr:nth-of-type(${itemNodeNumberToPreceed})`);
    
                tableBody.insertBefore(row, itemNodeToPreceed);
                                
                editItemDialog.itemFormDialogElement.close();
            });
    
        });
    
    });

    editItemDialog.itemFormDialogElement.showModal();
}

function addRowDeleteButtonFunctionality(row, inventoryList, tableBody, tableRows, checkboxController) {

    const selectedItemId = row.querySelector("td input").getAttribute("value");

    removeSelectedDialog.querySelector("table tbody").append(createRemoveDialogTrElement(row,  inventoryList));

    // Add the confirm button for removing the single selected.
    const removeSingleConfirmBtn = document.createElement("button");
    removeSingleConfirmBtn.setAttribute("id", "removeSingleConfirmBtn");
    removeSingleConfirmBtn.innerHTML = "Confirm";

    // Configure the removeSingleConfirmBtn to send the request
    removeSingleConfirmBtn.addEventListener("click", (event) => {
        
        deleteDataRequest("http://127.0.0.1:5000/removeSelected/singleJson", selectedItemId).then(response => {

            // Remove the selected items from the tableRows and inventoryList objects.
            tableRows = removeSelectedItemsFromInventoryTable([selectedItemId], tableRows);
                        
            inventoryList.forEach(item => {

                if (item["id"] == selectedItemId) {                      
                
                    // Debug item not being removed from inventoryList!!!!!!
                    const itemIndex = inventoryList.indexOf(item);
                    inventoryList.splice(itemIndex, 1);
                    
                    tableRows = tableBody.querySelectorAll("tr");

                    // Update the checkBoxNo on the checkboxController object.
                    checkboxController.checkBoxNo = inventoryList.length;
                    checkboxController.checkedCheckboxCounter = 0;
    
                }
            
            });
            
            removeSelectedDialog.close();
        });

    }); 

    document.getElementById("removeDialogControls").append(removeSingleConfirmBtn);

    removeSelectedDialog.showModal(); 
}

function itemDialogFormSubmit() {

}

addEventListener("load", (event) => {
    
    const request = {};

    requestInventoryList().then(response => {
        Object.keys(response).forEach(key => {
            request[key] = response[key];
        })

        const inventoryList = request["inventoryList"];

        // Create the event listener for when the master select box is ticked.
        const masterCheckbox = document.querySelector("#masterSelectBox");

        const checkBoxNo = inventoryList.length;

        let checkboxController = new CheckboxController(masterCheckbox);
        
        masterCheckbox.addEventListener("change", (event) => {
            
            checkboxController.masterCheckboxToggle();

        });

        let tableBody = document.getElementById("inventorytbody");
        

        populateInventoryTable(tableBody, inventoryList, checkboxController);

        var permission = Notification.permission;

        let tableRows = tableBody.querySelectorAll("tr");
        
        // Initialise the arrays for functions perform actions based upon the item expiration date.
        let expiredActionArray = [addDangerClassName, formatExpiredInnerHTML];
        let expirationWarningActionArray = [addWarningClassName];

        var rowManipulatorArray = [];

        // Check if the user has visited the inventory page previously
        //if (document.getElementById("hasVisited").value == "False") {
        if (request["hasVisited"] == false) {
            // Check current notification permission   
            if (permission === "default") {
            
                permission = Notification.requestPermission();
                
            }
            
            // If permission has been granted, add the checkAndNotify function to the rowManipulatorArray

            if (permission === "granted") {

                expiredActionArray.push(generateExpiredNotification);
                expirationWarningActionArray.push(generateWarningNotification);
            }
            
        }

        // Store the removeSelectedDialog buttons in varaiables.
        const removeSelectedDialog = document.getElementById("removeSelectedDialog");

        // Initialise an instance of the itemFormDialog class.
        const itemFormDialog = new ItemFormDialog(document.getElementById("itemFormDialog"));

        // Add an eventListener for the itemDialog return button.
        document.getElementById("itemFormDialogReturn").addEventListener("click", event => {
            itemFormDialog.itemFormDialogElement.close();
        });

        // Add functionality to the table row edit buttons.
        tableRows.forEach(row => {
            
            row.querySelector("td button[name = editBtn]").addEventListener("click", (event) => {
            
                addRowEditButtonFunctionality(row, inventoryList, itemFormDialog, tableBody, tableManipulator);
        
            });
            
            // Configure the row remove select button.
            row.querySelector("td button[name = deleteBtn]").addEventListener("click", (event) => {                    
                
                addRowDeleteButtonFunctionality(row, inventoryList, tableBody, tableRows, checkboxController);
          
            });
            
        });

        const expirationHandler = expirationHandlerFactory(expiredActionArray, expirationWarningActionArray);
        
        rowManipulatorArray.push(expirationHandler);

        const tableManipulator= new TableManipulator(tableRows, rowManipulatorArray);

        tableManipulator.iterateOverRows();
     
        // Store the Rmo
        const removeSelectedDialogBtn = document.getElementById("removeSelectedDialogBtn");
        
        // "Show the dialog" button opens the <dialog> modally.
        removeSelectedDialogBtn.addEventListener("click", (e) => {
            
            populateRemoveSelectedDialog(tableRows, removeSelectedDialog, inventoryList);
            
            // Add the removeSelected dialog "Confirm" button.
            const removeSelectedDialogConfirmBtn = document.createElement("button");
            removeSelectedDialogConfirmBtn.setAttribute("id", "removeSelectedConfirmBtn");
            removeSelectedDialogConfirmBtn.innerHTML = "Confirm";

            // Configure the removeSelected dialog "Confirm" button.
            removeSelectedDialogConfirmBtn.addEventListener("click", (e) => {
                
                selectedItemIdList = getSelectedIds();
                
                deleteDataRequest("http://127.0.0.1:5000/removeSelected/json", selectedItemIdList).then(response => {

                    // Remove the selected items from the tableRows and inventoryList objects.
                    tableRows = removeSelectedItemsFromInventoryTable(selectedItemIdList, tableRows);
                                    
                    inventoryList.forEach(item => {

                        if (selectedItemIdList.includes(`${item['id']}`)) {                      
                            
                            // Debug item not being removed from inventoryList!!!!!!
                            const itemIndex = inventoryList.indexOf(item);
                            inventoryList.splice(itemIndex, 1);
                        }

                    });

                    // Update the checkBoxNo on the checkboxController object.
                    checkboxController.checkBoxNo = inventoryList.length;
                    checkboxController.checkedCheckboxCounter = 0;

                    // Restore the masterCheckBox value.
                    masterCheckbox.indeterminate = false;
                    
                    removeSelectedDialog.close();
                });
            
            });

        // Add the removeSelectedDialogConfirmBtn to the removeSelectedDialog.
        document.getElementById("removeDialogControls").append(removeSelectedDialogConfirmBtn);   

        removeSelectedDialog.showModal();
        
        });    

        // Add functionality for when dialog box is closed via Esc.
        removeSelectedDialog.addEventListener("close", (e) => {
            
            clearDialogTable(removeSelectedDialog);

            document.getElementById("removeDialogControls").lastChild.remove();

        });
        // Configure the closeRemoveSelectedDialogBtn
        const closeRemoveSelectedDialogBtn = document.getElementById("closeRemoveSelectedDialogBtn");

        closeRemoveSelectedDialogBtn.addEventListener("click", (e) => { 

            removeSelectedDialog.close();
        
        });   

        // EventListener to handle the itemFormDialog closure.
        itemFormDialog.itemFormDialogElement.addEventListener("close", event => {
            console.log("itemDialog closure triggered.")
            itemFormDialog.clearForm();
            itemFormDialog.itemFormDialogSubmitBtn.remove();
        });



        // Code block for Add item feature.
        const addItemBtn = document.getElementById("addItemBtn");
                    
        addItemBtn.addEventListener("click", event => {
            
            const addItemFormDialog = itemFormDialog;

            // Add and configure the form's submit button
            addItemFormDialog.itemFormDialogSubmitBtn = document.createElement("button");
            addItemFormDialog.itemFormDialogSubmitBtn.setAttribute("type","submit");
            addItemFormDialog.itemFormDialogSubmitBtn.innerHTML = "Add Item";
            addItemFormDialog.itemFormDialogFormElement.querySelector("div[id=formControlBtnGroup]").append(addItemFormDialog.itemFormDialogSubmitBtn);



            addItemFormDialog.itemFormDialogSubmitBtn.addEventListener("click", event => {      
            
                // Add functionality to the itemFormDialog form submit button.
                addItemFormDialog.itemFormDialogFormElement.addEventListener('submit', function itemDialogFormSubmit(submitEvent) {

                    // Remove the eventListener associated with the form sunbmission
                    this.removeEventListener("submit", itemDialogFormSubmit);                       
                    
                    // Prevent the form from submitting.
                    submitEvent.preventDefault();
                    
                    // Collect the form data in an object.
                    const itemFormDialogFormElementData = new FormData(addItemFormDialog.itemFormDialogFormElement);

                    // Convert the FormData object to a JavaScript object which can be converted to a json object
                    const  addItemJsObject = Object.fromEntries(itemFormDialogFormElementData);

                    // Send the data to the server.
                    itemPostRequest("http://127.0.0.1:5000/addItem/json", addItemJsObject, "Item addition successful: ").then(response => {
                        
                        // Request the last item added to the inventory table.
                        requestLastItem('http://127.0.0.1:5000/lastItemJSON').then(result => {

                            // Add the new item to the inventory page.
                            populateInventoryTable(tableBody, [result], checkboxController);
                            
                            
                            // Update the tableBody and inventoryList.
                            tableBody = document.getElementById("inventorytbody");
                            tableRows = tableBody.querySelectorAll("tr");
                            inventoryList.push(result);

                            // Get the last item added to the inventory table i.e the new item added.
                            const lastItemAdded = tableBody.lastChild;
                            
                            lastItemAdded.querySelector("td button[name = editBtn]").addEventListener("click", (event) => {
                
                                addRowEditButtonFunctionality(lastItemAdded, inventoryList, addItemFormDialog, tableBody, tableManipulator);
                            });

                            lastItemAdded.querySelector("td button[name = deleteBtn]").addEventListener("click", (event) => {
                
                                addRowDeleteButtonFunctionality(lastItemAdded, inventoryList, tableBody, tableRows, checkboxController);
                        
                            });  

                            // Format the new row element.
                            tableManipulator.manipulateRow(lastItemAdded);
                        
                            // Move the new row element to the correct position within the inventory table.
                            const itemNodeNumberToPreceed = findProceedingRowByTargetColumn(tableRows, "daysTilExpiration", lastItemAdded);
                            const itemNodeToPreceed = tableBody.querySelector(`tr:nth-of-type(${itemNodeNumberToPreceed})`);

                            tableBody.insertBefore(lastItemAdded, itemNodeToPreceed);
                                                        
                            addItemFormDialog.itemFormDialogElement.close();
                        });

                    });            

                            
                }); 

            });

            addItemFormDialog.itemFormDialogElement.showModal();
        
        });

    });

});