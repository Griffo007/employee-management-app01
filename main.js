// Function pulling contacts from LocalStorage
function getContacts() {
    let contacts = localStorage.getItem('contacts');
    if (!contacts) {
        // Initial Mock Data with your new Screenshot keys!
        contacts = [
            { idNumber: "12345", firstName: "Alice", lastName: "Kerubo", gender: "Female", phone: "+254711111111", email: "alice@gmail.com", address: "Nairobi", dob: "1995-05-12", position: "System Admin" },
            { idNumber: "67890", firstName: "Brian", lastName: "Kiprotich", gender: "Male", phone: "+254722222222", email: "brian@gmail.com", address: "Mombasa", dob: "1992-08-20", position: "Manager" }
        ];
        localStorage.setItem('contacts', JSON.stringify(contacts));
    } else {
        contacts = JSON.parse(contacts);
    }
    return contacts;
}

function saveContacts(contactsArray) {
    localStorage.setItem('contacts', JSON.stringify(contactsArray));
}

document.addEventListener("DOMContentLoaded", () => {
    
    // UI: Dashboard Reads (Counters)
    const contactsBadge = document.getElementById('contactsCount');
    const positionsBadge = document.getElementById('positionsCount');
    if (contactsBadge && positionsBadge) {
        const list = getContacts();
        contactsBadge.innerText = list.length;
        
        const uniquePos = [...new Set(list.map(emp => emp.position))];
        positionsBadge.innerText = uniquePos.length;
    }

    // UI: Build visual Table
    const tableBody = document.getElementById('contactsTableBody');
    if (tableBody) {
        const list = getContacts();
        tableBody.innerHTML = ''; 
        list.forEach((emp, index) => {
            tableBody.innerHTML += `
                <tr>
                    <td>${emp.idNumber}</td>
                    <td>${emp.firstName} ${emp.lastName}</td>
                    <td>${emp.gender}</td>
                    <td>${emp.phone}</td>
                    <td>${emp.email}</td>
                    <td>
                        <button class="btn-action view" onclick="viewDetails(${index})">Details</button>
                        <button class="btn-action edit" onclick="editContact(${index})">Edit</button>
                        <button class="btn-action delete" onclick="deleteContact(${index})">Delete</button>
                    </td>
                </tr>
            `;
        });
    }

    // UI: Intercept Edit Routing to Prefill inputs
    const form = document.getElementById('employeeForm');
    const editIndex = localStorage.getItem('editingIndex');
    if (form && editIndex !== null) {
        const list = getContacts();
        const emp = list[editIndex];

        document.getElementById('formTitle').innerText = "Edit Contact";
        document.getElementById('submitBtn').innerText = "Update Contact";
        document.getElementById('editIndex').value = editIndex;

        document.getElementById('idNumber').value = emp.idNumber;
        document.getElementById('firstName').value = emp.firstName;
        document.getElementById('lastName').value = emp.lastName;
        document.getElementById('phone').value = emp.phone;
        document.getElementById('email').value = emp.email;
        document.getElementById('address').value = emp.address;
        document.getElementById('dob').value = emp.dob;
        document.getElementById('position').value = emp.position;

        // Check the radio buttons
        const radios = document.getElementsByName('gender');
        for (let radio of radios) {
            if (radio.value === emp.gender) {
                radio.checked = true;
            }
        }

        localStorage.removeItem('editingIndex'); 
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const list = getContacts();
            const idx = parseInt(document.getElementById('editIndex').value);

            let selectedGender = "";
            const radios = document.getElementsByName('gender');
            for (let radio of radios) {
                if (radio.checked) {
                    selectedGender = radio.value;
                }
            }

            const person = {
                idNumber: document.getElementById('idNumber').value,
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                gender: selectedGender,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                dob: document.getElementById('dob').value,
                position: document.getElementById('position').value
            };

            if (idx === -1) {
                list.push(person);
                alert("New contact saved successfully!");
            } else {
                list[idx] = person;
                alert("Contact updated successfully!");
            }

            saveContacts(list);
            window.location.href = 'view-contacts.html';
        });
    }
});

function deleteContact(index) {
    if (confirm("Are you sure you want to delete this contact?")) {
        let list = getContacts();
        list.splice(index, 1);
        saveContacts(list);
        location.reload();
    }
}

function editContact(index) {
    localStorage.setItem('editingIndex', index);
    window.location.href = 'new-contact.html';
}

function viewDetails(index) {
    const list = getContacts();
    const emp = list[index];
    alert(`📜 Details for: ${emp.firstName} ${emp.lastName}\nPosition: ${emp.position}\nGender: ${emp.gender}\nAddress: ${emp.address}\nDOB: ${emp.dob}`);
}