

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

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        // The tab has become visible so clear the now-stale Notification.
        n.close();
    }
});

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

            const n = expiredItemNotification(itemName, expirationDate);
        
        // Check if there are less than 28 days til the item expires.
        } else if (daystilExpiration <= 35) {

            const n = expirationWarningNotification(itemName, daystilExpiration, expirationDate);
        
        }
    }
};

addEventListener("load", (event) => {
    
    console.log(document.getElementById("hasVisited").value);
    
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
});