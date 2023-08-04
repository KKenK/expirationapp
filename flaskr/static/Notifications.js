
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
            const currentRowObject = rowObjectCreator(row)
            this.rowManipulatorArray.forEach( rowManipulator =>{
                console.log(typeof(currentRowObject.daysTilExpiration))
                rowManipulator(currentRowObject);
            });            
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
    //Encapsulating parsing logic

    row = row;

    daysTilExpiration = Number(row.children[5].innerHTML.split(" ")[1]);
 
    expirationDate = row.children[4].innerHTML;

    itemName = row.children[1].innerHTML;

    const rowObject = new RowObject(row, daysTilExpiration, expirationDate, itemName);

    return rowObject;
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
            console.log(currentRowObject.daysTilExpiration)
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
        if(isNaN(currentRowObject.daysTilExpiration) || currentRowObject.daysTilExpiration < 35) {
            console.log(currentRowObject.daysTilExpiration);
            const expirationStatusActionArray = (isNaN(currentRowObject.daysTilExpiration) ? expiredActionArray : expirationWarningActionArray);

            expirationStatusActionArray.forEach(expirationAction => {
        
                expirationAction(currentRowObject)
        
            });

        } 
    
    }
    return checkExpiration;
}

function createExpirationWarningNotification(currentRowObject) {
    // Create the notification when required.
    //TODO const img = "/to-do-notifications/img/icon-128.png";
    const text = `${currentRowObject.itemName} due to expire in ${currentRowObject.daysTilExpiration} days on the ${currentRowObject.expirationDate}.`;
    const notification = new Notification("Item Expiration", { body: text /*, icon: img*/ });
}
    
function createExpiredItemNotification(currentRowObject) {
    // Create the notification when required.
    //TODO const img = "/to-do-notifications/img/icon-128.png";
    const text = `${currentRowObject.itemName} expired on ${currentRowObject.expirationDate}.`;
    const notification = new Notification("Item Expired!!!", { body: text /*, icon: img*/ });
}


function addWarningClassName(currentRowObject) {
    currentRowObject.row.className="table-warning";
}

function addDangerClassName(currentRowObject) {
    currentRowObject.row.className="table-danger";
}


/*
//Look at how the previous repeated condition was solved.
function checkExpirationAndColour(currentRowObject) {
    // Check if the item is expired
    if (isNaN(currentRowObject.daysTilExpiration)) {
        
        currentRowObject.row.className="table-danger";

    // Check if there are less than 28 days til the item expires.
    } else if (daysTilExpiration <= 35) {

        currentRowObject.row.className="table-warning";
    
    }
}
*/

// To be removed
function checkAndNotify(currentRowObject) {
    // Check if the item is expired
    if (isNaN(currentRowObject.daysTilExpiration)) {
        const n = createExpiredItemNotification(currentRowObject.itemName, currentRowObject.expirationDate);

    // Check if there are less than 35 days til the item expires.
    } else if (daysTilExpiration <= 35) {
        const n = createExpirationWarningNotification(currentRowObject.itemName, currentRowObject.daysTilExpiration, currentRowObject.expirationDate);

    }
}

class CheckboxController {
    masterCheckbox;
    itemCheckboxeArray;
    checkBoxNo;

    constructor(masterCheckbox, itemCheckboxeArray, checkBoxNo) {
        this.masterCheckbox = masterCheckbox;
        this.itemCheckboxeArray = itemCheckboxeArray;
        this.checkBoxNo = checkBoxNo;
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

function notificationFactory(title, text) {

    return new Notification(title, { body:text })
}

function generateExpiredNotification(currentRowObject) {
    // Create the notification when required.
    const title ="Item Expired!!!";

    const text = `${currentRowObject.itemName} expired on ${currentRowObject.expirationDate}.`;
    
    const notification = notificationFactory(title, text);

    return notification;
}
function generateWarningNotification(currentRowObject) {
    
    const title = "Expiration Date Approaching!!!";
    
    const text = `${currentRowObject.itemName} due to expire in ${currentRowObject.daysTilExpiration} days on the ${currentRowObject.expirationDate}.`;
    
    const notification = notificationFactory(title, text);

    return notification;
}

addEventListener("load", (event) => {

    var permission = Notification.permission;

    const tableRows = document.querySelectorAll("tbody tr");
    
    // Initialise the arrays for functions perform actions based upon the item expiration date.
    let expiredActionArray = [addDangerClassName];
    let expirationWarningActionArray = [addWarningClassName];

    var rowManipulatorArray = [];

    // Check if the user has visited the inventory page previously
    //if (document.getElementById("hasVisited").value == "False") {
    if (hasVisited == false) {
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
    
    //const expirationHandler = new ExpirationHandler(expiredActionArray, expirationWarningActionArray);
    //expirationHandler.checkExpiration((rowObjectCreator(tableRows[0])));
    
    const expirationHandler = expirationHandlerFactory(expiredActionArray, expirationWarningActionArray);
    
    rowManipulatorArray.push(expirationHandler);

    console.log(rowManipulatorArray)
    const tableManipulator= new TableManipulator(tableRows, rowManipulatorArray);

    tableManipulator.iterateOverRows();

    // Create the event listener for when the master select box is ticked.
    const masterCheckbox = document.querySelector("#masterSelectBox");
    
    const selectCheckboxes = document.querySelectorAll("tbody td input[type='checkbox']");     
    
    const checkBoxNo = selectCheckboxes.length;
    
    const checkboxController = new CheckboxController(masterCheckbox, selectCheckboxes, checkBoxNo);

    masterCheckbox.addEventListener("change", (event) => {
        
        checkboxController.masterCheckboxToggle();

    });

    // Add event listeners to each checkbox to trigger masterSelectBox's indeterminate state

    selectCheckboxes.forEach(checkbox => {
        checkbox.addEventListener ("change", (event) =>{

            checkboxController.updateMasterCheckboxState(checkbox.checked);

        });
    });


});
    
/*
First solution to the repeated loop and coniditional problem

function notifyRow() {

}

function doNotNotifyRow() {

}

var notificationHandler = (permssion == "granted" ? notifyRow  : doNotNotifyRow)
*/
