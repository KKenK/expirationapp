

class InventoryTable {
    tableBodyElement;
    checkboxController;
    tableManipulator;
    
    constructor(tableBodyElement, checkboxController, tableManipulator) {
        
        this.tableBodyElement = tableBodyElement;

        this.checkboxController = checkboxController;
        
        this.tableManipulator = tableManipulator
    }
    
    populateInventoryTable(inventoryList) {
        // Create the table row elements using a list of item dictionaries.

        inventoryList.forEach(item => {
            
            const rowItemElement = this.createTableRowElement(item, inventoryList)
            
            this.tableBodyElement.appendChild(rowItemElement);

            this.tableManipulator.iterateOverRows(this.tableBodyElement);
        
        });

    }

    // Can I make this private?
    createTableRowElement(item, inventoryList) {
        // Take in item dictionary and construct a row element.
        let row = document.createElement("tr");
        
        const itemCheckboxTd = document.createElement("td");
        const itemCheckbox = new TableData("input", "", {"type": "checkbox", "class": "form-check-input","name":`item${item["id"]}`, "id": item["id"], "value": item["id"]}); 
        const itemCheckboxLabel = new TableData("label", "Select", {"for": `item${item["id"]}`});       
        
        
        const itemCheckboxElement = itemCheckbox.makeElement();
        
        this.checkboxController.checkBoxNo++;
        this.checkboxController.itemCheckboxeArray.push(itemCheckboxElement)

        // Add event listener to checkbox element to trigger masterSelectBox's indeterminate state
        itemCheckboxElement.addEventListener("change", (event) =>{

            this.checkboxController.updateMasterCheckboxState(itemCheckboxElement.checked);
        
        });
        
        itemCheckboxTd.appendChild(itemCheckboxElement);
        itemCheckboxTd.appendChild(itemCheckboxLabel.makeElement());

        row.appendChild(itemCheckboxTd);


        const itemName = new TableData("td", item["itemName"], {"name":"itemName"});
        row.appendChild(itemName.makeElement());

        const itemBrand = new TableData("td", item["itemBrand"], {"name":"itemBrand"});
        row.appendChild(itemBrand.makeElement());    
        
        const itemQuantity = new TableData("td", item["quantity"], {"name":"quantity"});
        row.appendChild(itemQuantity.makeElement());    

        const itemExpirationDate = new TableData("td", item["expirationDate"], {"name":"expirationDate"});
        row.appendChild(itemExpirationDate.makeElement());   

        const itemDaysTilExpiration = new TableData("td", `${item["daysTilExpiration"]} days`, {"name":"daysTilExpiration", "value": item["daysTilExpiration"]});
        row.appendChild(itemDaysTilExpiration.makeElement()); 

        const itemEditBtnTd = document.createElement("td");
        const itemEditBtn = new TableData("button", "edit", {"name":"editBtn", "value": item["id"]});
        itemEditBtnTd.appendChild(itemEditBtn.makeElement());
    
        // Add the edit button functionality.
        itemEditBtn.tableDataElement.addEventListener("click", event=> {

            addRowEditButtonFunctionality(row, inventoryList, this.inventoryTable, this.tableManipulator);
        
        });
        
        row.appendChild(itemEditBtnTd);

        const itemDeleteBtnTd = document.createElement("td");
        const itemDeleteBtn = new TableData("button", "delete", {"name":"deleteBtn", "value": item["id"]});
        itemDeleteBtnTd.appendChild(itemDeleteBtn.makeElement());

        // Add the delete button functionality.
        itemDeleteBtn.tableDataElement.addEventListener("click", event => {

            addRowDeleteButtonFunctionality(row, inventoryList, this.inventoryTable)

        });


        row.appendChild(itemDeleteBtnTd);

        return row;
    }

    clearTable() {
        // Loop through the table rows and remove each element
        
        this.tableBodyElement.querySelectorAll("tr").forEach(row => {
            row.remove()
            this.checkboxController.reset()
        });

    }

}

class TableManipulator {
    //Takes in a table row array and iterates over each row performing functions.

    rowManipulatorArray;

    constructor(rowManipulatorArray) {

        this.rowManipulatorArray = rowManipulatorArray;

    }
    
    iterateOverRows(tableBodyElement) {

        const tableRows = tableBodyElement.querySelectorAll("tr");

        tableRows.forEach(row => {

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

class TableData {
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
    itemFormDialogCloseEvent;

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

    createDialogFormSubmitBtn(innerHtmlString) {
        // Create the dialog form submit button.
        this.itemFormDialogSubmitBtn = document.createElement("button");
        this.itemFormDialogSubmitBtn.setAttribute("type","submit");
        this.itemFormDialogSubmitBtn.innerHTML = innerHtmlString;
        this.itemFormDialogFormElement.querySelector("div[id=formControlBtnGroup]").prepend(this.itemFormDialogSubmitBtn);
  
    }

    populateFormData(item) {       
        // Populate the form input fields with the argument inserted.
        this.nameInput.setAttribute("value", item["itemName"]);
        this.nameInput.value = item["itemName"];
        this.brandInput.setAttribute("value", item["itemBrand"]);
        this.brandInput.value = item["itemBrand"];
        this.quantityInput.setAttribute("value", item["quantity"]);
        this.quantityInput.value = item["quantity"];
        this.unitSelect.setAttribute("value", item["units"]);
        this.unitSelect.value = item["units"];
        this.expirationDate.setAttribute("value", item["expirationDate"]);
        this.expirationDate.value = item["expirationDate"];  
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
    itemDialogClose(itemcloseEvent) {

        this.itemFormDialogElement.addEventListener("close", event => {

        });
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

    reset() {
        // Reset the state of the CheckboxController attributes when it was initialised.
        this.checkBoxNo = 0;
        this.itemCheckboxeArray = [];
        this.checkedCheckboxCounter = 0;
    }

    masterCheckboxToggle () {
        // Call toggleAllCheckboxes to check/uncheck all table row checkboxes the mastercheckbox is checked/unchecked.
        if (this.masterCheckbox.checked == true) {
            this.toggleAllCheckboxes(true);
            this.checkedCheckboxCounter = this.checkBoxNo;           
        
        } else if (this.masterCheckbox.checked == false) {
            this.toggleAllCheckboxes(false) ;
            this.checkedCheckboxCounter = 0;
        }
    
    }

    updateMasterCheckboxState (checkboxCheckedValue) {
        // Update the master checkbox state depeending on whether table row checkboxes are manually checked/unchecked.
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

function populateRemoveSelectedDialog(inventoryTable, removeSelectedDialog, inventoryList) {
    
    let selectedRowIds = [];

    let removeSelectedDialogTable =  removeSelectedDialog.querySelector("tbody");

    inventoryTable.tableBodyElement.querySelectorAll("tr").forEach(row => {
        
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
    
    const itemName = new TableData("td", rowItemData["itemName"], {"name":"itemName"});
    removeSelectedDialogRow.appendChild(itemName.makeElement());
    
    const itemQuantity = new TableData("td", rowItemData["quantity"], {"name":"quantity"});
    removeSelectedDialogRow.appendChild(itemQuantity.makeElement());    

    const itemExpirationDate = new TableData("td", rowItemData["expirationDate"], {"name":"expirationDate"});
    removeSelectedDialogRow.appendChild(itemExpirationDate.makeElement()); 

    const itemDaysTilExpiration = new TableData("td", rowElement.querySelector("td[name= daysTilExpiration]").innerHTML, {"name":"daysTilExpiration", "value": rowItemData["daysTilExpiration"]});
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

function orderByKey(array, key) {
    // Bubble sort an array of dictionaries using a specific key.
    let sorted = false;

        while(sorted == false) {

            let switches = 0;
            
            for( let i = 0; i < (array.length - 1); i++) {
                console.log(array[0]);
                console.log(array[0 + 1]);
                if( array[i][`${key}`] > array[i + 1][`${key}`]) {
                    
                    const currentItemCopy = array[i];
                    
                    array[i] = array[i + 1];

                    array[i + 1] = currentItemCopy;

                    switches++;
                }
            }
            console.log(array);
            if( switches == 0) {

                sorted = true;
            }

        }

    return array;
}

function addRowEditButtonFunctionality(row, inventoryList, inventoryTable, tableManipulator) {
    
    // Select the row in the inventory list.
    const currentRowData = getCurrentItemData(row, inventoryList);

    // Retrieve the itemFormDialog element.
    const editItemDialogElement = document.getElementById("itemFormDialog");

    // Create the itemFormDialog object.
    editItemDialog = new ItemFormDialog(editItemDialogElement);
    
    // Fill the edit item dialog form with the items data.
    editItemDialog.populateFormData(currentRowData);

    // Add and configure the form's submit button
    editItemDialog.createDialogFormSubmitBtn("Edit Item")
    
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
                const itemNodeNumberToPreceed = findProceedingRowByTargetColumn(inventoryTable.tableBodyElement.querySelectorAll("tr"), "daysTilExpiration", row);
                const itemNodeToPreceed = inventoryTable.tableBodyElement.querySelector(`tr:nth-of-type(${itemNodeNumberToPreceed})`);
    
                inventoryTable.tableBodyElement.insertBefore(row, itemNodeToPreceed);
                                
                editItemDialog.itemFormDialogElement.close();
            });
    
        });
    
    });

    editItemDialog.itemFormDialogElement.showModal();
}

function addRowDeleteButtonFunctionality(row, inventoryList, inventoryTable) {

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
            removeSelectedItemsFromInventoryTable([selectedItemId], inventoryTable.tableBodyElement.querySelectorAll("tr"));
                        
            inventoryList.forEach(item => {

                if (item["id"] == selectedItemId) {                      

                    // Debug item not being removed from inventoryList!!!!!!
                    console.log(inventoryList);
                    const itemIndex = inventoryList.indexOf(item);
                    inventoryList.splice(itemIndex, 1);
                    console.log(inventoryList);
                    // Update the checkBoxNo on the checkboxController object.
                    inventoryTable.checkboxController.checkBoxNo = inventoryList.length;
                    inventoryTable.checkedCheckboxCounter = 0;
    
                }
            
            });
            
            removeSelectedDialog.close();
        });

    }); 

    document.getElementById("removeDialogControls").append(removeSingleConfirmBtn);

    removeSelectedDialog.showModal(); 
}

addEventListener("load", (event) => {
    
    const request = {};

    requestInventoryList().then(response => {
        Object.keys(response).forEach(key => {
            request[key] = response[key];
        })

        let inventoryList = request["inventoryList"];

        // Create the event listener for when the master select box is ticked.
        const masterCheckbox = document.querySelector("#masterSelectBox");

        const checkBoxNo = inventoryList.length;

        let checkboxController = new CheckboxController(masterCheckbox);
        
        masterCheckbox.addEventListener("change", (event) => {
            
            checkboxController.masterCheckboxToggle();

        });

        let tableBody = document.getElementById("inventorytbody");
        
        var permission = Notification.permission;

        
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

        // Clear the itemFormDialog of the initialised values.
        itemFormDialog.clearForm();
        
        // Add an eventListener for the itemDialog return button.
        document.getElementById("itemFormDialogReturn").addEventListener("click", event => {
            itemFormDialog.itemFormDialogElement.close();
        });

        /*
        // Add functionality to the table row edit and delete buttons.
        tableRows.forEach(row => {
            
            row.querySelector("td button[name = editBtn]").addEventListener("click", (event) => {
            
                addRowEditButtonFunctionality(row, inventoryList, itemFormDialog, inventoryTable, tableManipulator);
        
            });
            
            // Configure the row remove select button.
            row.querySelector("td button[name = deleteBtn]").addEventListener("click", (event) => {                    
                
                addRowDeleteButtonFunctionality(row, inventoryList, inventoryTable);
          
            });
            
        });
        */
        const expirationHandler = expirationHandlerFactory(expiredActionArray, expirationWarningActionArray);
        
        rowManipulatorArray.push(expirationHandler);

        const tableManipulator= new TableManipulator(rowManipulatorArray);
        
        // Initialise the instance of the inventoryTable
        const inventoryTable = new InventoryTable(tableBody, checkboxController, tableManipulator);

        // Populate the inventoryTable
        inventoryTable.populateInventoryTable(inventoryList);

        // Store the Rmo
        const removeSelectedDialogBtn = document.getElementById("removeSelectedDialogBtn");
        
        // "Show the dialog" button opens the <dialog> modally.
        removeSelectedDialogBtn.addEventListener("click", (e) => {
            
            populateRemoveSelectedDialog(inventoryTable, removeSelectedDialog, inventoryList);
            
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
            itemFormDialog.itemFormDialogElement.querySelector("div button[type=submit]").remove();
        });

        // Code block for Add item feature.
        const addItemBtn = document.getElementById("addItemBtn");
                    
        addItemBtn.addEventListener("click", event => {
            
            const addItemFormDialog = itemFormDialog;

            // Add and configure the form's submit button
            addItemFormDialog.createDialogFormSubmitBtn("Add Item");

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

                            // Clear the inventoryTable.
                            inventoryTable.clearTable();

                            //Add the new item to the inventoryList
                            inventoryList.push(result);

                            //Sort the inventorylist
                            inventoryList = orderByKey(inventoryList, "daysTilExpiration")

                            inventoryTable.checkboxController.reset();

                            inventoryTable.populateInventoryTable(inventoryList);

                            tableManipulator.iterateOverRows(inventoryTable.tableBodyElement);
                            
                            
                            /*
                            // Add the new item to the inventory page.
                            inventoryTable.populateInventoryTable([result]);
                            
                            
                            // Update the tableBody and inventoryList.
                            tableBody = document.getElementById("inventorytbody");
                            tableRows = tableBody.querySelectorAll("tr");
                            inventoryList.push(result);

                            // Get the last item added to the inventory table i.e the new item added.
                            const lastItemAdded = tableBody.lastChild;
                            
                            lastItemAdded.querySelector("td button[name = editBtn]").addEventListener("click", (event) => {
                
                                addRowEditButtonFunctionality(lastItemAdded, inventoryList, addItemFormDialog, inventoryTable, tableManipulator);
                            });

                            lastItemAdded.querySelector("td button[name = deleteBtn]").addEventListener("click", (event) => {
                
                                addRowDeleteButtonFunctionality(lastItemAdded, inventoryList, inventoryTable);
                        
                            });  

                            // Format the new row element.
                            tableManipulator.manipulateRow(lastItemAdded);
                        
                            // Move the new row element to the correct position within the inventory table.
                            const itemNodeNumberToPreceed = findProceedingRowByTargetColumn(tableRows, "daysTilExpiration", lastItemAdded);
                            const itemNodeToPreceed = inventoryTable.tableBodyElement.querySelector(`tr:nth-of-type(${itemNodeNumberToPreceed})`);

                            inventoryTable.tableBodyElement.insertBefore(lastItemAdded, itemNodeToPreceed);
                            */                  
                            addItemFormDialog.itemFormDialogElement.close();
                        });

                    });            

                            
                }); 

            });

            addItemFormDialog.itemFormDialogElement.showModal();
        
        });

    });

});