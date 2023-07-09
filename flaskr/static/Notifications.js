

function handlePermission(permission) {
    if (permission === "granted") {
        checkItemExpirations() 
    } else if (permission === "denied") {
        console.log(permission)
    } 
}

function expirationWarningNotification(itemName, daystilExpiration, expirationDate) {
    // Create the notification when required.
    //TODO const img = "/to-do-notifications/img/icon-128.png";
    const text = `${itemName} due to expire in ${daystilExpiration} days on the ${expirationDate}.`;
    const notification = new Notification("Item Expiration", { body: text /*, icon: img*/ });
}

function expiredItemNotification(itemName, expirationDate) {
    // Create the notification when required.
    //TODO const img = "/to-do-notifications/img/icon-128.png";
    const text = `${itemName} expired on ${expirationDate}.`;
    const notification = new Notification("Item Expired!!!", { body: text /*, icon: img*/ });
}

function checkItemExpirations() {

    // Return the table element from the inventory page
    var tableRows = document.getElementsByTagName("tr");

    // Obtain the last table row
    var lastRow = tableRows.length;

    // Loop over the table rows
    for (let currentRow = 1; currentRow < lastRow; currentRow++) {
        
        // Obtain the row item's daysTilExpiration.
        let daystilExpiration = tableRows[currentRow].children[5].innerHTML;
        
        // Format the daysTilExpiration
        daystilExpiration = daystilExpiration.split(" ")[1];
        
        daystilExpiration = Number(daystilExpiration);
        
        // Obtain the row item's name.
        let itemName = tableRows[currentRow].children[1].innerHTML;
        
        // Obtain the row item's expiration date.
        let expirationDate = tableRows[currentRow].children[4].innerHTML;

        // Check if the item is expired
        if (isNaN(daystilExpiration)) {
            tableRows[currentRow].className="table-danger";
            const n = expiredItemNotification(itemName, expirationDate);

        // Check if there are less than 28 days til the item expires.
        } else if (daystilExpiration <= 35) {
            
            const n = expirationWarningNotification(itemName, daystilExpiration, expirationDate);
            tableRows[currentRow].className="table-warning";
        }
    }
};

function colorExpiringRows () {

    // Return an array of nodes from a nodelist of tr elements from the inventory page
    //const tableRows = [].slice.call(document.querySelectorAll("tr"), 1)
    const tableRows = document.querySelectorAll("tbody tr");
    
    
    
    /*// Obtain the last table row
    var lastRow = tableRows.length;

    // Loop over the table rows
    for (let currentRow = 1; currentRow < lastRow; currentRow++) {*/
    tableRows.forEach(row => {
        // Obtain the row item's daysTilExpiration.
        let daystilExpiration = row.children[5].innerHTML;
     
        // Format the daysTilExpiration
        daystilExpiration = daystilExpiration.split(" ")[1];
        
        daystilExpiration = Number(daystilExpiration);
        
        // Check if the item is expired
        if (isNaN(daystilExpiration)) {
            row.className="table-danger";

        // Check if there are less than 28 days til the item expires.
        } else if (daystilExpiration <= 35) {
            row.className="table-warning";
        }
    });
};

function checkboxtoggle(checkedValue, selectCheckboxes) {

    
    for (let currentCheckBox = 0; currentCheckBox < selectCheckboxes.length; currentCheckBox++)
        selectCheckboxes[currentCheckBox].checked = checkedValue;
}
addEventListener("load", (event) => {
    
    colorExpiringRows()
    
    var permission = Notification.permission;
    
    // Check if the user has visited the inventory page previously
    if (document.getElementById("hasVisited").value == "False") {
        
        // Check current notification permission   
        if (permission === "default") {
        
            Notification.requestPermission().then((permission) => {
            
                handlePermission(permission);
        
            });
        
        } else {
        
            handlePermission(permission)
        
        }
    }
    // Create the event listener for when the master select box is ticked.
    const masterSelectBox = document.querySelector("#masterSelectBox");
    
    const selectCheckboxes = document.querySelectorAll("tbody td input[type='checkbox']");     
    
    const checkBoxNo = selectCheckboxes.length
    
    console.log("checkBoxNo: ", checkBoxNo)
    checkedBoxCounter = 0

    masterSelectBox.addEventListener("change", (event) => {

        if (masterSelectBox.checked == true) {
            checkboxtoggle(true, selectCheckboxes);
            checkedBoxCounter = checkBoxNo;

        } else if (masterSelectBox.checked == false) {
            checkboxtoggle(false, selectCheckboxes) ;
            checkedBoxCounter = 0;

        }

    });

    // Add event listeners to each checkbox to trigger masterSelectBox's indeterminate state

    selectCheckboxes.forEach(checkBox => {
        checkBox.addEventListener ("change", (event) =>{
            if (checkBox.checked == true) {
                checkedBoxCounter++;
                masterSelectBox.indeterminate = true;

            } else if (checkBox.checked == false) {
                checkedBoxCounter--;
            };
    
            if (checkBox.checked == false && checkedBoxCounter != 0) {
                masterSelectBox.indeterminate = true;
            } else if (checkedBoxCounter == checkBoxNo) {
                masterSelectBox.indeterminate = false;
                masterSelectBox.checked = true;

            } else if (checkedBoxCounter == 0) {
                masterSelectBox.indeterminate = false;
                masterSelectBox.checked = false;
            };

        });
    });

});
