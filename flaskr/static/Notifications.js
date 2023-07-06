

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

        // Check if there are less than 28 days til the item expires.
        } else if (daystilExpiration <= 35) {

            tableRows[currentRow].className="table-warning";
        }
    }
};

function checkboxtoggle(checkedValue) {
    const selectCheckboxes = document.querySelectorAll("input[type='checkbox']")
    const numberOfCheckBoxes = selectCheckboxes.length
    for (let currentCheckBox = 0; currentCheckBox < numberOfCheckBoxes; currentCheckBox++)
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
    masterSelectBox.addEventListener("change", (event) => {
        if (masterSelectBox.checked == true) {
            checkboxtoggle(true);
        } else if (masterSelectBox.checked == false) {
            checkboxtoggle(false);
        }

    });

    // Add event listeners to each checkbox to trigger masterSelectBox's indeterminate state
    const selectCheckboxes = document.querySelectorAll("input[type='checkbox']");    
    selectCheckboxes.forEach(checkBox => {
        checkBox.addEventListener ("change", (event) =>{
            if (checkBox.checked == false && masterSelectBox.checked == true)
                masterSelectBox.indeterminate = true;
        });
    });
});
